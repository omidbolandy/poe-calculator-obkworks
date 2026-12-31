<script setup>
import { useI18n } from 'vue-i18n'
import {
  Briefcase,
  Terminal,
  Network,
  ShieldCheck,
  FileSpreadsheet,
  BatteryCharging,
  Lock,
  ArrowUpRight
} from 'lucide-vue-next'

const { t } = useI18n()

const items = [
  {
    key: 'portfolio',
    href: 'https://www.obkworks.tr',
    icon: Briefcase,
    accentIcon: 'text-violet-500 bg-violet-500/10 ring-violet-500/20',
    accentBorder: 'hover:border-violet-500/50',
    accentBar: 'bg-violet-500'
  },
  {
    key: 'netops',
    href: 'https://netops.obkworks.tr',
    icon: Terminal,
    accentIcon: 'text-blue-500 bg-blue-500/10 ring-blue-500/20',
    accentBorder: 'hover:border-blue-500/50',
    accentBar: 'bg-blue-500'
  },
  {
    key: 'topology',
    href: 'https://topology.obkworks.tr',
    icon: Network,
    accentIcon: 'text-indigo-500 bg-indigo-500/10 ring-indigo-500/20',
    accentBorder: 'hover:border-indigo-500/50',
    accentBar: 'bg-indigo-500'
  },
  {
    key: 'sla',
    href: 'https://sla.obkworks.tr',
    icon: ShieldCheck,
    accentIcon: 'text-blue-500 bg-blue-500/10 ring-blue-500/20',
    accentBorder: 'hover:border-blue-500/50',
    accentBar: 'bg-blue-500'
  },
  {
    key: 'invoice',
    href: 'https://invoice.obkworks.tr',
    icon: FileSpreadsheet,
    accentIcon: 'text-amber-500 bg-amber-500/10 ring-amber-500/20',
    accentBorder: 'hover:border-amber-500/50',
    accentBar: 'bg-amber-500'
  },
  {
    key: 'ups',
    href: 'https://ups.obkworks.tr',
    icon: BatteryCharging,
    accentIcon: 'text-emerald-500 bg-emerald-500/10 ring-emerald-500/20',
    accentBorder: 'hover:border-emerald-500/50',
    accentBar: 'bg-emerald-500'
  },
  {
    key: 'vault',
    href: 'https://vault.obkworks.tr',
    icon: Lock,
    accentIcon: 'text-sky-500 bg-sky-500/10 ring-sky-500/20',
    accentBorder: 'hover:border-sky-500/50',
    accentBar: 'bg-sky-500'
  }
]
</script>

<template>
  <section
    aria-labelledby="ecosystem-heading"
    class="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6"
  >
    <div class="mb-6">
      <h2
        id="ecosystem-heading"
        class="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-xl"
      >
        {{ t('ecosystem.title') }}
      </h2>
      <p class="mt-1 text-sm text-slate-600 dark:text-slate-400">
        {{ t('ecosystem.subtitle') }}
      </p>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <a
        v-for="item in items"
        :key="item.key"
        :href="item.href"
        rel="noopener"
        :class="[
          'card-glass group relative flex flex-col justify-between overflow-hidden p-4 hover:-translate-y-0.5 hover:shadow-md',
          item.accentBorder
        ]"
      >
        <span
          :class="['absolute inset-x-0 top-0 h-0.5 opacity-70 transition-opacity group-hover:opacity-100', item.accentBar]"
          aria-hidden="true"
        />

        <div>
          <div class="flex items-center justify-between gap-2">
            <span
              :class="[
                'flex h-9 w-9 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105',
                item.accentIcon
              ]"
            >
              <component :is="item.icon" class="h-4 w-4" aria-hidden="true" />
            </span>
            <ArrowUpRight
              class="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-600 rtl:-scale-x-100 dark:group-hover:text-slate-200"
              aria-hidden="true"
            />
          </div>

          <h3 class="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
            {{ t(`ecosystem.items.${item.key}.name`) }}
          </h3>
          <p class="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {{ t(`ecosystem.items.${item.key}.desc`) }}
          </p>
        </div>
      </a>
    </div>
  </section>
</template>
