<script setup>
import profilePicture from '../../assets/profile.png'
import { formatDateRange } from '../../data/defaultCv'

defineProps({
  cv: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <article data-template="classic" class="overflow-hidden rounded-xl bg-card shadow-md ring-1 ring-slate-200">
    <header class="bg-primary px-5 py-6 text-white sm:px-8">
      <div class="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
        <img
          :src="profilePicture"
          :alt="`Photo de profil de ${cv.fullName}`"
          class="h-24 w-24 shrink-0 rounded-full border-4 border-white/30 bg-white object-cover"
        />
        <div class="min-w-0">
          <h1 class="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {{ cv.fullName || 'Votre nom' }}
          </h1>
          <p class="mt-1 text-sm font-medium text-white/90 sm:text-base">
            {{ cv.role || 'Votre titre' }}
          </p>
          <div class="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/80 sm:justify-start">
            <span v-if="cv.email">{{ cv.email }}</span>
            <span v-if="cv.phone">{{ cv.phone }}</span>
            <span v-if="cv.location">{{ cv.location }}</span>
          </div>
        </div>
      </div>
    </header>

    <div class="space-y-6 p-5 sm:p-8">
      <section v-if="cv.summary">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Profil
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          {{ cv.summary }}
        </p>
      </section>

      <section v-if="cv.skills.length">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Compétences
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="skill in cv.skills"
            :key="skill"
            class="rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink"
          >
            {{ skill }}
          </li>
        </ul>
      </section>

      <section v-if="cv.experiences.length">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Expériences
        </h2>
        <div class="mt-3 space-y-4">
          <div v-for="exp in cv.experiences" :key="exp.id">
            <div class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-semibold text-ink">{{ exp.position }}</h3>
                <span v-if="exp.type" class="rounded bg-surface px-2 py-0.5 text-xs font-medium text-primary">
                  {{ exp.type }}
                </span>
              </div>
              <span class="text-xs font-medium text-muted">
                {{ formatDateRange(exp.startDate, exp.endDate) }}
              </span>
            </div>
            <p class="text-xs font-medium text-primary">{{ exp.company }}</p>
            <p v-if="exp.description" class="mt-1 text-sm text-muted">
              {{ exp.description }}
            </p>
          </div>
        </div>
      </section>

      <section v-if="cv.education.length">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Formation
        </h2>
        <div class="mt-3 space-y-3">
          <div v-for="edu in cv.education" :key="edu.id">
            <div class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <h3 class="font-semibold text-ink">{{ edu.degree }}</h3>
              <span class="text-xs font-medium text-muted">
                {{ formatDateRange(edu.startDate, edu.endDate) }}
              </span>
            </div>
            <p class="text-xs font-medium text-primary">{{ edu.school }}</p>
          </div>
        </div>
      </section>

      <section v-if="cv.languages?.length">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Langues
        </h2>
        <ul class="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <li
            v-for="lang in cv.languages"
            :key="lang.id"
            class="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs"
          >
            <span class="font-medium text-ink">{{ lang.name }}</span>
            <span class="rounded bg-primary px-2 py-0.5 font-semibold text-white">{{ lang.level }}</span>
          </li>
        </ul>
      </section>

      <section v-if="cv.hobbies?.length">
        <h2 class="border-b-2 border-accent pb-1 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Loisirs
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="hobby in cv.hobbies"
            :key="hobby"
            class="rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink"
          >
            {{ hobby }}
          </li>
        </ul>
      </section>
    </div>
  </article>
</template>
