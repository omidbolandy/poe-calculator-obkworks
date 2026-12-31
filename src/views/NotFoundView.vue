<script setup>
import { useI18n } from 'vue-i18n'
import { Home, Calculator } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28">
    <div class="card-glass w-full p-8 sm:p-12">
      <p
        class="bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text font-mono text-7xl font-extrabold tracking-tight text-transparent sm:text-8xl"
        dir="ltr"
      >
        404
      </p>

      <h1 class="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
        {{ t('notFound.title') }}
      </h1>

      <p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
        {{ t('notFound.subtitle') }}
      </p>

      <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
        <router-link
          to="/"
          class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
        >
          <Home class="h-4 w-4" aria-hidden="true" />
          <span>{{ t('notFound.backHome') }}</span>
        </router-link>

        <router-link
          to="/poe-calculator"
          class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-blue-400"
        >
          <Calculator class="h-4 w-4" aria-hidden="true" />
          <span>{{ t('notFound.openCalc') }}</span>
        </router-link>
      </div>
    </div>
  </section>
</template>
