<script setup>
import { useI18n } from 'vue-i18n'
import { ShieldCheck } from 'lucide-vue-next'

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
    <div class="card-glass p-6 sm:p-10">
      <div class="flex items-center gap-3">
        <span
          class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-600 ring-1 ring-blue-500/25 dark:text-blue-400"
        >
          <ShieldCheck class="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h1 class="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {{ t('privacy.title') }}
          </h1>
          <p class="text-xs text-slate-500 dark:text-slate-400">
            {{ t('privacy.updated') }}
          </p>
        </div>
      </div>

      <div class="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <div>
          <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">
            {{ t('privacy.p1Title') }}
          </h2>
          <p class="mt-1.5">{{ t('privacy.p1Body') }}</p>
        </div>

        <div>
          <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">
            {{ t('privacy.p2Title') }}
          </h2>
          <p class="mt-1.5">{{ t('privacy.p2Body') }}</p>
        </div>

        <div>
          <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">
            {{ t('privacy.p4Title') }}
          </h2>
          <p class="mt-1.5">{{ t('privacy.p4Body') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
