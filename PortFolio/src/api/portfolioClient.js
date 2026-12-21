import defaults from '../data/portfolio.json'

// Increment when publishing content changes so returning visitors receive them.
export const CONTENT_VERSION = '2026-12-21.3'
export const STORAGE_KEY = 'sai-portfolio:content'
const sections = ['projects', 'socials', 'achievements', 'techStack', 'skills', 'timeline']
const requiredFields = {
  projects: ['name', 'description', 'image', 'imageSrc', 'link', 'content', 'links'],
  socials: ['id', 'label', 'href'],
  achievements: ['title', 'description', 'content', 'links'],
  techStack: ['name', 'type'],
  skills: ['title', 'skills'],
  timeline: ['title', 'description', 'year'],
}

function isValidField(field, value) {
  if (field === 'content') return Array.isArray(value) && value.every(item => item &&
    ['heading', 'para', 'image'].includes(item.type) &&
    (item.type === 'image' ? typeof item.src === 'string' : typeof item.text === 'string'))
  if (field === 'skills') return Array.isArray(value) && value.every(skill => typeof skill === 'string')
  if (field === 'links') return value && typeof value === 'object' && !Array.isArray(value) &&
    Object.values(value).every(link => link === null || typeof link === 'string')
  return typeof value === 'string'
}

function isValid(data) {
  return data && sections.every(section => Array.isArray(data[section]) &&
    data[section].length > 0 && data[section].every(item => item &&
      requiredFields[section].every(field => isValidField(field, item[field]))))
}

export function initializePortfolio() {
  try {
    const cached = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
    if (cached?.version === CONTENT_VERSION && isValid(cached.data)) return cached.data
  } catch { /* Unavailable or malformed storage must not block the portfolio. */ }
  const data = structuredClone(defaults)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: CONTENT_VERSION, data }))
  } catch { /* Private browsing and full storage can still use bundled content. */ }
  return data
}

const portfolioClient = {
  async get(path) {
    const data = initializePortfolio()
    const routes = {
      '/api/v1/projects': data.projects,
      '/api/v1/projects/featured': data.projects.filter(project => project.isFeatured),
      '/api/v1/socials': data.socials,
      '/api/v1/achievements': data.achievements,
      '/api/v1/tech-stack': data.techStack,
      '/api/v1/skills': data.skills,
      '/api/v1/timeline': data.timeline,
    }
    if (!Object.hasOwn(routes, path)) throw new Error(`Unknown portfolio content path: ${path}`)
    return structuredClone(routes[path])
  },
}

export default portfolioClient
