<script setup lang="ts">
import { useAssessment } from '../composables/useAssessment'
import { edition } from '../edition'

const { kids, text, questions, answerEmoji } = edition

const {
  page,
  answers,
  showWarning,
  unansweredOnPage,
  answeredCount,
  progressPercent,
  currentPageQuestions,
  ANSWER_LABELS,
  TOTAL_PAGES,
  TOTAL_QUESTIONS,
  setAnswer,
  prevPage,
  nextPage,
} = useAssessment()

// Kids answer cards: one color per answer, from cool to warm.
const KIDS_SELECTED = [
  'ring-2 ring-sky-400 bg-sky-50 dark:bg-sky-400/15 border-sky-300 dark:border-sky-400/50 text-sky-900 dark:text-sky-100',
  'ring-2 ring-emerald-400 bg-emerald-50 dark:bg-emerald-400/15 border-emerald-300 dark:border-emerald-400/50 text-emerald-900 dark:text-emerald-100',
  'ring-2 ring-amber-400 bg-amber-50 dark:bg-amber-400/15 border-amber-300 dark:border-amber-400/50 text-amber-900 dark:text-amber-100',
  'ring-2 ring-pink-400 bg-pink-50 dark:bg-pink-400/15 border-pink-300 dark:border-pink-400/50 text-pink-900 dark:text-pink-100',
]

function cardClass(index: number, val: number) {
  const selected = answers.value[index] === val
  const missing = unansweredOnPage.value.includes(index)
  if (kids) {
    if (selected) return 'rounded-2xl border-2 ' + KIDS_SELECTED[val]
    return 'rounded-2xl border-2 bg-white/80 dark:bg-white/5 text-zinc-700 dark:text-zinc-300 ' +
      (missing ? 'border-red-300 dark:border-red-500/50' : 'border-violet-100 dark:border-white/10 hover:border-violet-300 dark:hover:border-violet-400/40')
  }
  if (selected) return 'rounded-lg border ring-2 ring-sky-500 bg-sky-50 dark:bg-sky-950 border-sky-300 dark:border-sky-700 text-sky-900 dark:text-sky-200'
  return missing
    ? 'rounded-lg border border-red-200 dark:border-red-800/50 bg-red-50/30 dark:bg-red-950/20 text-zinc-700 dark:text-zinc-300 ring-1 ring-black/5 dark:ring-white/5'
    : 'rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-300 ring-1 ring-black/5 dark:ring-white/5 hover:border-zinc-300 dark:hover:border-white/20'
}
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
    <!-- Progress header -->
    <div class="flex flex-col gap-3 pt-4">
      <div class="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400" :class="kids && 'font-semibold'">
        <span>Page {{ page + 1 }} of {{ TOTAL_PAGES }}</span>
        <span class="tabular-nums">{{ answeredCount }}/{{ TOTAL_QUESTIONS }} answered</span>
      </div>
      <div class="bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden" :class="kids ? 'h-4' : 'h-2'" role="progressbar" :aria-valuenow="progressPercent" aria-valuemin="0" aria-valuemax="100">
        <div
          class="h-full rounded-full transition-all duration-300"
          :class="kids ? 'bg-linear-to-r from-violet-500 via-pink-500 to-amber-400' : 'bg-sky-500'"
          :style="{ width: progressPercent + '%' }"
        ></div>
      </div>
      <p class="text-xs text-zinc-400 dark:text-zinc-500 text-right tabular-nums">{{ progressPercent }}% complete</p>
    </div>

    <!-- Unanswered warning -->
    <div v-if="showWarning" class="flex items-start gap-3 px-4 py-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-red-700 dark:text-red-400 text-sm" :class="kids ? 'rounded-2xl' : 'rounded-lg'">
      <span class="shrink-0 mt-0.5">⚠</span>
      <span>{{ text.missing(unansweredOnPage.length) }}</span>
    </div>

    <!-- Questions -->
    <ol role="list" class="flex flex-col gap-8">
      <li
        v-for="q in currentPageQuestions"
        :key="q.globalIndex"
        :id="'q-' + q.globalIndex"
        class="flex flex-col gap-3"
      >
        <div class="flex gap-3 items-start">
          <span class="shrink-0 tabular-nums text-sm font-semibold w-7 pt-0.5 text-right" :class="kids ? 'text-violet-400 dark:text-violet-300' : 'text-zinc-400 dark:text-zinc-500'">{{ q.globalIndex + 1 }}.</span>
          <p
            class="text-pretty"
            :class="[
              kids ? 'text-lg font-medium' : 'text-base',
              unansweredOnPage.includes(q.globalIndex) ? 'text-red-700 dark:text-red-400 font-semibold' : 'text-zinc-900 dark:text-zinc-100',
            ]"
          >{{ questions[q.globalIndex] }}</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pl-10">
          <label
            v-for="(label, val) in ANSWER_LABELS"
            :key="val"
            class="radio-card cursor-pointer"
          >
            <input
              type="radio"
              :name="'q' + q.globalIndex"
              :value="val"
              :checked="answers[q.globalIndex] === val"
              @change="setAnswer(q.globalIndex, val)"
            />
            <span
              class="radio-label flex flex-col items-center justify-center text-center px-2 py-3 text-sm select-none h-full"
              :class="cardClass(q.globalIndex, val)"
            >
              <span v-if="answerEmoji" class="text-2xl mb-1" aria-hidden="true">{{ answerEmoji[val] }}</span>
              <span v-else class="font-semibold text-xs tabular-nums mb-1"
                :class="answers[q.globalIndex] === val ? 'text-sky-600 dark:text-sky-400' : 'text-zinc-400 dark:text-zinc-500'"
              >{{ val }}</span>
              <span :class="kids && 'font-semibold'">{{ label }}</span>
            </span>
          </label>
        </div>
      </li>
    </ol>

    <!-- Navigation -->
    <div class="flex items-center justify-between pt-4 pb-8 border-t border-zinc-100 dark:border-white/8">
      <button
        type="button"
        @click="prevPage"
        :disabled="page === 0"
        class="px-4 py-2 font-semibold border focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-30 disabled:cursor-not-allowed"
        :class="kids
          ? 'rounded-full text-violet-700 dark:text-violet-200 border-2 border-violet-200 dark:border-violet-400/30 hover:bg-violet-50 dark:hover:bg-violet-500/10 focus-visible:outline-violet-500'
          : 'rounded-lg text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-sky-500'"
      >← {{ kids ? 'Back' : 'Previous' }}</button>
      <button
        type="button"
        @click="nextPage"
        class="text-white px-6 py-2 focus-visible:outline-2 focus-visible:outline-offset-2"
        :class="kids
          ? 'rounded-full font-bold bg-linear-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 shadow-md shadow-pink-500/25 focus-visible:outline-violet-600'
          : 'rounded-lg font-semibold bg-sky-600 hover:bg-sky-700 focus-visible:outline-sky-600'"
      >{{ page === TOTAL_PAGES - 1 ? text.submit : 'Next →' }}</button>
    </div>
  </div>
</template>
