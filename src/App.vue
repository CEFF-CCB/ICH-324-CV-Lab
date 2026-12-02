<script setup>
import CvPreview from './components/CvPreview.vue'
import { createDefaultCv, resolveTemplate } from './data/defaultCv'

const cv = createDefaultCv()
const activeTemplate = resolveTemplate(import.meta.env.VITE_CV_TEMPLATE || cv.template)

function printCv() {
  window.print()
}
</script>

<template>
  <div class="min-h-screen bg-surface">
    <nav class="no-print sticky top-0 z-10 border-b border-slate-200 bg-card/95 backdrop-blur">
      <div class="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
        <span class="font-display text-base font-bold text-primary sm:text-lg">
          {{ cv.fullName }}
        </span>

        <button
          type="button"
          class="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-dark sm:text-sm"
          @click="printCv"
        >
          Imprimer / PDF
        </button>
      </div>
    </nav>

    <main class="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <CvPreview :cv="cv" :template="activeTemplate" />
    </main>
  </div>
</template>
