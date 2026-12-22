import type { FirstRunCopy } from './types_first_run'

export const zhHantFirstRun: FirstRunCopy = {
  guide: {
    title: ' Hermes',
    resume: '',
    upgradeRequired:
      ' Hermes  hermes update Hermes',
    intro: '',
    appearance: '',
    model: '',
    ready: '',
    providerNeeded: '',
    freeModel: '',
    freeUnavailable: '',
    providers: '',
    finish: '',
    skip: '',
    back: '',
    check: '',
    checking: '…',
    privacy: ''
  },
  beats: {
    name: '',
    theme: '',
    layout: '',
    connectors: '',
    plugins: '',
    tour: '',
    build: ''
  },
  namePlaceholder: '',
  useName: name => `${name}`,
  install: '',
  installed: '',
  loading: '…',
  noPlugins: '',
  noneChosen: '',
  noAnswer: '',
  answerRefused: '',
  tours: {
    quick: '',
    full: '',
    skip: ''
  },
  skippedAll: '',
  skip: '',
  skipTip: '',
  skipFailed: '',
  slashOffTitle: '',
  slashOffBody: '',
  localModel: {
    title: '',
    text: (model, size) => `${model}${size}`,
    setUp: '',
    notNow: ''
  },
  intro: {
    greeting: ' Hermes',
    plan: ''
  },
  rerun: {
    title: '',
    description: '',
    action: '',
    failed: ''
  }
}
