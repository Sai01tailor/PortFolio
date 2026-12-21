import assert from 'node:assert/strict'
import fs from 'node:fs'

const defaults = JSON.parse(fs.readFileSync(new URL('../src/data/portfolio.json', import.meta.url)))
const source = fs.readFileSync(new URL('../src/api/portfolioClient.js', import.meta.url), 'utf8')
  .replace("import defaults from '../data/portfolio.json'", `const defaults = ${JSON.stringify(defaults)}`)
const { default: client, STORAGE_KEY, CONTENT_VERSION, initializePortfolio } = await import(`data:text/javascript;base64,${Buffer.from(source).toString('base64')}`)
const store = new Map()
globalThis.localStorage = { getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) }

assert.equal(initializePortfolio().projects.length, defaults.projects.length)
assert.equal(JSON.parse(store.get(STORAGE_KEY)).version, CONTENT_VERSION)
let cached = JSON.parse(store.get(STORAGE_KEY))
cached.data.projects[0].name = 'Cached project'
store.set(STORAGE_KEY, JSON.stringify(cached))
assert.equal((await client.get('/api/v1/projects'))[0].name, 'Cached project')
const detached = await client.get('/api/v1/projects')
detached[0].name = 'Mutated response'
assert.equal((await client.get('/api/v1/projects'))[0].name, 'Cached project')
for (const path of ['socials','achievements','tech-stack','skills','timeline','projects/featured']) {
  assert.ok((await client.get(`/api/v1/${path}`)).length > 0)
}
assert.ok((await client.get('/api/v1/projects/featured')).every(p => p.isFeatured))
for (const value of ['broken JSON', JSON.stringify({version:'old',data:cached.data}), JSON.stringify({version:CONTENT_VERSION,data:{projects:[]}})]) {
  store.set(STORAGE_KEY,value)
  assert.equal(initializePortfolio().projects[0].name,defaults.projects[0].name)
}
globalThis.localStorage = { getItem() { throw new Error('Storage denied') }, setItem() { throw new Error('Quota exceeded') } }
assert.ok((await client.get('/api/v1/projects')).length > 0)
await assert.rejects(client.get('/api/v1/not-real'), /Unknown portfolio content path/)
assert.ok(!source.includes('fetch(') && !source.includes('axios'))
console.log('PASS: first visit, cached repeat visit, detached responses, all content routes, featured filtering, malformed/stale/incomplete cache, denied storage and unknown paths. No content network calls.')
