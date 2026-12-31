<script setup>
import { useI18n } from 'vue-i18n'
import {
  Zap,
  Server,
  Cable,
  FileDown,
  ArrowRight,
  Activity,
  LayoutGrid,
  Sparkles
} from 'lucide-vue-next'
import EcosystemSection from '@/components/EcosystemSection.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <section class="relative overflow-hidden">
      <div
        class="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-72 max-w-4xl rounded-full bg-gradient-to-tr from-blue-500/15 via-sky-400/10 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div class="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 sm:pt-20">
        <div class="mx-auto max-w-3xl text-center">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-700 dark:text-blue-300"
          >
            <Zap class="h-3.5 w-3.5" aria-hidden="true" />
            {{ t('home.badge') }}
          </span>

          <h1
            class="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-tight"
          >
            {{ t('home.title') }}
          </h1>

          <p class="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {{ t('home.subtitle') }}
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <router-link
              to="/poe-calculator"
              class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              <span>{{ t('home.ctaPrimary') }}</span>
              <ArrowRight class="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </router-link>

            <router-link
              to="/privacy"
              class="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-white dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-slate-600"
            >
              {{ t('home.ctaSecondary') }}
            </router-link>
          </div>
        </div>

        <div class="mt-16">
          <h2 class="mb-6 text-center text-lg font-bold text-slate-900 dark:text-slate-100 sm:text-xl">
            {{ t('home.featuresTitle') }}
          </h2>
          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400"
              >
                <Server class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.switchesTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.switchesDesc') }}
              </p>
            </article>

            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/25 dark:text-sky-400"
              >
                <Activity class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.typicalTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.typicalDesc') }}
              </p>
            </article>

            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 ring-1 ring-amber-500/25 dark:text-amber-400"
              >
                <Cable class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.deratingTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.deratingDesc') }}
              </p>
            </article>

            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 ring-1 ring-indigo-500/25 dark:text-indigo-400"
              >
                <LayoutGrid class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.panelTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.panelDesc') }}
              </p>
            </article>

            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400"
              >
                <Sparkles class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.upgradeTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.upgradeDesc') }}
              </p>
            </article>

            <article class="card-glass p-6">
              <span
                class="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 ring-1 ring-sky-500/25 dark:text-sky-400"
              >
                <FileDown class="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 class="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
                {{ t('home.features.exportTitle') }}
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {{ t('home.features.exportDesc') }}
              </p>
            </article>
          </div>
        </div>

      </div>
    </section>

    <EcosystemSection />
  </div>
</template>
