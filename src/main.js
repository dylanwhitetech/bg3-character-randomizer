import './style.css'
import { classes, races } from './rules.js'
import { defaults, rollParty, rollCharacter, classKey } from './generator.js'
import { icon, sheet, savePng, wikiLink } from './sheet.js'
import guide from '../docs/fateforge-guide.md'
import exampleUrl from '../docs/persuasive-mind-weaver.png'

const $ = (id) => document.getElementById(id)
const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0]
const historyKey = 'fateforge.v1'
const keys = classes.flatMap((c) => c.subclasses.map((s) => classKey(c.name, s)))
let excluded = []
let current,
  party,
  active = 0
let recent = []
try {
  const data = JSON.parse(localStorage.getItem(historyKey))
  if (Array.isArray(data)) recent = data.slice(0, 20)
} catch {
  /* Browsing without storage is supported. */
}

for (const item of document.querySelectorAll('[data-icon]')) item.outerHTML = icon(item.dataset.icon)

const option = (value, label) => `<option value="${value}">${label}</option>`
const select = (id, label, glyph, list) => `<label>${label}
  <span class="input">${icon(glyph)}<select id="${id}">${list}</select>${icon('chevron', 16)}</span>
</label>`
$('size').innerHTML = [1, 2, 3, 4]
  .map((n) => `<label><input type="radio" name="size" value="${n}"><span>${n}</span></label>`)
  .join('')
$('filters').innerHTML =
  select(
    'count',
    'Class mix',
    'type',
    ['Any mix', 'Single class', 'Two classes', 'Three classes', 'Four classes']
      .map((s, i) => option(i, s))
      .join(''),
  ) +
  select(
    'primary',
    'Primary class',
    'Fighter',
    option('', 'Any class') + classes.map((c) => option(c.name, c.name)).join(''),
  ) +
  select(
    'race',
    'Race',
    'person',
    option('', 'Any race') +
      races
        .map((r) =>
          r.subraces.length
            ? `<optgroup label="${r.name}">${option(r.name, r.name + ' · Any') + r.subraces.map((s) => option(s, s)).join('')}</optgroup>`
            : option(r.name, r.name),
        )
        .join(''),
  )
$('weights').innerHTML = ['Martial', 'Caster', 'Hybrid']
  .map((name, i) => `<label>${name}<input id="weight${i}" type="number" min="0" max="100" required></label>`)
  .join('')

function updateControls() {
  const solo = $('settings').elements.size.value === '1'
  $('roll').innerHTML = icon('dice', 22) + (solo ? 'Roll character' : 'Roll party')
  $('pool').textContent = `Subclass pool  ·  ${keys.length - excluded.length} / ${keys.length}`
  for (const input of $('weights').querySelectorAll('input')) input.disabled = !!$('primary').value
  $('error').textContent = ''
}
function setForm(options) {
  $('settings').elements.size.value = options.size
  for (const id of ['count', 'primary', 'race']) $(id).value = options[id]
  options.weights.forEach((value, i) => ($('weight' + i).value = value))
  excluded = [...options.excluded]
  updateControls()
}
function getForm() {
  return {
    size: Number($('settings').elements.size.value),
    count: Number($('count').value),
    race: $('race').value,
    primary: $('primary').value,
    weights: defaults.weights.map((_, i) => Number($('weight' + i).value)),
    excluded: [...excluded],
  }
}
function showCharacter(index) {
  active = index
  $('overview').hidden = party.length < 2
  $('party').innerHTML = party
    .map((p, i) => {
      const name = p.classes[0].name
      return `<button class="${name}" aria-label="Character ${i + 1}, ${name}" title="${p.title}" aria-pressed="${index === i}">
      ${icon(name, 19)} <span>${name}</span><small>${i + 1}</small>
    </button>`
    })
    .join('')
  $('sheet').innerHTML = sheet(party[active])
}

