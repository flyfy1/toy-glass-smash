// Link 12 of the portals (spec /tmp/agent-tasks/portals/design.md): elements.integ.life's silicon page sends
// ?from=elements-si-<hop>. Smash's own file, not a shared one: elements is outside the toys' link table, so the
// shared portals.ts returns null for it and this small chunk (loaded only for such a visit) shows the tag instead.
// share.ts has already stripped `from` and applied "a share beats a portal". Smash is the end: no portal out.
import { track } from './analytics'
import { locale, type Locale } from './i18n'
import { arrivedFrom } from './share'
import { show } from './components/Portal'

const TAG: Record<Locale, string> = {
  'zh-CN': '二氧化硅，一块。请开始实验。',
  en: 'One pane of silicon dioxide. Begin the experiment.',
  es: 'Un panel de dióxido de silicio. Comience el experimento.',
  fr: "Une vitre en dioxyde de silicium. L'expérience peut commencer.",
  ja: '二酸化ケイ素、一枚。実験を始めてください。',
}

/** The arrival tag and portal_arrive {from: elements}; resolves to the first pane's word, or '' for anything else. */
export function arriveFromElements(tag: [string, string]): string {
  const m = /^elements-si-([12])$/.exec(arrivedFrom)
  if (!m) return ''
  const hop = Number(m[1])
  try {
    sessionStorage.setItem('portal.v', JSON.stringify({ h: hop, f: 'elements' }))
  } catch {
    /* storage blocked: smash has no portal out anyway */
  }
  track('portal_arrive', { from: 'elements', to: 'smash', obj: 'si', hop })
  show({ arrival: TAG[locale], tag, gone: () => {} })
  return 'SiO₂'
}
