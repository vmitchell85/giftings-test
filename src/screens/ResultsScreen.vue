<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAssessment } from '../composables/useAssessment'
import { SHARE_GIFT_COUNT, joinGiftNames, sharePath } from '../data/share'
import { edition } from '../edition'

const { kids, text, gifts } = edition
const { scores, retakeTest, MAX_SCORE } = useAssessment()

const topGifts = computed(() => scores.value.slice(0, SHARE_GIFT_COUNT).map(s => s.giftIndex))
const shareStatus = ref<'idle' | 'copied' | 'failed'>('idle')

// Kids: the top three get a colored card; the rest are listed as "still growing".
const KIDS_TOP_CARD = [
  'bg-linear-to-br from-violet-100 to-pink-100 dark:from-violet-500/20 dark:to-pink-500/15 ring-violet-200 dark:ring-violet-400/30',
  'bg-linear-to-br from-pink-100 to-amber-100 dark:from-pink-500/20 dark:to-amber-500/15 ring-pink-200 dark:ring-pink-400/30',
  'bg-linear-to-br from-amber-100 to-emerald-100 dark:from-amber-500/20 dark:to-emerald-500/15 ring-amber-200 dark:ring-amber-400/30',
]

async function shareResults() {
  const url = location.origin + sharePath(topGifts.value, edition.basePath)
  const shareText = `${text.shareText}: ${joinGiftNames(topGifts.value, gifts)}`
  if (navigator.share) {
    try {
      await navigator.share({ title: text.siteName, text: shareText, url })
      return
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
      // Otherwise fall through to copying the link.
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    shareStatus.value = 'copied'
  } catch {
    shareStatus.value = 'failed'
  }
  setTimeout(() => { shareStatus.value = 'idle' }, 2500)
}
</script>

<template>
  <div class="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col gap-12">
    <div class="flex flex-col gap-4">
      <h1
        class="text-4xl sm:text-5xl tracking-tight text-balance"
        :class="kids
          ? 'font-extrabold bg-linear-to-r from-violet-600 via-pink-500 to-orange-500 dark:from-violet-300 dark:via-pink-300 dark:to-amber-300 bg-clip-text text-transparent pb-1'
          : 'font-semibold text-zinc-900 dark:text-zinc-100'"
      >{{ text.resultsTitle }}</h1>
      <p v-if="kids" class="text-lg text-zinc-600 dark:text-zinc-400 text-pretty">God made you one of a kind! Here are the gifts that seem strongest in you right now. Every gift can keep growing as you use it.</p>
      <blockquote class="border-l-2 pl-4" :class="kids ? 'border-pink-400 dark:border-pink-500' : 'border-sky-400 dark:border-sky-600'">
        <p class="text-zinc-500 dark:text-zinc-400 italic text-pretty">"Each of you should use whatever gift you have received to serve others."</p>
        <footer class="text-xs text-zinc-400 dark:text-zinc-500 mt-1">— 1 Peter 4:10</footer>
      </blockquote>
    </div>

    <!-- Kids -->
    <template v-if="kids">
      <section class="flex flex-col gap-4">
        <h2 class="text-sm font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">⭐ Your top gifts</h2>
        <ol role="list" class="flex flex-col gap-4">
          <li
            v-for="(item, i) in scores.slice(0, SHARE_GIFT_COUNT)"
            :key="item.giftIndex"
            class="flex flex-col gap-3 rounded-3xl p-6 ring-1"
            :class="KIDS_TOP_CARD[i]"
          >
            <div class="flex items-center gap-4">
              <span class="flex items-center justify-center shrink-0 size-14 rounded-2xl bg-white/80 dark:bg-white/10 text-3xl shadow-sm" aria-hidden="true">{{ gifts[item.giftIndex].emoji }}</span>
              <div class="flex flex-col">
                <span class="text-xs font-bold text-zinc-500 dark:text-zinc-400">#{{ item.rank }}</span>
                <h3 class="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white">{{ gifts[item.giftIndex].name }}</h3>
                <span class="text-sm text-zinc-500 dark:text-zinc-400">Also called {{ gifts[item.giftIndex].realName }}</span>
              </div>
            </div>
            <p class="text-zinc-700 dark:text-zinc-200 text-pretty">{{ gifts[item.giftIndex].description }}</p>
            <p class="rounded-2xl bg-white/70 dark:bg-black/20 px-4 py-3 text-sm text-zinc-700 dark:text-zinc-200 text-pretty"><strong class="font-bold">Try this:</strong> {{ gifts[item.giftIndex].tryThis }}</p>
            <p v-if="gifts[item.giftIndex].scripture" class="text-xs text-zinc-500 dark:text-zinc-400">📖 {{ gifts[item.giftIndex].scripture }}</p>
          </li>
        </ol>
      </section>
      <section class="flex flex-col gap-4">
        <h2 class="text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">🌱 Still growing</h2>
        <ol role="list" class="flex flex-col gap-3">
          <li
            v-for="item in scores.slice(SHARE_GIFT_COUNT)"
            :key="item.giftIndex"
            class="flex flex-col gap-2 rounded-2xl bg-white/70 dark:bg-white/5 ring-1 ring-zinc-200/70 dark:ring-white/10 px-5 py-4"
          >
            <div class="flex items-center gap-3">
              <span class="text-2xl shrink-0" aria-hidden="true">{{ gifts[item.giftIndex].emoji }}</span>
              <div class="flex flex-col min-w-0">
                <h3 class="font-bold text-zinc-900 dark:text-zinc-100">{{ gifts[item.giftIndex].name }}</h3>
                <span class="text-xs text-zinc-500 dark:text-zinc-400">{{ gifts[item.giftIndex].realName }}</span>
              </div>
            </div>
            <div class="h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
              <div class="h-full rounded-full bg-emerald-400" :style="{ width: Math.round((item.score / MAX_SCORE) * 100) + '%' }"></div>
            </div>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 text-pretty">{{ gifts[item.giftIndex].description }}</p>
          </li>
        </ol>
      </section>
    </template>

    <!-- Adult -->
    <ol v-else role="list" class="flex flex-col gap-0">
      <li v-for="item in scores" :key="item.giftIndex" class="flex flex-col gap-2 py-8 border-t border-zinc-100 dark:border-white/8 first:border-t-0 first:pt-0">
        <div class="flex items-start justify-between gap-6">
          <div class="flex flex-col gap-1">
            <span class="text-xs tabular-nums font-semibold text-zinc-300 dark:text-zinc-600">{{ String(item.rank).padStart(2, '0') }}</span>
            <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{{ gifts[item.giftIndex].name }}</h2>
          </div>
          <span class="shrink-0 tabular-nums text-2xl font-semibold text-zinc-300 dark:text-zinc-600 pt-5">{{ item.score }}</span>
        </div>
        <div class="h-px bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
          <div class="h-full" :class="item.rank <= 3 ? 'bg-sky-500' : 'bg-zinc-300 dark:bg-zinc-600'" :style="{ width: Math.round((item.score / MAX_SCORE) * 100) + '%' }"></div>
        </div>
        <p class="text-sm text-zinc-500 dark:text-zinc-400 text-pretty pt-1">{{ gifts[item.giftIndex].description }}</p>
        <p v-if="gifts[item.giftIndex].scripture" class="text-xs text-zinc-400 dark:text-zinc-500">{{ gifts[item.giftIndex].scripture }}</p>
      </li>
    </ol>

    <div class="pt-4 pb-4 flex flex-col sm:flex-row gap-3 sm:items-center">
      <button
        v-if="topGifts.length === SHARE_GIFT_COUNT"
        type="button"
        @click="shareResults"
        class="text-white px-6 py-3 focus-visible:outline-2 focus-visible:outline-offset-2"
        :class="kids
          ? 'rounded-full font-bold bg-linear-to-r from-violet-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 shadow-md shadow-pink-500/25 focus-visible:outline-violet-600'
          : 'rounded-lg font-semibold bg-sky-600 hover:bg-sky-700 focus-visible:outline-sky-600'"
      >{{ shareStatus === 'copied' ? 'Link copied ✓' : shareStatus === 'failed' ? 'Couldn’t copy link' : 'Share My Results' }}</button>
      <button
        type="button"
        @click="retakeTest"
        class="px-6 py-3 focus-visible:outline-2 focus-visible:outline-offset-2"
        :class="kids
          ? 'rounded-full font-bold text-violet-700 dark:text-violet-200 border-2 border-violet-200 dark:border-violet-400/30 hover:bg-violet-50 dark:hover:bg-violet-500/10 focus-visible:outline-violet-500'
          : 'rounded-lg font-semibold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/10 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus-visible:outline-sky-500'"
      >{{ text.retake }}</button>
    </div>
    <p class="text-xs text-zinc-400 dark:text-zinc-500 text-pretty pb-8">{{ kids ? 'Adapted for kids from' : 'Taken from' }} <em>Network Participant's Guide</em> by Don Cousins, Bill Hybels, and Bruce Bugbee. Copyright 1994 by Willow Creek Community Church. Used by permission of Zondervan. <a href="https://www.zondervan.com" class="underline underline-offset-2 hover:text-zinc-600 dark:hover:text-zinc-400">www.zondervan.com</a></p>
  </div>
</template>
