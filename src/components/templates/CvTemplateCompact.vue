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
  <article data-template="compact" class="overflow-hidden rounded-lg bg-card p-5 shadow-md ring-1 ring-slate-200 sm:p-7">
    <header class="flex flex-col items-center justify-between gap-4 border-b-2 border-primary pb-4 text-center sm:flex-row sm:text-left">
      <div class="flex flex-col items-center gap-3 sm:flex-row">
        <img
          :src="profilePicture"
          :alt="`Photo de profil de ${cv.fullName}`"
          class="h-16 w-16 shrink-0 rounded-lg border border-primary/30 object-cover"
        />
        <div>
          <h1 class="font-display text-xl font-bold text-ink sm:text-2xl">
            {{ cv.fullName || 'Votre nom' }}
          </h1>
          <p class="text-sm font-semibold text-primary">
            {{ cv.role || 'Votre titre' }}
          </p>
        </div>
      </div>

      <div class="space-y-0.5 text-xs text-muted sm:text-right">
        <p v-if="cv.email">{{ cv.email }}</p>
        <p v-if="cv.phone">{{ cv.phone }}</p>
        <p v-if="cv.location">{{ cv.location }}</p>
      </div>
    </header>

    <p v-if="cv.summary" class="mt-4 text-xs leading-relaxed text-muted sm:text-sm">
      {{ cv.summary }}
    </p>

    <div class="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
      <div class="space-y-4 md:col-span-8">
        <section v-if="cv.experiences.length">
          <h2 class="bg-surface px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
            Expériences
          </h2>
          <div class="mt-2.5 space-y-3">
            <div v-for="exp in cv.experiences" :key="exp.id">
              <div class="flex flex-wrap items-baseline justify-between gap-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  <h3 class="text-sm font-semibold text-ink">{{ exp.position }}</h3>
                  <span v-if="exp.type" class="rounded bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary">
                    {{ exp.type }}
                  </span>
                </div>
                <span class="text-xs text-muted">
                  {{ formatDateRange(exp.startDate, exp.endDate) }}
                </span>
              </div>
              <p class="text-xs font-medium text-primary">{{ exp.company }}</p>
              <p v-if="exp.description" class="mt-0.5 text-xs text-muted">
                {{ exp.description }}
              </p>
            </div>
          </div>
        </section>

        <section v-if="cv.education.length">
          <h2 class="bg-surface px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
            Formation
          </h2>
          <div class="mt-2.5 space-y-2">
            <div v-for="edu in cv.education" :key="edu.id" class="flex flex-col justify-between sm:flex-row sm:items-baseline">
              <div>
                <h3 class="text-sm font-semibold text-ink">{{ edu.degree }}</h3>
                <p class="text-xs font-medium text-primary">{{ edu.school }}</p>
              </div>
              <span class="text-xs text-muted">
                {{ formatDateRange(edu.startDate, edu.endDate) }}
              </span>
            </div>
          </div>
        </section>
      </div>

      <aside class="space-y-4 md:col-span-4">
        <section v-if="cv.skills.length">
          <h2 class="bg-surface px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
            Compétences
          </h2>
          <ul class="mt-2 flex flex-wrap gap-1.5">
            <li
              v-for="skill in cv.skills"
              :key="skill"
              class="rounded border border-slate-200 px-2 py-0.5 text-xs text-ink"
            >
              {{ skill }}
            </li>
          </ul>
        </section>

        <section v-if="cv.languages?.length">
          <h2 class="bg-surface px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
            Langues
          </h2>
          <ul class="mt-2 space-y-1 text-xs">
            <li v-for="lang in cv.languages" :key="lang.id" class="flex justify-between">
              <span class="text-ink">{{ lang.name }}</span>
              <span class="font-semibold text-primary">{{ lang.level }}</span>
            </li>
          </ul>
        </section>

        <section v-if="cv.hobbies?.length">
          <h2 class="bg-surface px-2.5 py-1 font-display text-xs font-bold uppercase tracking-wider text-primary">
            Loisirs
          </h2>
          <ul class="mt-2 space-y-1 text-xs text-muted">
            <li v-for="hobby in cv.hobbies" :key="hobby">{{ hobby }}</li>
          </ul>
        </section>
      </aside>
    </div>
  </article>
</template>
