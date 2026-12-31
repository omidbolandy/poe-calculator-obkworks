<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import {
  Plus,
  Trash2,
  RotateCcw,
  Share2,
  Check,
  AlertTriangle,
  FileDown,
  FileSpreadsheet,
  FileText,
  Zap,
  BatteryCharging,
  ArrowUpRight,
  Sparkles
} from 'lucide-vue-next'
import switches from '@/data/switches.json'
import poeClasses from '@/data/poeClasses.json'
import PoeChart from '@/components/PoeChart.vue'
import SwitchFrontPanel from '@/components/SwitchFrontPanel.vue'
import { CABLE_TYPES, LIMITS, clamp, sanitizeDeviceName, calculatePoeBudget } from '@/utils/poeMath'
import { exportAsPDF, exportAsExcel, exportAsCSV, exportAsTXT } from '@/utils/exportUtils'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

const SEED_FLAG_KEY = 'poe_calc_seeded_v1'
const STATE_KEY = 'poe_calc_state_v2'

const selectedSwitchId = ref(switches[0].id)
const manualBudgetWatts = ref(370)
const manualPoePorts = ref(24)
const applyCableDerating = ref(false)
const cableTypeId = ref('cat6')
const cableLengthMeters = ref(30)
const applySpikeMargin = ref(false)
const spikePercent = ref(15)
const redundantPsu = ref(false)
const devices = ref([])
const copied = ref(false)
let nextRowId = 1

function makeSampleDevices() {
  return [
    { id: nextRowId++, name: 'Wi-Fi 6 Access Point', classId: 'at-4', quantity: 4, customWatts: 22 },
    { id: nextRowId++, name: 'IP Phone', classId: 'af-2', quantity: 6, customWatts: 6 },
    { id: nextRowId++, name: 'IP Camera (Fixed)', classId: 'af-3', quantity: 4, customWatts: 10 }
  ]
}

const activeSwitch = computed(() =>
  selectedSwitchId.value === 'custom'
    ? null
    : switches.find((s) => s.id === selectedSwitchId.value) || switches[0]
)

const effectiveBudget = computed(() =>
  selectedSwitchId.value === 'custom' ? manualBudgetWatts.value : activeSwitch.value.budgetWatts
)

const effectivePorts = computed(() =>
  selectedSwitchId.value === 'custom' ? manualPoePorts.value : activeSwitch.value.poePorts
)

const activeSwitchDisplayName = computed(() =>
  selectedSwitchId.value === 'custom'
    ? `Custom (${manualBudgetWatts.value} W / ${manualPoePorts.value} ports)`
    : `${activeSwitch.value.vendor} ${activeSwitch.value.model}`
)

const result = computed(() =>
  calculatePoeBudget({
    budgetWatts: effectiveBudget.value,
    poePorts: effectivePorts.value,
    devices: devices.value,
    currentSwitchId: selectedSwitchId.value,
    applyCableDerating: applyCableDerating.value,
    cableLengthMeters: cableLengthMeters.value,
    cableTypeId: cableTypeId.value,
    applySpikeMargin: applySpikeMargin.value,
    spikePercent: spikePercent.value,
    redundantPsu: redundantPsu.value
  })
)

const upsCalculatorUrl = computed(
  () => `https://ups.obkworks.tr/ups-calculator?w=${result.value.estimatedAcWatts}`
)

const statusMeta = computed(() => {
  const pct = result.value.utilizationPercent
  if (result.value.isOverBudget) {
    return {
      label: t('calc.statusOverload'),
      badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 ring-rose-500/30',
      bar: 'bg-rose-500'
    }
  }
  if (pct >= 90) {
    return {
      label: t('calc.statusCritical'),
      badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 ring-rose-500/25',
      bar: 'bg-rose-500'
    }
  }
  if (pct >= 70) {
    return {
      label: t('calc.statusCaution'),
      badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-amber-500/25',
      bar: 'bg-amber-500'
    }
  }
  return {
    label: t('calc.statusHealthy'),
    badge: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 ring-blue-500/25',
    bar: 'bg-blue-500'
  }
})

function clampBudgetInput() {
  manualBudgetWatts.value = Math.round(clamp(manualBudgetWatts.value, LIMITS.budgetWatts.min, LIMITS.budgetWatts.max))
}

