import { readFileSync } from 'node:fs'
import projects from '../src/data/projectsData.js'
import aliases from '../src/data/legacyProjects.js'

const owner = 'abdurrah0006'
const site = `https://${owner}.github.io/`
const paths = new Map([
  [`${owner}.github.io`, ''],
  ['portfolio-v1', 'V1/'],
  ['portfolio-v2', 'V2/'],
])
const featured = projects.filter(p => p.featured)
const managed = projects.filter(p => !p.portfolioOnly)
const issues = []
const ids = new Set()
const names = new Set()

function check(ok, context, message) {
  if (!ok) issues.push(`${context} — ${message}`)
}

for (const p of projects) {
  const { id, repo, links, image, screenshots, demos = [] } = p
  check(/^[a-z0-9-]+$/.test(id) && !ids.has(id), repo, 'invalid or duplicate case study ID')
  check(!names.has(repo.toLowerCase()), repo, 'duplicate repository')
  ids.add(id)
  names.add(repo.toLowerCase())
  check(links.github === `https://github.com/${owner}/${repo}`, repo, 'incorrect GitHub URL')
  check(URL.canParse(links.live) && links.live.startsWith('https://'), repo, 'invalid live URL')
  if (!p.portfolioOnly) {
    check(links.live === site + (paths.get(repo) ?? repo + '/'), repo, 'unexpected Pages path')
    check(screenshots.length > 0, repo, 'missing second screenshot')
  }
  if (links.api) check(/^https:\/\/[\w-]+\.onrender\.com\/api\/health$/.test(links.api), repo, 'invalid API health URL')
  for (const key of ['preview', 'problem', 'solution']) {
    check(p[key]?.description?.trim(), repo, `missing ${key}`)
  }
  for (const key of ['features', 'technologies', 'challenges', 'learnings']) {
    check(p[key]?.length, repo, `missing ${key}`)
  }
  for (const src of [image, ...screenshots]) {
    try {
      if (!/^\/images\/cases\/[\w-]+\/[\w-]+\.webp$/.test(src)) throw Error()
      const data = readFileSync(new URL('../public' + src, import.meta.url))
      check(data.toString('ascii', 8, 12) === 'WEBP', repo, `invalid image ${src}`)
    } catch {
      issues.push(`${repo} — missing image or invalid path ${src}`)
    }
  }
  for (const demo of demos) {
    const slug = demo.href.slice(links.live.length, -1)
    check(/^[\w-]+$/.test(slug) && demo.href === links.live + slug + '/' &&
      demo.code === links.github + '/tree/main/' + slug, repo, `incorrect demo links for ${demo.title}`)
  }
}
for (const [oldId, repo] of Object.entries(aliases)) {
  check(!ids.has(oldId) && projects.some(p => p.repo === repo), oldId, 'invalid case study alias')
}

async function get(url) {
  const headers = new URL(url).hostname === 'api.github.com' && process.env.GITHUB_TOKEN
    ? { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN }
    : {}
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, { headers, signal: AbortSignal.timeout(15000) })
      if (!response.ok) throw Error(`HTTP ${response.status}`)
      return await response.text()
    } catch (error) {
      if (attempt === 3) throw Error(`${url} — ${error.message}`)
      await new Promise(resolve => setTimeout(resolve, attempt * 1000))
    }
  }
}

async function checkLive() {
  const repos = new Map()
  for (let page = 1; ; page++) {
    const items = JSON.parse(await get(`https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`))
    for (const item of items) if (!item.archived) repos.set(item.name, item)
    if (items.length < 100) break
  }

  for (const p of managed) {
    const repo = repos.get(p.repo)
    check(repo?.homepage === p.links.live, p.repo, 'GitHub homepage differs or repository is missing')
    check(repo?.description === p.preview.description, p.repo, 'GitHub description differs')
  }
  for (const name of repos.keys()) {
    check(names.has(name.toLowerCase()), name, 'no portfolio entry')
  }
  const readme = await get(`https://raw.githubusercontent.com/${owner}/${owner}/main/README.md`)
  const directory = await get(site + owner + '/')
  for (const [label, source] of [['Profile README', readme], ['Profile directory', directory]]) {
    for (const p of featured) {
      for (const text of [p.title, p.preview.description, p.links.github, p.links.live, site + '#/projects/' + p.id]) {
        check(source.includes(text), label, `${p.repo} missing “${text}”`)
      }
    }
  }
  const headings = [...readme.matchAll(/^### \[.*?\]\((https:\/\/github\.com\/[^)]+)\)/gm)].map(match => match[1])
  check(headings.join() === featured.map(p => p.links.github).join(), 'Profile README', 'featured list or order differs')
}

if (process.argv.includes('--live')) await checkLive()
if (issues.length) {
  console.error(issues.join('\n'))
  process.exitCode = 1
} else {
  console.log(`Checked ${projects.length} case studies, ${Object.keys(aliases).length} redirects and ${featured.length} featured projects.`)
  if (process.argv.includes('--live')) console.log(`Matched ${managed.length} managed repositories and both profile lists.`)
}
