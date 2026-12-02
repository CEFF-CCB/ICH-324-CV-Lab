<script setup>
import { computed } from 'vue'
import CvTemplateClassic from './templates/CvTemplateClassic.vue'
import CvTemplateSidebar from './templates/CvTemplateSidebar.vue'
import CvTemplateMinimal from './templates/CvTemplateMinimal.vue'
import CvTemplateModern from './templates/CvTemplateModern.vue'
import CvTemplateCompact from './templates/CvTemplateCompact.vue'
import CvTemplateTimeline from './templates/CvTemplateTimeline.vue'
import { resolveTemplate } from '../data/defaultCv'

const props = defineProps({
  cv: {
    type: Object,
    required: true
  },
  template: {
    type: String,
    default: ''
  }
})

const templates = {
  classic: CvTemplateClassic,
  sidebar: CvTemplateSidebar,
  minimal: CvTemplateMinimal,
  modern: CvTemplateModern,
  compact: CvTemplateCompact,
  timeline: CvTemplateTimeline
}

const activeComponent = computed(() => {
  const key = resolveTemplate(props.template || props.cv.template)
  return templates[key]
})
</script>

<template>
  <component :is="activeComponent" :cv="cv" />
</template>