function replay(entry) {
  const p = rollParty(entry.seed, entry.options)
  for (const [index, seed] of entry.rerolls) {
    p[index] = rollCharacter(
      seed,
      entry.options,
      p.filter((_, i) => i !== index),
    )
  }
  return p
}
function save(entry, index = 0) {
  party = replay(entry)
  current = entry
  recent = [entry, ...recent].slice(0, 20)
  try {
    localStorage.setItem(historyKey, JSON.stringify(recent))
  } catch {
    /* Keep session history. */
  }
  showCharacter(index)
}
let timer
function note(message) {
  clearTimeout(timer)
  $('notice').textContent = message
  timer = setTimeout(() => ($('notice').textContent = ''), 3200)
}
function generate() {
  try {
    save({ seed: newSeed(), options: getForm(), rerolls: [] })
    $('error').textContent = ''
    if (matchMedia('(max-width: 800px)').matches) $('results').scrollIntoView()
    note(party.length === 1 ? 'Character rolled' : 'New party rolled')
  } catch (error) {
    $('error').textContent = error.message
  }
}
$('settings').onchange = updateControls
$('reset').onclick = () => setForm(defaults)
$('settings').onsubmit = (event) => {
  event.preventDefault()
  generate()
}
$('party').onclick = (event) => {
  const btn = event.target.closest('button')
  if (!btn) return
  showCharacter([...$('party').children].indexOf(btn))
  $('party').children[active].focus({ preventScroll: true })
}
$('reroll').onclick = () => {
  save({ ...current, rerolls: [...current.rerolls, [active, newSeed()]] }, active)
  note('Rerolled character ' + (active + 1))
}
$('export').onclick = async () => {
  $('export').disabled = true
  try {
    await savePng($('sheet'), party[active].title)
  } catch (error) {
    console.error(error)
    note('PNG export failed. Please retry in Chrome or Edge.')
  } finally {
    $('export').disabled = false
  }
}
function modal(title, html) {
  $('modal').classList.toggle('wide', title === 'Party overview')
  $('modal').classList.toggle('guide', title === 'Fateforge guide')
  $('modal-title').textContent = title
  $('content').innerHTML = html
  if (!$('modal').open) $('modal').showModal()
  $('modal').scrollTop = 0
  $('content').scrollTop = 0
}
$('close').onclick = () => $('modal').close()
$('overview').onclick = () => {
  modal(
    'Party overview',
    party
      .map((c, i) => {
        const split = c.classes.map((k) => (k.subclass ?? k.name) + ' ' + k.levels).join(' / ')
        return `<button class="entry recap" data-index="${i}">
      <strong>${c.title}</strong>${c.race} · ${split}
      <span>${c.description}</span></button>`
      })
      .join(''),
  )
  for (const btn of $('content').querySelectorAll('button'))
    btn.onclick = () => {
      showCharacter(Number(btn.dataset.index))
      $('modal').close()
    }
}
$('history').onclick = () => {
  modal(
    'Roll history',
    '<p>Last 20 rolls in this browser. Select a party to restore its settings and sheets.</p>' +
      recent
        .map((entry, i) => {
          const builds = replay(entry)
          return `<button class="entry" data-entry="${i}"><strong>${builds[0].title}</strong>
      ${builds.map((p) => p.classes[0].name).join(' · ')}</button>`
        })
        .join(''),
  )
  for (const btn of $('content').querySelectorAll('button'))
    btn.onclick = () => {
      current = recent[btn.dataset.entry]
      setForm(current.options)
      party = replay(current)
      showCharacter(0)
      $('modal').close()
      $('results').scrollIntoView({ block: 'nearest' })
    }
}
$('pool').onclick = () => {
  modal(
    'Subclass pool',
    `<p>Uncheck all subclasses under a class to exclude it, even from short dips.</p>
    <div class="tools"><button id="all">Select all</button><button id="none">Clear all</button></div>
    ${classes
      .map(
        (c) => `<fieldset class="pool"><legend>${c.name}</legend>
      ${c.subclasses
        .map((sub) => {
          const key = classKey(c.name, sub)
          return `<label><input type="checkbox" value="${key}" ${excluded.includes(key) ? '' : 'checked'}>${sub}</label>`
        })
        .join('')}</fieldset>`,
      )
      .join('')}
    <div class="apply"><button id="apply" class="gold">Apply selection</button></div>`,
  )
  const checks = [...$('content').querySelectorAll('input')]
  const refresh = () => {
    $('apply').disabled = !checks.some((c) => c.checked)
  }
  $('content').onchange = refresh
  for (const id of ['all', 'none'])
    $(id).onclick = () => {
      checks.forEach((c) => (c.checked = id === 'all'))
      refresh()
    }
  $('apply').onclick = () => {
    excluded = checks.filter((c) => !c.checked).map((c) => c.value)
    updateControls()
    $('modal').close()
  }
}
function showGuide() {
  modal('Fateforge guide', guide)
  const body = $('content')
  body.querySelector('h1').remove()
  for (const heading of body.querySelectorAll('h2, h3')) {
    heading.id = heading.textContent
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, '')
      .replaceAll(' ', '-')
    heading.tabIndex = -1
  }
  const repo = 'https://github.com/dylanwhitetech/bg3-character-randomizer/blob/main/docs/'
  for (const link of body.querySelectorAll('a')) {
    const href = link.getAttribute('href')
    if (href.startsWith('#')) {
      link.onclick = (event) => {
        event.preventDefault()
        const heading = $(href.slice(1))
        heading.focus({ preventScroll: true })
        heading.scrollIntoView({ block: 'start' })
      }
      continue
    }
    if (href.endsWith('.png')) link.href = exampleUrl
    else if (href === 'http://localhost:5180') link.href = location.origin
    else link.href = new URL(href, repo).href
    link.target = '_blank'
    link.rel = 'noreferrer'
  }
  $('back').focus()
}

