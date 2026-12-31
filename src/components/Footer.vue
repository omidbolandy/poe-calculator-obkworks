<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer
    class="border-t border-slate-200/80 bg-white/70 transition-colors dark:border-slate-800/80 dark:bg-[#050a18]/90"
  >
    <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:px-24 xl:px-24">
      <!-- Top row -->
      <div class="flex flex-col items-center gap-6 md:flex-row md:justify-between">
        <nav
          aria-label="Footer navigation"
          class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300"
        >
          <router-link to="/poe-calculator" class="transition hover:text-slate-900 dark:hover:text-white">
            {{ t('nav.calculator') }}
          </router-link>
          <router-link to="/privacy" class="transition hover:text-slate-900 dark:hover:text-white">
            {{ t('nav.privacy') }}
          </router-link>
          <router-link to="/contact" class="transition hover:text-slate-900 dark:hover:text-white">
            {{ t('nav.contact') }}
          </router-link>
        </nav>

        <div class="flex items-center justify-center gap-5 text-slate-500 dark:text-slate-400">
          <!-- GitHub -->
          <a
            href="https://github.com/omidbolandy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
              />
            </svg>
          </a>

          <!-- LinkedIn -->
          <a
            href="https://www.linkedin.com/in/omid-bolandy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"
              />
            </svg>
          </a>

          <!-- Telegram -->
          <a
            href="https://t.me/obkWorksBot"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path
                d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
              />
            </svg>
          </a>

          <!-- Email -->
          <a
            href="mailto:omidbolandy@gmail.com"
            aria-label="Email"
            class="transition hover:text-slate-900 dark:hover:text-white"
          >
            <svg
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>
        </div>
      </div>

      <!-- Divider -->
      <div class="my-6 border-t border-slate-200/80 dark:border-slate-800/80" />

      <!-- Bottom row -->
      <div class="flex flex-col items-center justify-between gap-2 text-center text-sm text-slate-500 dark:text-slate-400 md:flex-row md:text-start">
        <p class="font-medium text-slate-600 dark:text-slate-400">
          <template v-if="locale === 'fa'">
            <span dir="ltr" class="inline-block">.{{ currentYear }} obk | PoE ©</span>
            {{ ' ' + t('footer.rights') }}
          </template>
          <template v-else>
            © {{ currentYear }} obk | PoE. {{ t('footer.rights') }}
          </template>
        </p>

        <p class="md:text-end">
          {{ t('footer.builtWith') }}
          <a
            href="https://www.obkworks.tr"
            rel="noopener"
            class="font-semibold text-sky-600 transition hover:underline dark:text-sky-400"
          >
            obkworks.tr
          </a>
        </p>
      </div>
    </div>
  </footer>
</template>
