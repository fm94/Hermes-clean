// Notification settings copy used when the desktop locale loads.
export const zhNotifications = {
  title: '',
  intro: '',
  enableAll: '',
  enableAllDesc: '',
  focusedHint: ' Hermes ',
  kinds: {
    approval: {
      label: '',
      description: ''
    },
    input: {
      label: '',
      description: 'Hermes '
    },
    turnDone: {
      label: '',
      description: 'Hermes '
    },
    turnError: {
      label: '',
      description: ''
    },
    backgroundDone: {
      label: '',
      description: ''
    },
    inbox: {
      label: '',
      description: ''
    },
    credits: {
      label: '',
      description: ''
    },
    plugin: {
      label: '',
      description: 'Hermes '
    }
  },
  browserPermission: {
    title: '',
    allow: '',
    states: {
      default: ',',
      granted: ',',
      denied: '',
      insecure: ' HTTPS, Tailscale serve HTTP ',
      unsupported: ''
    }
  },
  phonePresence: {
    title: '',
    description: ' Hermes ',
    unsupported: '',
    disconnected: '',
    watchingComputer: (time: string) => `Hermes  ${time} `,
    watchingWindow: (time: string) => `Hermes  ${time} `,
    watchingWindowNoInput: 'Hermes '
  },
  test: '',
  testTitle: 'Hermes',
  testBody: '',
  testSent: '',
  testUnsupported: '',
  muteSoundsTitle: '',
  muteSoundsDesc: '',
  completionSoundTitle: '',
  completionSoundDesc: '',
  completionSoundPreview: '',
  completionSoundVolumeTitle: '',
  completionSoundVolumeDesc: ''
}
