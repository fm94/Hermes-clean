import type { PersonalitiesTranslations } from './types_personalities'

export const jaPersonalities: PersonalitiesTranslations = {
  custom: 'カスタム…',
  edit: '',
  delete: '',
  createTitle: 'しいパーソナリティ',
  editTitle: name => `${name} を`,
  dialogDescription: 'このののエージェントにされますはしいチャットでわれます',
  name: '',
  namePlaceholder: ': poet',
  nameHint: '1で: - または _どのチャットでも /personality でりえられます',
  description: '',
  descriptionPlaceholder: 'パーソナリティにされるいメモ',
  optional: '',
  systemPrompt: 'システムプロンプト',
  systemPromptPlaceholder: 'Hermes のしとふるまいをいてください',
  errors: {
    nameRequired: 'をしてください',
    nameInvalid: '1でしてください: - または _',
    nameTaken: 'こののパーソナリティはすでにあります',
    promptRequired: 'システムプロンプトをしてください'
  },
  cancel: 'キャンセル',
  create: '',
  save: '',
  deleteTitle: name => `パーソナリティ ${name} をしますか?`,
  deleteDescription: 'のしいチャットはパーソナリティなしにります',
  deleteUnsupported:
    'このエージェントではここからパーソナリティをできませんHermes がいかがパッケージマネージャーでされていますがされているからエントリをしてください'
}
