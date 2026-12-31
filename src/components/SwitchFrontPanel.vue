<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  poePorts: {
    type: Number,
    required: true
  },
  breakdown: {
    type: Array,
    required: true
  }
})

const { t } = useI18n()

const portSlots = computed(() => {
  const slots = []
  let portNumber = 1

  for (const group of props.breakdown) {
    for (let i = 0; i < group.quantity; i += 1) {
      if (portNumber > props.poePorts) break
      slots.push({
        port: portNumber,
        used: true,
        name: group.name,
        watts: group.perDeviceWatts,
        standard: group.standard,
        color: group.color
      })
      portNumber += 1
    }
  }

  while (portNumber <= props.poePorts) {
    slots.push({
      port: portNumber,
      used: false,
      name: t('calc.portFree'),
      watts: 0,
      standard: '',
      color: null
    })
    portNumber += 1
  }

  return slots
})

const usedCount = computed(() => portSlots.value.filter((s) => s.used).length)
</script>

<template>
  <div class="card-glass p-5 sm:p-6">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">
          {{ t('calc.panelTitle') }}
        </h2>
        <p class="text-xs text-slate-500 dark:text-slate-400">
          {{ t('calc.panelSubtitle', { used: usedCount, total: poePorts }) }}
        </p>
      </div>
    </div>

    <!-- Switch faceplate chassis -->
    <div
      class="overflow-x-auto rounded-xl border border-slate-300/80 bg-slate-100/90 p-3.5 dark:border-slate-700/80 dark:bg-slate-950/80"
      dir="ltr"
    >
      <div class="flex min-w-max flex-wrap gap-2 sm:grid sm:grid-cols-12">
        <div
          v-for="slot in portSlots"
          :key="slot.port"
          :title="
            slot.used
              ? `Port ${slot.port}: ${slot.name} (${slot.standard}, ${slot.watts} W)`
              : `Port ${slot.port}: ${t('calc.portFree')}`
          "
          class="flex h-12 w-11 flex-col items-center justify-between rounded-lg border p-1 transition-transform hover:scale-105"
          :class="
            slot.used
              ? 'border-slate-400/50 bg-white shadow-sm dark:border-slate-600/80 dark:bg-slate-900'
              : 'border-slate-300/70 bg-slate-200/60 opacity-70 dark:border-slate-800 dark:bg-slate-900/40'
          "
        >
          <span class="font-mono text-[9px] font-semibold text-slate-500 dark:text-slate-400">
            {{ slot.port }}
          </span>
          <span
            class="h-4 w-5 rounded-[3px] border border-black/15 transition-colors"
            :style="
              slot.used
                ? { backgroundColor: slot.color }
                : { backgroundColor: 'rgba(148, 163, 184, 0.25)' }
            "
          />
        </div>
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
      <div v-for="group in breakdown" :key="group.id" class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-sm" :style="{ backgroundColor: group.color }" aria-hidden="true" />
        <span>{{ group.name }} ({{ group.quantity }})</span>
      </div>
      <div class="inline-flex items-center gap-1.5">
        <span class="h-2.5 w-2.5 rounded-sm bg-slate-400/40" aria-hidden="true" />
        <span>{{ t('calc.portFree') }}</span>
      </div>
    </div>
  </div>
</template>
