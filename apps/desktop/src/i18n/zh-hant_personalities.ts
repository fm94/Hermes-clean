import type { PersonalitiesTranslations } from './types_personalities'

export const zhHantPersonalities: PersonalitiesTranslations = {
  custom: '…',
  edit: '',
  delete: '',
  createTitle: '',
  editTitle: name => ` ${name}`,
  dialogDescription: '',
  name: '',
  namePlaceholder: ' poet',
  nameHint: '-  _ /personality ',
  description: '',
  descriptionPlaceholder: '',
  optional: '',
  systemPrompt: '',
  systemPromptPlaceholder: ' Hermes ',
  errors: {
    nameRequired: '',
    nameInvalid: '-  _',
    nameTaken: '',
    promptRequired: ''
  },
  cancel: '',
  create: '',
  save: '',
  deleteTitle: name => ` ${name}`,
  deleteDescription: '',
  deleteUnsupported:
    ' Hermes '
}
