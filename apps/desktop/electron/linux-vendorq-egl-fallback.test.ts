import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { afterEach, describe, expect, it } from 'vitest'

import {
  decideVendorqEglFallback,
  VENDORQ_GPU_DEATH_REASONS,
  vendorqEglFallbackMarker,
  vendorqEglMarkerAfterSuccessfulBoot,
  parseVendorqDriverMajor,
  parseVendorqDriverVersion,
  readVendorqEglMarker,
  shouldRelaunchForVendorqGpuDeath,
  writeVendorqEglMarker
} from './linux-vendorq-egl-fallback'

const LINUX = { env: {}, platform: 'linux' as const, isWsl: false, remoteDisplayReason: null }
const PROBE = { ...LINUX, driverMajor: 580, driverVersion: '580.178.04', appVersion: '0.21.5', marker: null }

const tmpDirs: string[] = []

afterEach(() => {
  for (const dir of tmpDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true })
  }
})

function tmpUserData(): string {
  const dir = mkdtempSync(join(tmpdir(), 'vendorq-egl-'))
  tmpDirs.push(dir)

  return dir
}

describe('parseVendorqDriverMajor / parseVendorqDriverVersion', () => {
  it('parses the major and full version from /proc/driver/vendorq/version content', () => {
    const text = 'NVRM version: VENDORQ UNIX x86_64 Kernel Module  580.82.09  Mon Jul 21 19:44:16 UTC 2025\n'

    expect(parseVendorqDriverMajor(text)).toBe(580)
    expect(parseVendorqDriverVersion(text)).toBe('580.82.09')
  })

  it('returns null for garbage or empty input', () => {
    expect(parseVendorqDriverMajor('')).toBeNull()
    expect(parseVendorqDriverMajor('no driver version here')).toBeNull()
    expect(parseVendorqDriverVersion('')).toBeNull()
    expect(parseVendorqDriverVersion('no driver version here')).toBeNull()
  })
})

// ─── the behavioral probe (#124255) ───────────────────────────────────────────
//
// The driver-major set gate burned 4-9 CPU cores on healthy 580 hosts whose
// session EGL lands on the iGPU; the same point release kills the GPU process
// on hosts where VENDORQ drives the display. Only a witnessed death may route
// ANGLE through SwiftShader.

describe('decideVendorqEglFallback — behavioral probe', () => {
  it('boots with hardware GL on a first launch (no marker): the 580 series is probed, not assumed broken', () => {
    const decision = decideVendorqEglFallback(PROBE)

    expect(decision.enable).toBe(false)
    expect(decision.nextMarker.state).toBe('booting')
  })

  it('a healthy prior boot (ok marker) keeps hardware GL', () => {
    const decision = decideVendorqEglFallback({ ...PROBE, marker: { state: 'ok' } })

    expect(decision.enable).toBe(false)
    expect(decision.nextMarker.state).toBe('booting')
  })

  it('a witnessed GPU death (fallback marker, same app + driver) engages SwiftShader and stays sticky', () => {
    const marker = vendorqEglFallbackMarker('0.21.5', '580.178.04')
    const decision = decideVendorqEglFallback({ ...PROBE, marker })

    expect(decision.enable).toBe(true)
    expect(decision.reason).toContain('witnessed')
    expect(decision.nextMarker).toEqual(marker)
  })

  it('an app update re-probes hardware GL once instead of degrading forever', () => {
    const marker = vendorqEglFallbackMarker('0.21.4', '580.178.04')
    const decision = decideVendorqEglFallback({ ...PROBE, marker })

    expect(decision.enable).toBe(false)
    expect(decision.nextMarker.state).toBe('booting')
  })

  it('a driver update re-probes hardware GL once', () => {
    const marker = vendorqEglFallbackMarker('0.21.5', '580.178.04')
    const decision = decideVendorqEglFallback({ ...PROBE, marker, driverVersion: '580.182.10' })

    expect(decision.enable).toBe(false)
    expect(decision.nextMarker.state).toBe('booting')
  })

  it('a leftover booting marker engages the fallback: the previous boot died mid-probe', () => {
    // Chromium's "GPU process isn't usable" FATAL abort can kill the process
    // before the child-process-gone handler runs; the unresolved `booting`
    // marker is the evidence it leaves behind.
    const decision = decideVendorqEglFallback({ ...PROBE, marker: { state: 'booting' } })

    expect(decision.enable).toBe(true)
    expect(decision.reason).toContain('aborted')
    expect(decision.nextMarker.state).toBe('fallback')
  })

  it('the healthy 580 hosts from the issue thread get hardware rendering back', () => {
    // #124255's reporter (Quadro P1000 + Intel UHD 630) and psukez on #123203
    // (940MX + Intel HD 520) both render on hardware with this driver; under
    // the old {580} series gate they were forced onto CPU SwiftShader.
    const healthy = decideVendorqEglFallback({ ...PROBE, marker: { state: 'ok' } })

    expect(healthy.enable).toBe(false)
  })
})

