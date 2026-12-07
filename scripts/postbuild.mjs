/**
 * Depois do `react-router build`: copia o 404 pré-renderizado para `build/client/404.html`,
 * que a Netlify serve com status 404 em qualquer caminho sem arquivo.
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const CLIENT = path.resolve(import.meta.dirname, '../build/client')
await fs.copyFile(path.join(CLIENT, '404/index.html'), path.join(CLIENT, '404.html'))
console.log('build/client/404.html')
