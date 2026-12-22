import { type BundledLocale, useI18n } from '@/i18n'
import { redesignCopy } from '@/i18n/redesign-copy'
import { RU_NOUN } from '@/i18n/ru_plural'

/** Branched chat sidebar & transcript copy across all 9 bundled desktop locales. */
export interface PortalBranchCopy {
  /** Overflow button under a parent chat with > 2 branches ("3 more branches"). */
  moreBranches: (count: number) => string
  /** Spoken qualifier on a nested branch row: "branch of <parent title>". */
  branchOf: (parentTitle: string) => string
  /** Inline fork boundary label wrapping the parent chat title button. */
  branchedFrom: { before: string; after: string }
  /** Accessible label for clicking the parent chat title in the fork marker. */
  openParentChat: (parentTitle: string) => string
  /** Fallback when a parent session carries no title yet. */
  untitledChat: string
}

const COPY: Record<BundledLocale, PortalBranchCopy> = {
  en: {
    moreBranches: count => (count === 1 ? '1 more branch' : `${count} more branches`),
    branchOf: parentTitle => `branch of ${parentTitle}`,
    branchedFrom: { before: 'Branched from ', after: '' },
    openParentChat: parentTitle => `Open parent chat: ${parentTitle}`,
    untitledChat: 'Untitled chat'
  },
  zh: {
    moreBranches: count => ` ${count} `,
    branchOf: parentTitle => ` ${parentTitle}`,
    branchedFrom: { before: ' ', after: '' },
    openParentChat: parentTitle => `${parentTitle}`,
    untitledChat: ''
  },
  'zh-hant': {
    moreBranches: count => ` ${count} `,
    branchOf: parentTitle => ` ${parentTitle}`,
    branchedFrom: { before: ' ', after: '' },
    openParentChat: parentTitle => `${parentTitle}`,
    untitledChat: ''
  },
  ja: {
    moreBranches: count => ` ${count} のブランチ`,
    branchOf: parentTitle => `${parentTitle} から`,
    branchedFrom: { before: '', after: ' から' },
    openParentChat: parentTitle => `チャットをく: ${parentTitle}`,
    untitledChat: 'のチャット'
  },
  ar: {
    moreBranches: count => {
      if (count === 1) {
        return 'فرع إضافي واحد'
      }

      if (count === 2) {
        return 'فرعان إضافيان'
      }

      return count % 100 >= 3 && count % 100 <= 10 ? `${count} فروع إضافية` : `${count} فرعًا إضافيًا`
    },
    branchOf: parentTitle => `متفرّع من ${parentTitle}`,
    branchedFrom: { before: 'متفرّع من ', after: '' },
    openParentChat: parentTitle => `فتح المحادثة الأصلية: ${parentTitle}`,
    untitledChat: 'محادثة بدون عنوان'
  },
  ru: {
    moreBranches: count => `Ещё ${count} ${RU_NOUN(count, 'ветка', 'ветки', 'веток')}`,
    branchOf: parentTitle => `ответвление от ${parentTitle}`,
    branchedFrom: { before: 'Ответвление от ', after: '' },
    openParentChat: parentTitle => `Открыть исходный чат: ${parentTitle}`,
    untitledChat: 'Чат без названия'
  },
  fr: {
    moreBranches: count => (count === 1 ? '1 autre branche' : `${count} autres branches`),
    branchOf: parentTitle => `branche de ${parentTitle}`,
    branchedFrom: { before: 'Dérivé de ', after: '' },
    openParentChat: parentTitle => `Ouvrir la discussion parente : ${parentTitle}`,
    untitledChat: 'Discussion sans titre'
  },
  de: {
    moreBranches: count => (count === 1 ? '1 weiterer Branch' : `${count} weitere Branches`),
    branchOf: parentTitle => `Branch von ${parentTitle}`,
    branchedFrom: { before: 'Abgezweigt von ', after: '' },
    openParentChat: parentTitle => `Übergeordneten Chat öffnen: ${parentTitle}`,
    untitledChat: 'Unbenannter Chat'
  },
  es: {
    moreBranches: count => (count === 1 ? '1 rama más' : `${count} ramas más`),
    branchOf: parentTitle => `rama de ${parentTitle}`,
    branchedFrom: { before: 'Ramificado desde ', after: '' },
    openParentChat: parentTitle => `Abrir el chat principal: ${parentTitle}`,
    untitledChat: 'Chat sin título'
  }
}

export const portalBranchCopyFor = redesignCopy('portalBranch', COPY)

export function usePortalBranchCopy(): PortalBranchCopy {
  return portalBranchCopyFor(useI18n().locale)
}