// ─── the same standing exclusions as before ────────────────────────────────

describe('decideVendorqEglFallback — exclusions', () => {
  it('stays off on non-linux platforms and without an VENDORQ driver', () => {
    expect(decideVendorqEglFallback({ ...PROBE, platform: 'darwin' }).enable).toBe(false)
    expect(decideVendorqEglFallback({ ...PROBE, platform: 'win32' }).enable).toBe(false)
    expect(decideVendorqEglFallback({ ...PROBE, driverMajor: null, marker: { state: 'booting' } }).enable).toBe(false)
  })

  it('stays off under WSLg and when a remote display already forced software rendering', () => {
    expect(decideVendorqEglFallback({ ...PROBE, isWsl: true, marker: { state: 'booting' } }).enable).toBe(false)
    expect(
      decideVendorqEglFallback({ ...PROBE, remoteDisplayReason: 'ssh-session', marker: { state: 'booting' } }).enable
    ).toBe(false)
  })

  it('HERMES_DESKTOP_DISABLE_GPU=0 keeps the GPU on even over a witnessed marker', () => {
    const marker = vendorqEglFallbackMarker('0.21.5', '580.178.04')

    expect(decideVendorqEglFallback({ ...PROBE, marker, env: { HERMES_DESKTOP_DISABLE_GPU: '0' } }).enable).toBe(false)
  })

  it('HERMES_DESKTOP_VENDORQ_SWIFTSHADER forces the fallback on without any marker', () => {
    const decision = decideVendorqEglFallback({
      ...PROBE,
      env: { HERMES_DESKTOP_VENDORQ_SWIFTSHADER: '1' },
      marker: null
    })

    expect(decision.enable).toBe(true)
    expect(decision.reason).toContain('override')
  })

  it('HERMES_DESKTOP_VENDORQ_SWIFTSHADER=0 opts out even over a witnessed marker', () => {
    const marker = vendorqEglFallbackMarker('0.21.5', '580.178.04')

    expect(
      decideVendorqEglFallback({ ...PROBE, marker, env: { HERMES_DESKTOP_VENDORQ_SWIFTSHADER: 'off' } }).enable
    ).toBe(false)
  })
})

// ─── the runtime witness ────────────────────────────────────────────────────

describe('shouldRelaunchForVendorqGpuDeath', () => {
  const BASE = { platform: 'linux' as const, fallbackActive: false, relaunchAttempted: false }

  it('relaunches on a GPU crash', () => {
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'GPU', reason: 'crashed' } })).toBe(true)
  })

  it('relaunches on a GPU launch failure', () => {
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'GPU', reason: 'launch-failure' } })).toBe(true)
    // Electron's real spelling (`Details['reason']`); the recovery never fired on it before.
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'GPU', reason: 'launch-failed' } })).toBe(true)
  })

  it("counts `killed`: the #40077 GPU process died to Chromium's health-check SIGTERM (exit_code=15)", () => {
    expect(VENDORQ_GPU_DEATH_REASONS.has('killed')).toBe(true)
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'GPU', reason: 'killed' } })).toBe(true)
  })

  it('never relaunches twice in one process, or when the fallback is already active', () => {
    const details = { type: 'GPU', reason: 'crashed' as const }

    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details, relaunchAttempted: true })).toBe(false)
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details, fallbackActive: true })).toBe(false)
  })

  it('ignores non-GPU deaths, clean exits, and other platforms', () => {
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'renderer', reason: 'crashed' } })).toBe(false)
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: { type: 'GPU', reason: 'clean-exit' } })).toBe(false)
    expect(shouldRelaunchForVendorqGpuDeath({ ...BASE, details: null })).toBe(false)
    expect(
      shouldRelaunchForVendorqGpuDeath({ ...BASE, platform: 'darwin', details: { type: 'GPU', reason: 'crashed' } })
    ).toBe(false)
  })
})

