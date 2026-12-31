import { marked } from 'marked'

// Only compile our checked-in guide. The browser needs no Markdown parser or network request.
export default {
  plugins: [
    {
      name: 'fateforge-guide',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('/docs/fateforge-guide.md')) return
        return { code: 'export default ' + JSON.stringify(marked.parse(source)), map: null }
      },
    },
  ],
}
