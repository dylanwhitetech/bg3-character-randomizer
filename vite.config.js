import { marked } from 'marked'

// Only compile our checked-in guide. The browser needs no Markdown parser or network request.
export default {
  plugins: [
    {
      name: 'fateforge-guide',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('/docs/fateforge-guide.md')) return
        // Both dialogs use one excerpt. Require one ordered pair of markers.
        const html = marked.parse(source)
        const parts = html.split(/<!-- quick-help:(start|end) -->/)
        const [before, start, help, end, after] = parts
        if (parts.length !== 5 || start !== 'start' || end !== 'end' || !help.trim()) {
          throw Error('Check the quick-help markers in docs/fateforge-guide.md')
        }
        return {
          code: `export const quickHelp = ${JSON.stringify(help)}
                 export default ${JSON.stringify(before)} + quickHelp + ${JSON.stringify(after)}`,
          map: null,
        }
      },
    },
  ],
}