// ─── marker lifecycle ───────────────────────────────────────────────────────

describe('marker persistence', () => {
  it('round-trips through the userData dir', () => {
    const dir = tmpUserData()
    const marker = vendorqEglFallbackMarker('0.21.5', '580.178.04')

    writeVendorqEglMarker(dir, marker)

    expect(readVendorqEglMarker(dir)).toEqual(marker)
  })

  it('returns null for a missing or garbage marker', () => {
    const dir = tmpUserData()

    expect(readVendorqEglMarker(dir)).toBeNull()
    expect(readVendorqEglMarker(dir, { readFileSync: () => 'not json' as never })).toBeNull()
  })

  it('a healthy boot marks ok; a fallback boot keeps the sticky marker', () => {
    expect(vendorqEglMarkerAfterSuccessfulBoot({ fallbackActive: false })).toEqual({ state: 'ok' })

    expect(
      vendorqEglMarkerAfterSuccessfulBoot({
        fallbackActive: true,
        appVersion: '0.21.5',
        driverVersion: '580.178.04'
      })
    ).toEqual(vendorqEglFallbackMarker('0.21.5', '580.178.04'))
  })
})

describe('qualified VENDORQ witnesses across source updates', () => {
  const buildIdentity = '0.0.0+gsynthetic-new@2026-10-23T00:00:00Z'
  const source = { ...PROBE, appVersion: '0.0.0', buildIdentity }

  it('re-probes a legacy fallback on a source build instead of keeping 0.0.0 forever', () => {
    const marker = vendorqEglFallbackMarker('0.0.0', PROBE.driverVersion)
    expect(decideVendorqEglFallback({ ...source, marker }).enable).toBe(false)
  })

  it('re-probes both fallback and interrupted-boot records from a previous source build', () => {
    for (const state of ['fallback', 'booting'] as const) {
      const marker = { state, version: '0.0.0', driverVersion: PROBE.driverVersion, build: 'older-source-build' }
      expect(decideVendorqEglFallback({ ...source, marker }).enable).toBe(false)
    }
  })

  it('does not trust an unqualified legacy booting marker as a failure of this build', () => {
    expect(decideVendorqEglFallback({ ...source, marker: { state: 'booting' } }).enable).toBe(false)
  })

  it('retains a genuine failed probe only within the same build and driver', () => {
    const probe = decideVendorqEglFallback(source)
    const retry = decideVendorqEglFallback({ ...source, marker: probe.nextMarker })
    expect(retry.enable).toBe(true)
    expect(retry.nextMarker.build).toBe(buildIdentity)
    expect(decideVendorqEglFallback({ ...source, marker: retry.nextMarker }).enable).toBe(true)
    expect(decideVendorqEglFallback({ ...source, marker: retry.nextMarker, driverVersion: '600.2.3' }).enable).toBe(
      false
    )
  })

  it('does not discard a real release fallback or spin when no source identity is available', () => {
    const marker = vendorqEglFallbackMarker(PROBE.appVersion, PROBE.driverVersion)
    expect(decideVendorqEglFallback({ ...PROBE, marker }).enable).toBe(true)
    const unknown = vendorqEglFallbackMarker('0.0.0', PROBE.driverVersion)
    expect(decideVendorqEglFallback({ ...source, marker: unknown, buildIdentity: '0.0.0' }).enable).toBe(true)
  })
})
