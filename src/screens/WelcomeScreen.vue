<script setup lang="ts">
import { useAssessment } from '../composables/useAssessment'
import { joinGiftNames, parseShareSlug } from '../data/share'
import { edition } from '../edition'

const { kids, text } = edition

// Visitors arriving from a shared results link land here as /?shared=<slug>.
const sharedGifts = parseShareSlug(new URLSearchParams(location.search).get('shared') ?? '')

const { hasStoredAnswers, hasSavedResults, beginAssessment, restoreAnswers, viewResults, TOTAL_PAGES } = useAssessment()

const secondaryButton = kids
  ? 'px-6 py-3 rounded-full font-bold text-violet-700 dark:text-violet-200 bg-white/80 dark:bg-white/5 border-2 border-violet-200 dark:border-violet-400/30 hover:bg-violet-50 dark:hover:bg-violet-500/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 w-full sm:w-auto'
  : 'px-6 py-3 rounded-lg font-semibold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 w-full sm:w-auto'
</script>

<template>
  <div class="flex flex-col items-center justify-center min-h-dvh py-16 sm:py-24 px-4">
    <div class="max-w-2xl mx-auto text-center flex flex-col gap-8">
      <div class="flex flex-col gap-3">
        <div v-if="kids" class="inline-flex items-center justify-center size-20 rounded-3xl rotate-6 bg-linear-to-br from-amber-300 via-pink-400 to-violet-500 text-4xl mx-auto shadow-lg shadow-pink-500/20 mb-2" aria-hidden="true">🌟</div>
        <div v-else class="inline-flex items-center justify-center size-16 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 text-2xl mx-auto">✦</div>
        <h1
          class="text-4xl sm:text-5xl tracking-tight text-balance"
          :class="kids
            ? 'font-extrabold bg-linear-to-r from-violet-600 via-pink-500 to-orange-500 dark:from-violet-300 dark:via-pink-300 dark:to-amber-300 bg-clip-text text-transparent pb-1'
            : 'font-semibold text-zinc-900 dark:text-zinc-100'"
        >{{ text.welcomeTitle }}</h1>
        <p class="text-lg text-zinc-600 dark:text-zinc-400 text-pretty">{{ text.welcomeIntro }}</p>
      </div>
      <p
        v-if="sharedGifts"
        class="mx-auto max-w-md px-4 py-3 border text-sm text-pretty"
        :class="kids
          ? 'rounded-2xl bg-amber-50 dark:bg-amber-400/10 border-amber-200 dark:border-amber-400/30 text-amber-900 dark:text-amber-100'
          : 'rounded-lg bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800/60 text-sky-900 dark:text-sky-200'"
      >
        {{ text.sharedIntro }} <strong class="font-semibold">{{ joinGiftNames(sharedGifts, edition.gifts) }}</strong>. {{ text.sharedCall }}
      </p>
      <blockquote
        class="text-left mx-auto max-w-md"
        :class="kids ? 'rounded-2xl bg-white/70 dark:bg-white/5 px-5 py-4 ring-1 ring-violet-100 dark:ring-white/10' : 'border-l-2 border-sky-400 dark:border-sky-600 pl-4'"
      >
        <p class="text-zinc-700 dark:text-zinc-300 italic text-pretty">"Each of you should use whatever gift you have received to serve others."</p>
        <footer class="text-sm text-zinc-500 dark:text-zinc-500 mt-1">— 1 Peter 4:10</footer>
      </blockquote>
      <div class="flex flex-col sm:flex-row gap-3 justify-center items-center">
        <button
          type="button"
          @click="beginAssessment"
          class="text-white px-6 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 w-full sm:w-auto"
          :class="kids
            ? 'rounded-full font-bold text-lg px-8 bg-linear-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 shadow-md shadow-pink-500/25 focus-visible:outline-violet-600'
            : 'rounded-lg font-semibold bg-sky-600 hover:bg-sky-700 focus-visible:outline-sky-600'"
        >{{ text.begin }}</button>
        <button v-if="hasStoredAnswers" type="button" @click="restoreAnswers" :class="secondaryButton">{{ text.restore }}</button>
        <button v-if="hasSavedResults" type="button" @click="viewResults" :class="secondaryButton">{{ text.viewResults }}</button>
      </div>
      <p class="text-sm text-zinc-400 dark:text-zinc-500">{{ edition.gifts.length }} {{ kids ? 'gifts' : 'spiritual gifts' }} · {{ TOTAL_PAGES }} pages · {{ text.duration }}</p>
    </div>
  </div>
</template>
