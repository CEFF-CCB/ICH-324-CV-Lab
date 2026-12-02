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
  <article
    data-template="minimal"
    class="overflow-hidden rounded-xl border-t-4 border-primary bg-card p-6 shadow-md ring-1 ring-slate-200 sm:p-10"
  >
    <header class="flex flex-col items-center gap-4 border-b border-slate-200 pb-6 text-center sm:flex-row sm:text-left">
      <img
        :src="profilePicture"
        :alt="`Photo de profil de ${cv.fullName}`"
        class="h-20 w-20 shrink-0 rounded-full ring-2 ring-accent object-cover"
      />
      <div class="min-w-0">
        <h1 class="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {{ cv.fullName || 'Votre nom' }}
        </h1>
        <p class="mt-1 text-sm font-semibold text-primary sm:text-base">
          {{ cv.role || 'Votre titre' }}
        </p>
        <div class="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted sm:justify-start">
          <span v-if="cv.email">{{ cv.email }}</span>
          <span v-if="cv.phone">{{ cv.phone }}</span>
          <span v-if="cv.location">{{ cv.location }}</span>
        </div>
      </div>
    </header>

    <div class="mt-6 space-y-6">
      <section v-if="cv.summary">
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Profil
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          {{ cv.summary }}
        </p>
      </section>

      <section v-if="cv.experiences.length">
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Expériences
        </h2>
        <div class="mt-3 space-y-4">
          <div v-for="exp in cv.experiences" :key="exp.id" class="border-l-2 border-accent pl-4">
            <div class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-semibold text-ink">{{ exp.position }}</h3>
                <span v-if="exp.type" class="rounded border border-primary/30 bg-surface px-2 py-0.5 text-xs font-medium text-primary">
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
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Formation
        </h2>
        <div class="mt-3 space-y-3">
          <div v-for="edu in cv.education" :key="edu.id" class="border-l-2 border-accent pl-4">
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

      <section v-if="cv.skills.length">
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Compétences
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="skill in cv.skills"
            :key="skill"
            class="rounded border border-primary/30 bg-surface px-2.5 py-1 text-xs font-medium text-ink"
          >
            {{ skill }}
          </li>
        </ul>
      </section>

      <section v-if="cv.languages?.length">
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Langues
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="lang in cv.languages"
            :key="lang.id"
            class="flex items-center gap-2 rounded border border-primary/30 bg-surface px-2.5 py-1 text-xs"
          >
            <span class="font-medium text-ink">{{ lang.name }}</span>
            <span class="font-semibold text-primary">{{ lang.level }}</span>
          </li>
        </ul>
      </section>

      <section v-if="cv.hobbies?.length">
        <h2 class="font-display text-xs font-bold uppercase tracking-widest text-primary">
          Loisirs
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="hobby in cv.hobbies"
            :key="hobby"
            class="rounded border border-primary/30 bg-surface px-2.5 py-1 text-xs font-medium text-ink"
          >
            {{ hobby }}
          </li>
        </ul>
      </section>
    </div>
  </article>
</template>
