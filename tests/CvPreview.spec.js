import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CvPreview from '../src/components/CvPreview.vue'
import { AVAILABLE_TEMPLATES, createDefaultCv } from '../src/data/defaultCv'

describe('CvPreview', () => {
  it('affiche le nom complet et le poste', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })

    expect(wrapper.text()).toContain(cv.fullName)
    expect(wrapper.text()).toContain(cv.role)
  })

  it('affiche les compétences du CV', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })

    for (const skill of cv.skills) {
      expect(wrapper.text()).toContain(skill)
    }
  })

  it('affiche la photo de profil locale', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })
    const img = wrapper.find('img')

    expect(img.exists()).toBe(true)
    expect(img.attributes('alt')).toContain(cv.fullName)
  })

  it('affiche les langues et leurs niveaux', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })

    for (const lang of cv.languages) {
      expect(wrapper.text()).toContain(lang.name)
      expect(wrapper.text()).toContain(lang.level)
    }
  })

  it('affiche les loisirs du CV', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })

    for (const hobby of cv.hobbies) {
      expect(wrapper.text()).toContain(hobby)
    }
  })

  it('affiche le type des expériences', () => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv } })

    for (const exp of cv.experiences) {
      expect(wrapper.text()).toContain(exp.type)
    }
  })

  it.each(AVAILABLE_TEMPLATES)('affiche le template %s', (template) => {
    const cv = createDefaultCv()
    const wrapper = mount(CvPreview, { props: { cv, template } })

    expect(wrapper.find(`[data-template="${template}"]`).exists()).toBe(true)
    expect(wrapper.text()).toContain(cv.fullName)
  })
})
