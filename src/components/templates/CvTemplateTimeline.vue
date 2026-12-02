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
  <article data-template="timeline" class="overflow-hidden rounded-xl bg-card p-6 shadow-md ring-1 ring-slate-200 sm:p-10">
    <header class="flex flex-col items-center text-center">
      <img
        :src="profilePicture"
        :alt="`Photo de profil de ${cv.fullName}`"
        class="h-24 w-24 rounded-full border-4 border-primary/20 object-cover"
      />
      <h1 class="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
        {{ cv.fullName || 'Votre nom' }}
      </h1>
      <p class="mt-1 text-sm font-semibold text-primary sm:text-base">
        {{ cv.role || 'Votre titre' }}
      </p>
      <div class="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted">
        <span v-if="cv.email">{{ cv.email }}</span>
        <span v-if="cv.phone">{{ cv.phone }}</span>
        <span v-if="cv.location">{{ cv.location }}</span>
      </div>
      <p v-if="cv.summary" class="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        {{ cv.summary }}
      </p>
    </header>

    <div class="mt-8 space-y-8">
      <section v-if="cv.experiences.length">
        <h2 class="font-display text-sm font-bold uppercase tracking-wider text-primary">
          Expériences
        </h2>
        <div class="mt-4 space-y-6 border-l-2 border-accent pl-5">
          <div v-for="exp in cv.experiences" :key="exp.id" class="relative">
            <span class="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-card bg-primary" />
            <div class="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="font-semibold text-ink">{{ exp.position }}</h3>
                <span v-if="exp.type" class="rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-primary">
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
        <h2 class="font-display text-sm font-bold uppercase tracking-wider text-primary">
          Formation
        </h2>
        <div class="mt-4 space-y-5 border-l-2 border-accent pl-5">
          <div v-for="edu in cv.education" :key="edu.id" class="relative">
            <span class="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-card bg-accent" />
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

      <div class="grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
        <section v-if="cv.skills.length">
          <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
            Compétences
          </h2>
          <ul class="mt-3 flex flex-wrap gap-1.5">
            <li
              v-for="skill in cv.skills"
              :key="skill"
              class="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink"
            >
              {{ skill }}
            </li>
          </ul>
        </section>

        <section v-if="cv.languages?.length">
          <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
            Langues
          </h2>
          <ul class="mt-3 space-y-1.5 text-xs">
            <li v-for="lang in cv.languages" :key="lang.id" class="flex items-center justify-between">
              <span class="font-medium text-ink">{{ lang.name }}</span>
              <span class="rounded bg-primary px-2 py-0.5 font-semibold text-white">{{ lang.level }}</span>
            </li>
          </ul>
        </section>

        <section v-if="cv.hobbies?.length">
          <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
            Loisirs
          </h2>
          <ul class="mt-3 flex flex-wrap gap-1.5">
            <li
              v-for="hobby in cv.hobbies"
              :key="hobby"
              class="rounded-full bg-surface px-2.5 py-1 text-xs font-medium text-ink"
            >
              {{ hobby }}
            </li>
          </ul>
        </section>
      </div>
    </div>
  </article>
</template>