function clampPortsInput() {
  manualPoePorts.value = Math.round(clamp(manualPoePorts.value, LIMITS.poePorts.min, LIMITS.poePorts.max))
}

function sanitizeRowName(row) {
  row.name = sanitizeDeviceName(row.name)
}

function clampRowQty(row) {
  row.quantity = Math.round(clamp(row.quantity, LIMITS.quantity.min, LIMITS.quantity.max))
}

function clampRowCustomWatts(row) {
  row.customWatts = Number(clamp(row.customWatts, LIMITS.customWatts.min, LIMITS.customWatts.max).toFixed(1))
}

function addDeviceRow() {
  devices.value.push({
    id: nextRowId++,
    name: '',
    classId: 'af-3',
    quantity: 1,
    customWatts: 12
  })
}

function removeDeviceRow(id) {
  devices.value = devices.value.filter((d) => d.id !== id)
}

function applyRecommendedSwitch(sw) {
  selectedSwitchId.value = sw.id
}

function resetSample() {
  selectedSwitchId.value = switches[0].id
  manualBudgetWatts.value = 370
  manualPoePorts.value = 24
  applyCableDerating.value = false
  cableTypeId.value = 'cat6'
  cableLengthMeters.value = 30
  applySpikeMargin.value = false
  spikePercent.value = 15
  redundantPsu.value = false
  devices.value = makeSampleDevices()
}

function saveState() {
  try {
    localStorage.setItem(
      STATE_KEY,
      JSON.stringify({
        selectedSwitchId: selectedSwitchId.value,
        manualBudgetWatts: manualBudgetWatts.value,
        manualPoePorts: manualPoePorts.value,
        applyCableDerating: applyCableDerating.value,
        cableTypeId: cableTypeId.value,
        cableLengthMeters: cableLengthMeters.value,
        applySpikeMargin: applySpikeMargin.value,
        spikePercent: spikePercent.value,
        redundantPsu: redundantPsu.value,
        devices: devices.value
      })
    )
  } catch {
    // ignore storage errors
  }
}

watch(
  [
    selectedSwitchId,
    manualBudgetWatts,
    manualPoePorts,
    applyCableDerating,
    cableTypeId,
    cableLengthMeters,
    applySpikeMargin,
    spikePercent,
    redundantPsu,
    devices
  ],
  saveState,
  { deep: true }
)

async function copyShareLink() {
  const query = {
    sw: selectedSwitchId.value,
    bw: String(effectiveBudget.value),
    pt: String(effectivePorts.value),
    cd: applyCableDerating.value ? '1' : '0',
    cl: String(cableLengthMeters.value),
    ct: cableTypeId.value,
    sp: applySpikeMargin.value ? String(spikePercent.value) : '0',
    n1: redundantPsu.value ? '1' : '0',
    dev: btoa(
      unescape(
        encodeURIComponent(
          JSON.stringify(
            devices.value.map((d) => ({
              n: d.name,
              c: d.classId,
              q: d.quantity,
              w: d.customWatts
            }))
          )
        )
      )
    )
  }
  await router.replace({ query }).catch(() => {})
  const url = window.location.href
  try {
    await navigator.clipboard.writeText(url)
  } catch {
    const input = document.createElement('input')
    input.value = url
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
  }
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}

