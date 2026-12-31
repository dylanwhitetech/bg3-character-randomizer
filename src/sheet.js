import {
  createElement,
  Axe,
  Music,
  Sun,
  Leaf,
  Swords,
  Hand,
  Shield,
  Crosshair,
  Sword,
  Flame,
  Eye,
  BookOpen,
  BookOpenText,
  ScrollText,
  History,
  SlidersHorizontal,
  RotateCcw,
  RefreshCw,
  Download,
  ChevronDown,
  X,
  Settings2,
  Dices,
  Users,
  UserRound,
  Sparkles,
  Backpack,
  Drama,
  Route,
  Feather,
  Gem,
  ListFilter,
} from 'lucide'
import { features } from './features.js'

const icons = {
  Barbarian: Axe,
  Bard: Music,
  Cleric: Sun,
  Druid: Leaf,
  Fighter: Swords,
  Monk: Hand,
  Paladin: Shield,
  Ranger: Crosshair,
  Rogue: Sword,
  Sorcerer: Flame,
  Warlock: Eye,
  Wizard: BookOpen,
  history: History,
  help: BookOpenText,
  sliders: SlidersHorizontal,
  reset: RotateCcw,
  reroll: RefreshCw,
  export: Download,
  chevron: ChevronDown,
  close: X,
  adjust: Settings2,
  dice: Dices,
  party: Users,
  person: UserRound,
  theme: Sparkles,
  combat: Swords,
  roleplay: Drama,
  gear: Backpack,
  levels: Route,
  background: ScrollText,
  race: Feather,
  stats: Gem,
  type: ListFilter,
}
export function icon(name, size = 18) {
  return createElement(icons[name], { width: size, height: size, 'aria-hidden': 'true', 'stroke-width': 1.7 })
    .outerHTML
}
export const modes = { mixed: 'Any theme', roleplay: 'Roleplay', combat: 'Combat', gear: 'Equipment' }
export const wikiLink = (page, label) =>
  `<a href="https://bg3.wiki/wiki/${encodeURIComponent(page.replaceAll(' ', '_'))}" target="_blank" rel="noreferrer">${label}</a>`

function levelLine({ name, classLevel, choices }, index) {
  const items = choices.map((choice) => {
    const [key, text] = choice.split(' · ')
    const special = ['Feat', 'Subclass'].includes(key)
    return `<span class="pick ${special ? 'highlight' : ''}"><b>${key}</b> ${text}</span>`
  })
  const feature = features[name]?.[classLevel]
  const fallback = feature ? 'Automatic · ' + feature : 'No rolled choice'
  return `<li>
    <span class="number">${index + 1}</span>
    <strong>${name} ${classLevel}</strong>
    <div>${items.join('') || `<span class="muted">${fallback}</span>`}</div>
  </li>`
}

export function sheet(c) {
  const main = c.classes[0].name
  return `<div class="identity">
      <div class="medallion ${main}">${icon(main, 42)}</div>
      <div class="intro-text">
        <div class="lineage">${wikiLink(c.ancestry, c.race === 'Duergar' ? 'Duergar (Dwarf)' : c.race)} <em>◆</em> ${wikiLink('Backgrounds', c.background)} <em>◆</em> Level 12</div>
        <h2>${c.title}</h2>
        <div class="path">${c.classes
          .map(
            ({ name, levels, subclass }) =>
              `<span>${wikiLink(name, name + ' ' + levels)}${subclass ? ' <small>(' + subclass + ')</small>' : ''}</span>`,
          )
          .join(' <i>/</i> ')}</div>
      </div>
    </div>
    <div class="challenge">
      ${icon(c.category, 23)}
      <div><h3>${modes[c.category]} challenge</h3>
      <p>${c.challenge}</p></div>
    </div>
    <div class="section-head"><h3>Starting abilities</h3></div>
    <div class="scores">
      ${c.scores.map((s) => `<div><span>${s.name}</span><strong>${s.value}</strong>${s.bonus ? `<sup title="Starting bonus included">+${s.bonus}</sup>` : ''}</div>`).join('')}
    </div>
    <div class="section-head"><h3>Level progression</h3></div>
    <ol class="levels">${c.steps.map(levelLine).join('')}</ol>
    <div class="sheet-foot">${icon('background', 16)} <span>Bonuses included. Choose prepared spells, swaps and unlisted options in game.</span><strong>Fateforge · BG3</strong></div>`
}

export async function savePng(node, title) {
  // Render the same sheet in a fixed-width, offscreen layout even on a phone.
  const { toBlob } = await import('html-to-image')
  const holder = document.createElement('div')
  holder.className = 'studio'
  const copy = node.cloneNode(true)
  copy.removeAttribute('id')
  copy.classList.add('print')
  holder.append(copy)
  document.body.append(holder)
  try {
    await document.fonts.ready
    const blob = await toBlob(copy, { pixelRatio: 2, backgroundColor: '#171721' })
    if (!blob || !blob.size) throw Error('Empty PNG')
    const link = document.createElement('a')
    link.download = title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png'
    link.href = URL.createObjectURL(blob)
    document.body.append(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  } finally {
    holder.remove()
  }
}
