import { JSDOM } from 'jsdom'
import { setTimeout as delay } from 'node:timers/promises'

const cache = new Map()
export const pageCount = () => cache.size
let nextFetch = 0

async function fetchPage(title) {
  const url = 'https://bg3.wiki/wiki/' + encodeURIComponent(title.replaceAll(' ', '_'))
  for (let attempt = 0; attempt < 3; attempt++) {
    const start = Math.max(Date.now(), nextFetch)
    nextFetch = start + 500
    await delay(start - Date.now())
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(20000),
        headers: {
          'User-Agent':
            'BG3CharacterRandomizer/0.1 (+https://github.com/dylanwhitetech/bg3-character-randomizer)',
        },
      })
      if (!response.ok) throw Error('HTTP ' + response.status)
      return await response.text()
    } catch (error) {
      if (attempt === 2) throw Error(url + ': ' + error.message)
      await delay(2000 * (attempt + 1))
    }
  }
}

export function wikiHtml(title) {
  if (!cache.has(title)) cache.set(title, fetchPage(title))
  return cache.get(title)
}

export async function wiki(title) {
  return new JSDOM(await wikiHtml(title)).window.document
}
