import { describe, it, expect } from 'vitest'
import { AVAILABLE_TEMPLATES, createDefaultCv, formatDateRange, parseSkills, resolveTemplate } from '../src/data/defaultCv'

describe('defaultCv', () => {
  it('retourne les informations par défaut du CV', () => {
    const cv = createDefaultCv()
    expect(cv.fullName).toBe('Alex Martin')
    expect(AVAILABLE_TEMPLATES).toContain(cv.template)
    expect(cv.skills.length).toBeGreaterThan(0)
  })

  it('résout le template valide ou revient à classic', () => {
    expect(resolveTemplate('sidebar')).toBe('sidebar')
    expect(resolveTemplate('MINIMAL')).toBe('minimal')
    expect(resolveTemplate('inconnu')).toBe('classic')
  })

  it('formate une plage de dates', () => {
    expect(formatDateRange('2023', '2027')).toBe('2023 - 2027')
    expect(formatDateRange('2024', '')).toBe('2024')
    expect(formatDateRange('', '')).toBe('')
  })

  it('découpe et nettoie la liste des compétences', () => {
    expect(parseSkills('Vue.js, Tailwind CSS, , Docker ')).toEqual([
      'Vue.js',
      'Tailwind CSS',
      'Docker'
    ])
  })
})
