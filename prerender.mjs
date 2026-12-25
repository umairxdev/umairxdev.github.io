// Publish the whole profile in plain HTML as well as hydrating it in the browser.
import { createServer } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  appType: 'custom'
})
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const markup = renderToString(createElement(App))
  const file = 'dist/index.html'
  const template = await readFile(file, 'utf8')
  await writeFile(file, template.replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>'))
} finally {
  await server.close()
}