onMounted(() => {
  const q = route.query
  if (q.sw || q.dev) {
    if (q.sw === 'custom' || switches.some((s) => s.id === q.sw)) {
      selectedSwitchId.value = String(q.sw)
    }
    if (q.bw) manualBudgetWatts.value = Math.round(clamp(Number(q.bw) || 370, LIMITS.budgetWatts.min, LIMITS.budgetWatts.max))
    if (q.pt) manualPoePorts.value = Math.round(clamp(Number(q.pt) || 24, LIMITS.poePorts.min, LIMITS.poePorts.max))
    if (q.cd === '1') applyCableDerating.value = true
    if (q.cl) cableLengthMeters.value = Number(q.cl) || 30
    if (q.ct && CABLE_TYPES[q.ct]) cableTypeId.value = String(q.ct)
    if (q.sp && Number(q.sp) > 0) {
      applySpikeMargin.value = true
      spikePercent.value = Number(q.sp)
    }
    if (q.n1 === '1') redundantPsu.value = true
    if (typeof q.dev === 'string') {
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(q.dev))))
        if (Array.isArray(parsed) && parsed.length > 0) {
          devices.value = parsed.map((d) => ({
            id: nextRowId++,
            name: sanitizeDeviceName(d.n || ''),
            classId: poeClasses.some((c) => c.id === d.c) ? d.c : 'af-3',
            quantity: Number(d.q) || 1,
            customWatts: Number(d.w) || 12
          }))
          return
        }
      } catch {
        // ignore invalid URL payload
      }
    }
  }

  try {
    const saved = localStorage.getItem(STATE_KEY)
    if (saved) {
      const p = JSON.parse(saved)
      selectedSwitchId.value = p.selectedSwitchId || switches[0].id
      manualBudgetWatts.value = p.manualBudgetWatts || 370
      manualPoePorts.value = p.manualPoePorts || 24
      applyCableDerating.value = Boolean(p.applyCableDerating)
      cableTypeId.value = p.cableTypeId || 'cat6'
      cableLengthMeters.value = p.cableLengthMeters ?? 30
      applySpikeMargin.value = Boolean(p.applySpikeMargin)
      spikePercent.value = p.spikePercent ?? 15
      redundantPsu.value = Boolean(p.redundantPsu)
      if (Array.isArray(p.devices)) {
        devices.value = p.devices.map((d) => ({ ...d, id: nextRowId++ }))
        return
      }
    }

    if (!localStorage.getItem(SEED_FLAG_KEY)) {
      localStorage.setItem(SEED_FLAG_KEY, '1')
      devices.value = makeSampleDevices()
    }
  } catch {
    devices.value = makeSampleDevices()
  }
})
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
    <div class="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {{ t('calc.title') }}
        </h1>
        <p class="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          {{ t('calc.subtitle') }}
        </p>
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-blue-400"
          @click="copyShareLink"
        >
          <Check v-if="copied" class="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
          <Share2 v-else class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ copied ? t('calc.copiedLink') : t('calc.copyLinkBtn') }}</span>
        </button>

        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          @click="resetSample"
        >
          <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ t('calc.clearAllBtn') }}</span>
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <!-- Left: Switch & Devices Builder -->
      <div class="space-y-6 lg:col-span-7">
        <!-- Switch selection card -->
        <div class="card-glass space-y-4 p-5 sm:p-6">
          <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">
            {{ t('calc.switchSectionTitle') }}
          </h2>

          <div>
            <label for="poe-switch" class="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">
              {{ t('calc.switchSelectLabel') }}
            </label>
            <select
              id="poe-switch"
              v-model="selectedSwitchId"
              class="w-full cursor-pointer rounded-xl border border-slate-300 bg-white ps-3.5 pe-10 py-2.5 text-sm text-slate-900 transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100"
            >
              <option v-for="sw in switches" :key="sw.id" :value="sw.id">
                {{ sw.vendor }} {{ sw.model }} — {{ sw.budgetWatts }} W / {{ sw.poePorts }} ports
              </option>
              <option value="custom">{{ t('calc.customSwitchOption') }}</option>
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label for="poe-budget" class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                {{ t('calc.budgetLabel') }}
              </label>
              <input
                v-if="selectedSwitchId === 'custom'"
                id="poe-budget"
                v-model.number="manualBudgetWatts"
                type="number"
                :min="LIMITS.budgetWatts.min"
                :max="LIMITS.budgetWatts.max"
                @blur="clampBudgetInput"
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/70"
              />
              <div
                v-else
                dir="ltr"
                class="rounded-xl border border-slate-200 bg-slate-100/70 px-3 py-2 font-mono text-sm font-bold tabular-nums text-slate-800 rtl:text-right dark:border-slate-700/70 dark:bg-slate-800/60 dark:text-slate-100"
              >
                {{ activeSwitch.budgetWatts }} W
              </div>
            </div>

            <div>
              <label for="poe-ports" class="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                {{ t('calc.portsLabel') }}
              </label>
              <input
                v-if="selectedSwitchId === 'custom'"
                id="poe-ports"
                v-model.number="manualPoePorts"
                type="number"
                :min="LIMITS.poePorts.min"
                :max="LIMITS.poePorts.max"
                @blur="clampPortsInput"
                class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950/70"
              />
              <div
                v-else
                class="rounded-xl border border-slate-200 bg-slate-100/70 px-3 py-2 font-mono text-sm font-bold text-slate-800 dark:border-slate-700/70 dark:bg-slate-800/60 dark:text-slate-100"
              >
                {{ activeSwitch.poePorts }}
              </div>
            </div>
          </div>

          <!-- Advanced engineering options -->
          <div class="space-y-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-700/70 dark:bg-slate-950/40">
            <!-- Cable length derating -->
            <div>
              <label class="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  v-model="applyCableDerating"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900"
                />
                <span>{{ t('calc.cableToggle') }}</span>
              </label>

              <div v-if="applyCableDerating" class="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label for="cable-type" class="mb-1 block text-xs text-slate-600 dark:text-slate-400">
                    {{ t('calc.cableTypeLabel') }}
                  </label>
                  <select
                    id="cable-type"
                    v-model="cableTypeId"
                    class="w-full cursor-pointer rounded-lg border border-slate-300 bg-white ps-3 pe-9 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option v-for="ct in Object.values(CABLE_TYPES)" :key="ct.id" :value="ct.id">
                      {{ ct.label }}
                    </option>
                  </select>
                </div>
                <div>
                  <div class="mb-1 flex items-center justify-between text-xs">
                    <label for="cable-len" class="text-slate-600 dark:text-slate-400">
                      {{ t('calc.cableLengthLabel') }}
                    </label>
                    <span class="font-mono font-semibold text-blue-600 dark:text-blue-400">{{ cableLengthMeters }} m</span>
                  </div>
                  <input
                    id="cable-len"
                    v-model.number="cableLengthMeters"
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    class="poe-slider w-full"
                  />
                  <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.cableHint') }}</p>
                </div>
              </div>
            </div>

            <!-- Cold-boot / Night IR spike margin -->
            <div class="border-t border-slate-200/70 pt-3 dark:border-slate-800">
              <label class="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  v-model="applySpikeMargin"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900"
                />
                <span>{{ t('calc.spikeToggle') }}</span>
              </label>

              <div v-if="applySpikeMargin" class="mt-3">
                <div class="mb-1 flex items-center justify-between text-xs">
                  <label for="spike-pct" class="text-slate-600 dark:text-slate-400">
                    {{ t('calc.spikeLabel') }}
                  </label>
                  <span class="font-mono font-semibold text-amber-500">+{{ spikePercent }}%</span>
                </div>
                <input
                  id="spike-pct"
                  v-model.number="spikePercent"
                  type="range"
                  :min="LIMITS.spikePercent.min"
                  :max="LIMITS.spikePercent.max"
                  step="5"
                  class="poe-slider w-full"
                />
                <p class="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.spikeHint') }}</p>
              </div>
            </div>

            <!-- Redundant PSU (N+1) warning -->
            <div class="border-t border-slate-200/70 pt-3 dark:border-slate-800">
              <label class="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <input
                  v-model="redundantPsu"
                  type="checkbox"
                  class="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-900"
                />
                <span>{{ t('calc.redundantPsuToggle') }}</span>
              </label>
              <p
                v-if="redundantPsu"
                class="mt-2 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200"
              >
                <AlertTriangle class="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" aria-hidden="true" />
                <span>{{ t('calc.redundantPsuWarning') }}</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Devices list card -->
        <div class="card-glass space-y-4 p-5 sm:p-6">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">
              {{ t('calc.devicesTitle') }}
            </h2>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-500"
              @click="addDeviceRow"
            >
              <Plus class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ t('calc.addDeviceBtn') }}</span>
            </button>
          </div>

          <div v-if="devices.length === 0" class="rounded-xl border border-dashed border-slate-300 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
            {{ t('calc.emptyDevices') }}
          </div>

          <div v-else class="space-y-3">
            <div
              v-for="row in devices"
              :key="row.id"
              class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-700/70 dark:bg-slate-950/40"
            >
              <div class="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                <div class="sm:col-span-4">
                  <label class="mb-1 block text-[11px] text-slate-500 dark:text-slate-400">
                    {{ t('calc.deviceNameLabel') }}
                  </label>
                  <input
                    v-model="row.name"
                    type="text"
                    :maxlength="LIMITS.deviceNameMaxLen"
                    :placeholder="t('calc.deviceNamePlaceholder')"
                    @input="sanitizeRowName(row)"
                    class="w-full cursor-pointer rounded-lg border border-slate-300 bg-white ps-2.5 pe-9 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div :class="row.classId === 'custom' ? 'sm:col-span-3' : 'sm:col-span-5'">
                  <label class="mb-1 block text-[11px] text-slate-500 dark:text-slate-400">
                    {{ t('calc.deviceClassLabel') }}
                  </label>
                  <select
                    v-model="row.classId"
                    class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  >
                    <option v-for="cls in poeClasses" :key="cls.id" :value="cls.id">
                      {{ cls.standard }} — {{ cls.classLabel }} ({{ cls.id === 'custom' ? 'W' : `${cls.pseWatts}W` }})
                    </option>
                  </select>
                </div>

                <div v-if="row.classId === 'custom'" class="sm:col-span-2">
                  <label class="mb-1 block text-[11px] text-slate-500 dark:text-slate-400">
                    {{ t('calc.deviceCustomWattsLabel') }}
                  </label>
                  <input
                    v-model.number="row.customWatts"
                    type="number"
                    :min="LIMITS.customWatts.min"
                    :max="LIMITS.customWatts.max"
                    step="0.5"
                    @blur="clampRowCustomWatts(row)"
                    class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div class="sm:col-span-2">
                  <label class="mb-1 block text-[11px] text-slate-500 dark:text-slate-400">
                    {{ t('calc.deviceQtyLabel') }}
                  </label>
                  <input
                    v-model.number="row.quantity"
                    type="number"
                    :min="LIMITS.quantity.min"
                    :max="LIMITS.quantity.max"
                    @blur="clampRowQty(row)"
                    class="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                  />
                </div>

                <div class="flex justify-end sm:col-span-1">
                  <button
                    type="button"
                    :aria-label="t('calc.removeDeviceLabel')"
                    class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-400 transition hover:border-rose-500/50 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-900"
                    @click="removeDeviceRow(row.id)"
                  >
                    <Trash2 class="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right: Summary, Alerts, UPS Link, Chart & Exports -->
      <div class="space-y-6 lg:col-span-5">
        <!-- Summary Card -->
        <div class="card-glass p-6">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {{ t('calc.resultTitle') }}
              </p>
              <span
                :class="[
                  'inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ring-1 sm:text-xs',
                  statusMeta.badge
                ]"
              >
                {{ statusMeta.label }}
              </span>
            </div>

            <div class="flex w-full items-baseline gap-2 overflow-hidden" dir="ltr">
              <span
                :class="[
                  'whitespace-nowrap font-mono text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl',
                  result.isOverBudget ? 'text-rose-500' : 'text-blue-600 dark:text-blue-400'
                ]"
              >
                {{ result.totalUsedWatts }}
              </span>
              <span class="whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-slate-500 dark:text-slate-400 sm:text-base">
                / {{ result.budgetWatts }} W
              </span>
            </div>
          </div>

          <!-- IEEE Reserved vs Typical Real-World bars -->
          <div class="mt-5 space-y-2.5">
            <div>
              <div class="mb-1 flex justify-between text-[11px] font-medium text-slate-600 dark:text-slate-300">
                <span>{{ t('calc.reservedLabel') }}</span>
                <span dir="ltr" class="whitespace-nowrap font-mono tabular-nums">{{ result.totalUsedWatts }} W ({{ result.utilizationPercent }}%)</span>
              </div>
              <div class="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  :class="['h-full rounded-full transition-all duration-300', statusMeta.bar]"
                  :style="{ width: `${Math.min(result.utilizationPercent, 100)}%` }"
                />
              </div>
            </div>

            <div>
              <div class="mb-1 flex justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                <span>{{ t('calc.typicalLabel') }}</span>
                <span dir="ltr" class="whitespace-nowrap font-mono tabular-nums">{{ result.totalTypicalWatts }} W ({{ result.typicalUtilizationPercent }}%)</span>
              </div>
              <div class="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  class="h-full rounded-full bg-sky-400 transition-all duration-300"
                  :style="{ width: `${Math.min(result.typicalUtilizationPercent, 100)}%` }"
                />
              </div>
            </div>
          </div>

          <!-- Overload Warnings -->
          <div
            v-if="result.isOverBudget"
            role="alert"
            class="mt-4 flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-800 dark:text-rose-200"
          >
            <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
            <span>{{ t('calc.overBudgetWarning', { excess: Math.abs(result.remainingWatts).toFixed(1) }) }}</span>
          </div>

          <div
            v-if="result.isOverPorts"
            role="alert"
            class="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200"
          >
            <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
            <span>{{ t('calc.overPortsWarning', { used: result.totalDevices, ports: result.poePorts }) }}</span>
          </div>

          <!-- Auto-Recommend Next Switch -->
          <div
            v-if="result.recommendedSwitch"
            class="mt-3 rounded-xl border border-blue-500/40 bg-blue-500/10 p-3.5 text-xs"
          >
            <div class="flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-300">
              <Sparkles class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ t('calc.recommendedTitle') }}</span>
            </div>
            <p class="mt-1 text-slate-700 dark:text-slate-200">
              {{
                t('calc.recommendedDesc', {
                  name: `${result.recommendedSwitch.vendor} ${result.recommendedSwitch.model}`,
                  budget: result.recommendedSwitch.budgetWatts,
                  ports: result.recommendedSwitch.poePorts
                })
              }}
            </p>
            <button
              type="button"
              class="mt-2.5 inline-flex items-center rounded-lg bg-blue-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-blue-500"
              @click="applyRecommendedSwitch(result.recommendedSwitch)"
            >
              {{ t('calc.applyRecommendedBtn') }}
            </button>
          </div>

          <!-- Key KPI grid -->
          <div class="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-700/70">
            <div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.remainingLabel') }}</p>
              <p
                dir="ltr"
                :class="[
                  'mt-0.5 whitespace-nowrap font-mono text-base font-bold tabular-nums rtl:text-right',
                  result.remainingWatts < 0 ? 'text-rose-500' : 'text-slate-900 dark:text-slate-100'
                ]"
              >
                {{ result.remainingWatts }} W
              </p>
            </div>
            <div>
              <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.portsUsedLabel') }}</p>
              <p
                dir="ltr"
                :class="[
                  'mt-0.5 whitespace-nowrap font-mono text-base font-bold tabular-nums rtl:text-right',
                  result.isOverPorts ? 'text-amber-500' : 'text-slate-900 dark:text-slate-100'
                ]"
              >
                {{ result.totalDevices }} / {{ result.poePorts }}
              </p>
            </div>
            <div v-if="result.applyCableDerating">
              <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.cableOverheadLabel') }}</p>
              <p dir="ltr" class="mt-0.5 whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-amber-600 rtl:text-right dark:text-amber-400">
                +{{ result.totalCableOverhead }} W
              </p>
            </div>
            <div v-if="result.applySpikeMargin">
              <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.spikeOverheadLabel') }}</p>
              <p dir="ltr" class="mt-0.5 whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-amber-600 rtl:text-right dark:text-amber-400">
                +{{ result.spikeWatts }} W (+{{ result.spikePercent }}%)
              </p>
            </div>
            <div class="col-span-2 border-t border-slate-200/70 pt-3 dark:border-slate-800">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p class="text-[11px] text-slate-500 dark:text-slate-400">{{ t('calc.acDrawLabel') }}</p>
                  <p dir="ltr" class="whitespace-nowrap font-mono text-sm font-bold tabular-nums text-slate-900 rtl:text-right dark:text-slate-100">
                    ≈ {{ result.estimatedAcWatts }} W
                  </p>
                </div>
                <a
                  v-if="result.estimatedAcWatts > 0"
                  :href="upsCalculatorUrl"
                  rel="noopener"
                  class="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-500/40 bg-blue-500/10 px-3 py-1.5 text-[11px] font-semibold text-blue-700 transition hover:bg-blue-500/20 dark:text-blue-300"
                >
                  <BatteryCharging class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{{ t('calc.sendToUpsBtn', { watts: result.estimatedAcWatts }) }}</span>
                  <ArrowUpRight class="h-3 w-3 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Allocation Chart -->
        <div v-if="result.breakdown.length > 0" class="card-glass p-5 sm:p-6">
          <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">
            {{ t('calc.chartTitle') }}
          </h2>
          <p class="mb-4 text-xs text-slate-500 dark:text-slate-400">
            {{ t('calc.chartSubtitle') }}
          </p>
          <PoeChart :result="result" />
        </div>

        <!-- Export Toolbar -->
        <div class="card-glass flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
          <span class="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Zap class="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
            {{ t('calc.exportTitle') }}
          </span>
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-blue-300"
              @click="exportAsPDF(result, activeSwitchDisplayName)"
            >
              <FileDown class="h-3.5 w-3.5" aria-hidden="true" />
              PDF
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-blue-300"
              @click="exportAsExcel(result, activeSwitchDisplayName)"
            >
              <FileSpreadsheet class="h-3.5 w-3.5" aria-hidden="true" />
              Excel
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-500/50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-blue-300"
              @click="exportAsCSV(result, activeSwitchDisplayName)"
            >
              <FileText class="h-3.5 w-3.5" aria-hidden="true" />
              CSV
            </button>
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-amber-500/50 hover:text-amber-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-amber-300"
              @click="exportAsTXT(result, activeSwitchDisplayName)"
            >
              <FileText class="h-3.5 w-3.5" aria-hidden="true" />
              TXT
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Visual Port-by-Port Switch Front Panel -->
    <div class="mt-6">
      <SwitchFrontPanel :poe-ports="result.poePorts" :breakdown="result.breakdown" />
    </div>

    <!-- Breakdown Table -->
    <div v-if="result.breakdown.length > 0" class="card-glass mt-6 p-5 sm:p-6">
      <h2 class="mb-4 text-base font-bold text-slate-900 dark:text-slate-100">
        {{ t('calc.tableTitle') }}
      </h2>

      <div class="hidden overflow-x-auto sm:block">
        <table class="w-full text-start text-sm">
          <thead class="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <tr>
              <th class="pb-2.5 text-start font-semibold">{{ t('calc.colDevice') }}</th>
              <th class="pb-2.5 text-start font-semibold">{{ t('calc.colClass') }}</th>
              <th class="pb-2.5 text-start font-semibold">{{ t('calc.colQty') }}</th>
              <th class="pb-2.5 text-start font-semibold">{{ t('calc.colTypical') }}</th>
              <th class="pb-2.5 text-end font-semibold">{{ t('calc.colTotal') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200/70 dark:divide-slate-800">
            <tr v-for="d in result.breakdown" :key="d.id" class="text-slate-700 dark:text-slate-300">
              <td class="py-2.5 font-medium">
                <span class="inline-flex items-center gap-2">
                  <span class="h-2.5 w-2.5 rounded-sm" :style="{ backgroundColor: d.color }" aria-hidden="true" />
                  <span>{{ d.name }}</span>
                </span>
              </td>
              <td class="py-2.5 font-mono text-xs">{{ d.standard }} · {{ d.classLabel }}</td>
              <td class="py-2.5 font-mono">{{ d.quantity }}</td>
              <td class="py-2.5 font-mono tabular-nums text-sky-600 dark:text-sky-400"><span dir="ltr" class="whitespace-nowrap">{{ d.totalTypicalWatts }} W</span></td>
              <td class="py-2.5 text-end font-mono font-semibold tabular-nums text-blue-600 dark:text-blue-400"><span dir="ltr" class="whitespace-nowrap">{{ d.totalWatts }} W</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid grid-cols-1 gap-2.5 sm:hidden">
        <div
          v-for="d in result.breakdown"
          :key="d.id"
          class="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-700/70"
        >
          <div class="flex items-center justify-between font-semibold">
            <span class="inline-flex items-center gap-2">
              <span class="h-2.5 w-2.5 rounded-sm" :style="{ backgroundColor: d.color }" aria-hidden="true" />
              <span>{{ d.name }}</span>
            </span>
            <span dir="ltr" class="whitespace-nowrap font-mono tabular-nums text-blue-600 dark:text-blue-400">{{ d.totalWatts }} W</span>
          </div>
          <div class="mt-1 flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span class="font-mono">{{ d.standard }} · {{ d.classLabel }}</span>
            <span class="whitespace-nowrap font-mono tabular-nums">{{ t('calc.colTypical') }}: <span dir="ltr">{{ d.totalTypicalWatts }} W</span></span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
