export const AVAILABLE_TEMPLATES = ['classic', 'sidebar', 'minimal', 'modern', 'compact', 'timeline']

export function resolveTemplate(name) {
  const normalized = (name || '').trim().toLowerCase()
  return AVAILABLE_TEMPLATES.includes(normalized) ? normalized : 'classic'
}

export function createDefaultCv() {
  return {
    template: 'timeline',
    fullName: 'Alex Martin',
    role: 'Ingénieur DevOps Junior',
    email: 'alex.martin@example.ch',
    phone: '+41 79 000 00 00',
    location: 'Lausanne, Suisse',
    summary:
      'Apprenti informaticien CFC orienté automatisation CI/CD, déploiement cloud et développement web.',
    skills: ['Vue.js', 'Tailwind CSS', 'Git / Gitea', 'Azure Static Web Apps', 'CI/CD'],
    languages: [
      { id: 1, name: 'Français', level: 'Maternel' },
      { id: 2, name: 'Anglais', level: 'B2' },
      { id: 3, name: 'Allemand', level: 'B1' }
    ],
    hobbies: ['Randonnée', 'Homelab & auto-hébergement', 'Photographie'],
    experiences: [
      {
        id: 1,
        type: 'Apprentissage',
        company: 'Helvetia Tech SA',
        position: 'Apprenti informaticien',
        startDate: '2024',
        endDate: 'Présent',
        description: 'Maintenance des outils web internes et automatisation des pipelines de build.'
      }
    ],
    education: [
      {
        id: 1,
        school: 'EPSIC / ETML',
        degree: 'CFC Informaticien',
        startDate: '2023',
        endDate: '2027'
      }
    ]
  }
}

export function formatDateRange(startDate, endDate) {
  const start = (startDate || '').trim()
  const end = (endDate || '').trim()
  if (!start && !end) return ''
  if (!end) return start
  if (!start) return end
  return `${start} - ${end}`
}

export function parseSkills(rawSkills) {
  return rawSkills
    .split(',')
    .map((skill) => skill.trim())
    .filter(Boolean)
}
