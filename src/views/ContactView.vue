<script setup>
import { useI18n } from 'vue-i18n'
import { ArrowUpRight, Globe, Mail } from 'lucide-vue-next'

const { t } = useI18n()

const contacts = [
  {
    key: 'email',
    href: 'mailto:omidbolandy@gmail.com',
    external: false,
    accent: 'hover:border-blue-500/50',
    iconBg: 'bg-blue-500/15 text-blue-600 ring-blue-500/25 dark:text-blue-400',
    type: 'email'
  },
  {
    key: 'telegram',
    href: 'https://t.me/obkWorksBot',
    external: true,
    accent: 'hover:border-sky-500/50',
    iconBg: 'bg-sky-500/15 text-sky-600 ring-sky-500/25 dark:text-sky-400',
    type: 'telegram'
  },
  {
    key: 'linkedin',
    href: 'https://www.linkedin.com/in/omid-bolandy',
    external: true,
    accent: 'hover:border-blue-500/50',
    iconBg: 'bg-blue-500/15 text-blue-600 ring-blue-500/25 dark:text-blue-400',
    type: 'linkedin'
  },
  {
    key: 'github',
    href: 'https://github.com/omidbolandy',
    external: true,
    accent: 'hover:border-slate-500/50',
    iconBg: 'bg-slate-500/15 text-slate-700 ring-slate-500/25 dark:text-slate-200',
    type: 'github'
  },
  {
    key: 'website',
    href: 'https://www.obkworks.tr',
    external: true,
    accent: 'hover:border-violet-500/50',
    iconBg: 'bg-violet-500/15 text-violet-600 ring-violet-500/25 dark:text-violet-400',
    type: 'website'
  }
]
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
    <div class="mb-10 text-center">
      <h1 class="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {{ t('contact.title') }}
      </h1>
      <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
        {{ t('contact.subtitle') }}
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <a
        v-for="(item, idx) in contacts"
        :key="item.key"
        :href="item.href"
        :target="item.external ? '_blank' : undefined"
        :rel="item.external ? 'noopener noreferrer' : undefined"
        :class="[
          'card-glass group flex items-start justify-between gap-4 p-5 hover:-translate-y-0.5 hover:shadow-md',
          item.accent,
          idx === contacts.length - 1 ? 'sm:col-span-2' : ''
        ]"
      >
        <div class="flex min-w-0 flex-1 items-start gap-4">
          <span
            :class="[
              'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105',
              item.iconBg
            ]"
          >
            <Mail v-if="item.type === 'email'" class="h-5 w-5" aria-hidden="true" />
            <Globe v-else-if="item.type === 'website'" class="h-5 w-5" aria-hidden="true" />
            <svg
              v-else-if="item.type === 'telegram'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"
              />
            </svg>
            <svg
              v-else-if="item.type === 'linkedin'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"
              />
            </svg>
            <svg
              v-else-if="item.type === 'github'"
              class="h-5 w-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
              />
            </svg>
          </span>

          <div class="min-w-0 flex-1 text-start">
            <h2 class="text-base font-semibold text-slate-900 dark:text-slate-100">
              {{ t(`contact.items.${item.key}.label`) }}
            </h2>
            <p class="mt-0.5 truncate text-start font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
              <span dir="ltr" class="inline-block">{{ t(`contact.items.${item.key}.value`) }}</span>
            </p>
            <p class="mt-1.5 text-start text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              {{ t(`contact.items.${item.key}.desc`) }}
            </p>
          </div>
        </div>

        <ArrowUpRight
          class="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-600 dark:group-hover:text-slate-200"
          aria-hidden="true"
        />
      </a>
    </div>
  </section>
</template>
