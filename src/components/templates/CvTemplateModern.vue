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
  <article data-template="modern" class="overflow-hidden rounded-2xl bg-card shadow-lg ring-1 ring-slate-200">
    <header class="bg-gradient-to-r from-primary to-primary-dark px-6 py-8 text-white sm:px-10">
      <div class="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <img
          :src="profilePicture"
          :alt="`Photo de profil de ${cv.fullName}`"
          class="h-24 w-24 shrink-0 rounded-2xl border-2 border-accent bg-white object-cover shadow-md"
        />
        <div class="min-w-0">
          <h1 class="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            {{ cv.fullName || 'Votre nom' }}
          </h1>
          <p class="mt-1 inline-block rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-white sm:text-sm">
            {{ cv.role || 'Votre titre' }}
          </p>
          <div class="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/85 sm:justify-start">
            <span v-if="cv.email">{{ cv.email }}</span>
            <span v-if="cv.phone">{{ cv.phone }}</span>
            <span v-if="cv.location">{{ cv.location }}</span>
          </div>
        </div>
      </div>
    </header>

    <div class="space-y-6 p-6 sm:p-10">
      <section v-if="cv.summary" class="rounded-xl bg-surface p-4">
        <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
          Profil
        </h2>
        <p class="mt-1.5 text-sm leading-relaxed text-muted">
          {{ cv.summary }}
        </p>
      </section>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div class="space-y-6 md:col-span-7">
          <section v-if="cv.experiences.length">
            <h2 class="font-display text-sm font-bold uppercase tracking-wider text-primary">
              Expériences
            </h2>
            <div class="mt-3 space-y-4">
              <div
                v-for="exp in cv.experiences"
                :key="exp.id"
                class="rounded-xl border border-slate-200 p-4"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-semibold text-ink">{{ exp.position }}</h3>
                    <span v-if="exp.type" class="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {{ exp.type }}
                    </span>
                  </div>
                  <span class="text-xs font-medium text-muted">
                    {{ formatDateRange(exp.startDate, exp.endDate) }}
                  </span>
                </div>
                <p class="mt-0.5 text-xs font-medium text-primary">{{ exp.company }}</p>
                <p v-if="exp.description" class="mt-2 text-sm text-muted">
                  {{ exp.description }}
                </p>
              </div>
            </div>
          </section>

          <section v-if="cv.education.length">
            <h2 class="font-display text-sm font-bold uppercase tracking-wider text-primary">
              Formation
            </h2>
            <div class="mt-3 space-y-3">
              <div
                v-for="edu in cv.education"
                :key="edu.id"
                class="rounded-xl border border-slate-200 p-4"
              >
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

        <div class="space-y-6 md:col-span-5">
          <section v-if="cv.skills.length" class="rounded-xl bg-surface p-4">
            <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
              Compétences
            </h2>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="skill in cv.skills"
                :key="skill"
                class="rounded-lg bg-card px-2.5 py-1 text-xs font-medium text-ink shadow-xs"
              >
                {{ skill }}
              </li>
            </ul>
          </section>

          <section v-if="cv.languages?.length" class="rounded-xl bg-surface p-4">
            <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
              Langues
            </h2>
            <ul class="mt-3 space-y-2 text-xs">
              <li
                v-for="lang in cv.languages"
                :key="lang.id"
                class="flex items-center justify-between rounded-lg bg-card px-3 py-1.5"
              >
                <span class="font-medium text-ink">{{ lang.name }}</span>
                <span class="rounded bg-primary px-2 py-0.5 font-semibold text-white">{{ lang.level }}</span>
              </li>
            </ul>
          </section>

          <section v-if="cv.hobbies?.length" class="rounded-xl bg-surface p-4">
            <h2 class="font-display text-xs font-bold uppercase tracking-wider text-primary">
              Loisirs
            </h2>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="hobby in cv.hobbies"
                :key="hobby"
                class="rounded-lg bg-card px-2.5 py-1 text-xs font-medium text-ink shadow-xs"
              >
                {{ hobby }}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  </article>
</template>
