import type { TranslationOverrides } from './define-locale'

/** Chinese copy for the Plugins tab: updating an installed plugin and the folders it may use. */
export const zhPluginUpdate = {
  capabilitiesTitle: '',
  pinInspectionFailed: (pin, reason) => ` ${pin}${reason}`,
  pinInspectionMismatch: pin => ` ${pin}`,
  updateToPin: (sha: string) => ` ${sha}`,
  updateFailed: (name: string) => ` ${name}`,
  updated: (name: string) => `${name} `,
  folderAccess: {
    title: '',
    hint: (name: string) => `${name} `,
    revoke: '',
    revokeLabel: (path: string) => ` ${path} `,
    revoked: (name: string, path: string) => `${name}  ${path}`,
    revokeFailed: (name: string) => ` ${name} `,
    pickerTitle: (name: string) => ` ${name} `,
    pickerButton: '',
    refusedProtected: (name: string) =>
      `${name}  Hermes `,
    loadFailed: (name: string) => ` ${name} `
  }
} satisfies NonNullable<NonNullable<TranslationOverrides['skills']>['plugins']>
