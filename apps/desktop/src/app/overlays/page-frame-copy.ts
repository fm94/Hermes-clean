import { useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import type { BundledLocale } from '@/i18n/types'

/** The redesign's page descriptions for routed pages whose heading had none (or only a raw count),
 *  and titles that used to carry a count. Counts move to the heading row's quiet meta slot. */
export interface PageFrameCopy {
  agentsDescription: string
  libraryDescription: string
  messagingDescription: string
  schedulesDescription: string
  webhooksTitle: string
}

const COPY: Record<BundledLocale, PageFrameCopy> = {
  en: {
    agentsDescription:
      'Every agent on this device and the machines you connect. Open one to see and change its settings.',
    libraryDescription: 'Images, files and links your agents made or saved, all in one place.',
    messagingDescription: 'Reach your agents from the chat apps you already use, and choose who may talk to them.',
    schedulesDescription: 'Tasks your agents run on a schedule. Change what a routine does in its agent’s settings.',
    webhooksTitle: 'Webhooks'
  },
  fr: {
    agentsDescription:
      'Tous les agents de cet appareil et des machines connectées. Ouvrez-en un pour voir et modifier ses réglages.',
    libraryDescription: 'Images, fichiers et liens que vos agents ont créés ou enregistrés, réunis au même endroit.',
    messagingDescription: 'Parlez à vos agents depuis vos messageries habituelles et choisissez qui peut leur écrire.',
    schedulesDescription: 'Les tâches que vos agents exécutent selon un horaire. Modifiez une routine dans les réglages de son agent.',
    webhooksTitle: 'Webhooks'
  },
  de: {
    agentsDescription:
      'Alle Agenten auf diesem Gerät und den verbundenen Rechnern. Öffne einen, um seine Einstellungen zu sehen und zu ändern.',
    libraryDescription: 'Bilder, Dateien und Links, die deine Agenten erstellt oder gespeichert haben – alles an einem Ort.',
    messagingDescription:
      'Erreiche deine Agenten über die Chat-Apps, die du schon nutzt, und lege fest, wer mit ihnen schreiben darf.',
    schedulesDescription: 'Aufgaben, die deine Agenten nach Zeitplan ausführen. Was eine Routine tut, änderst du in den Einstellungen ihres Agenten.',
    webhooksTitle: 'Webhooks'
  },
  es: {
    agentsDescription:
      'Todos los agentes de este dispositivo y de las máquinas que conectes. Abre uno para ver y cambiar sus ajustes.',
    libraryDescription: 'Imágenes, archivos y enlaces que tus agentes crearon o guardaron, todo en un solo lugar.',
    messagingDescription: 'Habla con tus agentes desde las apps de chat que ya usas y elige quién puede escribirles.',
    schedulesDescription: 'Tareas que tus agentes ejecutan según un horario. Cambia lo que hace una rutina en los ajustes de su agente.',
    webhooksTitle: 'Webhooks'
  },
  ja: {
    agentsDescription: 'このデバイスとしたマシンのすべてのエージェントくとを・できます',
    libraryDescription: 'エージェントがまたはした・ファイル・リンクをひとつのにまとめます',
    messagingDescription: 'いれたチャットアプリからエージェントにしかけがやりりできるかをべます',
    schedulesDescription: 'エージェントがスケジュールどおりにするタスクですはエージェントのでします',
    webhooksTitle: 'Webhook'
  },
  zh: {
    agentsDescription: '',
    libraryDescription: '',
    messagingDescription: '',
    schedulesDescription: '',
    webhooksTitle: 'Webhook'
  },
  'zh-hant': {
    agentsDescription: '',
    libraryDescription: '',
    messagingDescription: '',
    schedulesDescription: '',
    webhooksTitle: 'Webhooks'
  },
  ru: {
    agentsDescription:
      'Все агенты на этом устройстве и на подключённых компьютерах. Откройте агента, чтобы посмотреть и изменить его настройки.',
    libraryDescription: 'Изображения, файлы и ссылки, созданные или сохранённые вашими агентами, — всё в одном месте.',
    messagingDescription: 'Пишите агентам из привычных мессенджеров и выбирайте, кто может с ними общаться.',
    schedulesDescription: 'Задачи, которые ваши агенты выполняют по расписанию. Что делает задача, меняется в настройках её агента.',
    webhooksTitle: 'Вебхуки'
  },
  ar: {
    agentsDescription: 'كل الوكلاء على هذا الجهاز وعلى الأجهزة التي تتصل بها. افتح أحدها لعرض إعداداته وتغييرها.',
    libraryDescription: 'الصور والملفات والروابط التي أنشأها وكلاؤك أو حفظوها، في مكان واحد.',
    messagingDescription: 'تواصل مع وكلائك من تطبيقات الدردشة التي تستخدمها، واختر من يمكنه مراسلتهم.',
    schedulesDescription: 'مهام ينفّذها وكلاؤك وفق جدول زمني. غيّر ما تفعله المهمة من إعدادات وكيلها.',
    webhooksTitle: 'خطافات الويب'
  }
}

export const pageFrameCopy = redesignCopy('pageFrame', COPY)

export function usePageFrameCopy(): PageFrameCopy {
  const { locale } = useI18n()

  return pageFrameCopy(locale)
}
