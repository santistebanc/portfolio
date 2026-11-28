import { mkdir, readFile, writeFile } from 'node:fs/promises'

const data = JSON.parse(await readFile(new URL('../src/data/explainers.json', import.meta.url), 'utf8'))
const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;')

for (const [slug, { title, purpose }] of Object.entries(data)) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Invalid project slug: ${slug}`)
  const route = new URL(`work/${slug}/`, dist)
  const html = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(title)} | Carlos Santisteban</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*/, (_, start) => start + escapeHtml(purpose))
    .replace(/(<link rel="canonical" href="[^"]*\/)"/, (_, start) => `${start}work/${slug}/"`)
  await mkdir(route, { recursive: true })
  await writeFile(new URL('index.html', route), html)
}