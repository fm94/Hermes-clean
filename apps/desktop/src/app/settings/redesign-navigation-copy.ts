import type { BundledLocale } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'

/** Destination names of the redesigned global Settings rail (Figma 856:1834). Classic keeps its own. */
export interface RedesignNavigationCopy {
  accountPlan: string
  models: string
  gateways: string
  sessions: string
  about: string
  agentSettings: string
  agentSettingsDescription: string
}

const COPY: Record<BundledLocale, RedesignNavigationCopy> = {
  en: {
    accountPlan: 'Account & Plan',
    models: 'Models',
    gateways: 'Machines',
    sessions: 'Chats & History',
    about: 'About & Updates',
    agentSettings: 'Agent settings',
    agentSettingsDescription: 'Model, safety, memory and more, per agent'
  },
  fr: {
    accountPlan: 'Compte et forfait',
    models: 'Modèles',
    gateways: 'Machines',
    sessions: 'Discussions et historique',
    about: 'À propos et mises à jour',
    agentSettings: 'Réglages de l’agent',
    agentSettingsDescription: 'Modèle, sécurité, mémoire et plus, par agent'
  },
  de: {
    accountPlan: 'Konto & Tarif',
    models: 'Modelle',
    gateways: 'Rechner',
    sessions: 'Chats & Verlauf',
    about: 'Info & Updates',
    agentSettings: 'Agent-Einstellungen',
    agentSettingsDescription: 'Modell, Sicherheit, Gedächtnis und mehr, je Agent'
  },
  es: {
    accountPlan: 'Cuenta y plan',
    models: 'Modelos',
    gateways: 'Máquinas',
    sessions: 'Chats e historial',
    about: 'Acerca de y actualizaciones',
    agentSettings: 'Ajustes del agente',
    agentSettingsDescription: 'Modelo, seguridad, memoria y más, por agente'
  },
  ja: {
    accountPlan: 'アカウントとプラン',
    models: 'モデル',
    gateways: 'マシン',
    sessions: 'チャットと',
    about: 'とアップデート',
    agentSettings: 'エージェント',
    agentSettingsDescription: 'モデルメモリーなどをエージェントごとに'
  },
  zh: {
    accountPlan: '',
    models: '',
    gateways: '',
    sessions: '',
    about: '',
    agentSettings: '',
    agentSettingsDescription: ''
  },
  'zh-hant': {
    accountPlan: '',
    models: '',
    gateways: '',
    sessions: '',
    about: '',
    agentSettings: '',
    agentSettingsDescription: ''
  },
  ru: {
    accountPlan: 'Аккаунт и тариф',
    models: 'Модели',
    gateways: 'Компьютеры',
    sessions: 'Чаты и история',
    about: 'О программе и обновления',
    agentSettings: 'Настройки агента',
    agentSettingsDescription: 'Модель, безопасность, память и другое для каждого агента'
  },
  ar: {
    accountPlan: 'الحساب والخطة',
    models: 'النماذج',
    gateways: 'الأجهزة',
    sessions: 'المحادثات والسجل',
    about: 'حول والتحديثات',
    agentSettings: 'إعدادات الوكيل',
    agentSettingsDescription: 'النموذج والأمان والذاكرة والمزيد، لكل وكيل'
  }
}

export const redesignNavigationCopy = redesignCopy('settingsNavigation', COPY)