function showHelp() {
  modal(
    'How it works',
    `
  <button id="read-guide" class="outline">${icon('help')} Read the full Fateforge guide</button>
  <h3>Built on dice rolls and game rules</h3>
  <p>Your browser rolls from local tables of classes, spells and feats, then picks a fitting line from 500 prewritten quirks. We test sample builds against rules from ${wikiLink('Classes', 'BG3.wiki')}.</p>
  <p>AI helped develop Fateforge and write the quirks. Fateforge uses no AI to generate characters. Every roll happens locally, without accounts or tracking.</p>
  <h3>Roll one character or a party</h3>
  <p>Choose a party size and roll. On Explorer difficulty, set <strong>Class mix</strong> to <strong>Single class</strong>. Use the group icon to compare sheets. The circular arrows reroll just the selected character using the original settings.</p>
  <h3>Follow the sheet</h3>
  <p>Start with the first class listed. The title and quirk are optional roleplay ideas. Starting scores already include the +2 and +1 bonuses. Follow one row per level and choose skills, prepared spells, replacements and any unlisted options yourself.</p>
  <h3>Keep a favorite</h3>
  <p><strong>Roll history</strong> remembers up to 20 rolls in this browser. Use <strong>Export PNG</strong> to keep an exact copy of the selected sheet or share it on Discord.</p>
  <p>Inspired by <a href="https://github.com/jokaah/bg3_random_build" target="_blank" rel="noreferrer">jokaah’s random build generator</a>. <a href="https://github.com/dylanwhitetech/bg3-character-randomizer" target="_blank" rel="noreferrer">Explore the source code</a>.</p>`,
  )
  $('read-guide').onclick = showGuide
}
$('help').onclick = showHelp
$('back').onclick = () => {
  showHelp()
  $('read-guide').focus()
}

try {
  if (!recent.length) throw Error('First visit')
  current = recent[0]
  party = replay(current)
  setForm(current.options)
  showCharacter(0)
} catch {
  recent = []
  setForm(defaults)
  save({ seed: newSeed(), options: getForm(), rerolls: [] })
}
