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
    data-template="sidebar"
    class="grid grid-cols-1 overflow-hidden rounded-xl bg-card shadow-md ring-1 ring-slate-200 md:grid-cols-12"
  >
    <aside class="bg-primary p-6 text-white md:col-span-4">
      <div class="flex flex-col items-center text-center md:items-start md:text-left">
        <img
          :src="profilePicture"
          :alt="`Photo de profil de ${cv.fullName}`"
          class="h-24 w-24 rounded-full border-4 border-accent bg-white object-cover"
        />
        <h1 class="mt-4 font-display text-2xl font-bold tracking-tight">
          {{ cv.fullName || 'Votre nom' }}
        </h1>
        <p class="mt-1 text-sm font-medium text-white/90">
          {{ cv.role || 'Votre titre' }}
        </p>
      </div>

      <section class="mt-6 space-y-1.5 border-t border-white/20 pt-4 text-xs text-white/90">
        <h2 class="font-display text-xs font-bold uppercase tracking-wider text-accent">
          Contact
        </h2>
        <p v-if="cv.email">{{ cv.email }}</p>
        <p v-if="cv.phone">{{ cv.phone }}</p>
        <p v-if="cv.location">{{ cv.location }}</p>
      </section>

      <section v-if="cv.skills.length" class="mt-6 border-t border-white/20 pt-4">
        <h2 class="font-display text-xs font-bold uppercase tracking-wider text-accent">
          Compétences
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="skill in cv.skills"
            :key="skill"
            class="rounded-md bg-primary-dark px-2.5 py-1 text-xs font-medium text-white"
          >
            {{ skill }}
          </li>
        </ul>
      </section>

      <section v-if="cv.languages?.length" class="mt-6 border-t border-white/20 pt-4">
        <h2 class="font-display text-xs font-bold uppercase tracking-wider text-accent">
          Langues
        </h2>
        <ul class="mt-3 space-y-2 text-xs">
          <li
            v-for="lang in cv.languages"
            :key="lang.id"
            class="flex items-center justify-between"
          >
            <span class="text-white/90">{{ lang.name }}</span>
            <span class="rounded bg-primary-dark px-2 py-0.5 font-semibold text-accent">{{ lang.level }}</span>
          </li>
        </ul>
      </section>

      <section v-if="cv.hobbies?.length" class="mt-6 border-t border-white/20 pt-4">
        <h2 class="font-display text-xs font-bold uppercase tracking-wider text-accent">
          Loisirs
        </h2>
        <ul class="mt-3 flex flex-wrap gap-2">
          <li
            v-for="hobby in cv.hobbies"
            :key="hobby"
            class="rounded-md bg-primary-dark px-2.5 py-1 text-xs font-medium text-white"
          >
            {{ hobby }}
          </li>
        </ul>
      </section>
    </aside>

    <div class="space-y-6 p-6 md:col-span-8 sm:p-8">
      <section v-if="cv.summary">
        <h2 class="border-l-4 border-accent pl-3 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Profil
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-muted">
          {{ cv.summary }}
        </p>
      </section>

      <section v-if="cv.experiences.length">
        <h2 class="border-l-4 border-accent pl-3 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Expériences
        </h2>
        <div class="mt-4 space-y-4">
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
        <h2 class="border-l-4 border-accent pl-3 font-display text-sm font-bold uppercase tracking-wider text-primary">
          Formation
        </h2>
        <div class="mt-4 space-y-3">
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
    </div>
  </article>
</template>
