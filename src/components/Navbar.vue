<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { Moon, Sun } from 'lucide-vue-next'
import { applyDocumentLocale } from '@/i18n'

const { t, locale } = useI18n()
const route = useRoute()

const THEME_KEY = 'poe_calc_theme'
const isDark = ref(true)

function applyTheme(dark) {
  isDark.value = dark
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light')
  } catch {
    // ignore storage errors
  }
}

function toggleTheme() {
  applyTheme(!isDark.value)
}

function toggleLocale() {
  const next = locale.value === 'en' ? 'fa' : 'en'
  locale.value = next
  applyDocumentLocale(next)
}

onMounted(() => {
  try {
    const saved = localStorage.getItem(THEME_KEY)
    if (saved === 'light') {
      applyTheme(false)
    } else {
      applyTheme(true)
    }
  } catch {
    applyTheme(true)
  }
})
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-[#050a18]/90"
  >
    <div class="mx-auto max-w-6xl px-4 py-3 sm:px-6">
      <div class="flex items-center justify-between gap-4">
        <!-- Brand: inner order locked LTR [logo] | PoE while outer position flips with RTL/LTR -->
        <router-link
          to="/"
          dir="ltr"
          class="flex shrink-0 items-center gap-3 text-slate-900 transition hover:opacity-90 dark:text-white"
        >
          <img
            src="/obk-logo.png"
            alt="obk logo"
            class="h-9 w-9 rounded-xl object-contain"
          />
          <span class="h-5 w-px bg-slate-300 dark:bg-slate-600" aria-hidden="true" />
          <span class="text-lg font-extrabold tracking-tight">
            {{ t('nav.brand') }}
          </span>
        </router-link>

        <!-- Desktop / Tablet inline navigation -->
        <nav
          aria-label="Main navigation"
          class="hidden items-center gap-1 md:flex lg:gap-2"
        >
          <router-link
            to="/"
            :class="[
              'rounded-lg px-3 py-1.5 text-sm font-medium transition',
              route.path === '/'
                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            ]"
          >
            {{ t('nav.home') }}
          </router-link>
          <router-link
            to="/poe-calculator"
            :class="[
              'rounded-lg px-3 py-1.5 text-sm font-medium transition',
              route.path === '/poe-calculator'
                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            ]"
          >
            {{ t('nav.calculator') }}
          </router-link>
          <router-link
            to="/privacy"
            :class="[
              'rounded-lg px-3 py-1.5 text-sm font-medium transition',
              route.path === '/privacy'
                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            ]"
          >
            {{ t('nav.privacy') }}
          </router-link>
          <router-link
            to="/contact"
            :class="[
              'rounded-lg px-3 py-1.5 text-sm font-medium transition',
              route.path === '/contact'
                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
            ]"
          >
            {{ t('nav.contact') }}
          </router-link>
        </nav>

        <!-- Controls -->
        <div class="flex shrink-0 items-center gap-2">
          <button
            type="button"
            :aria-label="t('nav.langSwitch')"
            class="inline-flex h-10 min-w-[3.25rem] items-center justify-center rounded-xl border border-slate-300 bg-slate-100/70 px-3 text-xs font-bold tracking-wide text-slate-800 transition hover:border-slate-400 hover:bg-slate-200/70 dark:border-slate-700/90 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
            @click="toggleLocale"
          >
            {{ locale === 'en' ? 'FA' : 'EN' }}
          </button>

          <button
            type="button"
            :aria-label="isDark ? t('nav.themeLight') : t('nav.themeDark')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-100/70 text-slate-800 transition hover:border-slate-400 hover:bg-slate-200/70 dark:border-slate-700/90 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800"
            @click="toggleTheme"
          >
            <Sun v-if="isDark" class="h-4 w-4" aria-hidden="true" />
            <Moon v-else class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Mobile-only centered second row navigation -->
      <nav
        aria-label="Mobile navigation"
        class="mt-3 flex flex-wrap items-center justify-center gap-5 border-t border-slate-200/60 pt-2.5 text-sm font-medium dark:border-slate-800/70 md:hidden"
      >
        <router-link
          to="/"
          :class="[
            'transition',
            route.path === '/'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          {{ t('nav.home') }}
        </router-link>
        <router-link
          to="/poe-calculator"
          :class="[
            'transition',
            route.path === '/poe-calculator'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          {{ t('nav.calculator') }}
        </router-link>
        <router-link
          to="/privacy"
          :class="[
            'transition',
            route.path === '/privacy'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          {{ t('nav.privacy') }}
        </router-link>
        <router-link
          to="/contact"
          :class="[
            'transition',
            route.path === '/contact'
              ? 'text-blue-600 dark:text-blue-400'
              : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
          ]"
        >
          {{ t('nav.contact') }}
        </router-link>
      </nav>
    </div>
  </header>
</template>
