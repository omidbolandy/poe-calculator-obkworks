<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const props = defineProps({
  result: {
    type: Object,
    required: true
  }
})

const { t } = useI18n()

const chartData = computed(() => {
  const labels = props.result.breakdown.map((d) => d.name)
  const values = props.result.breakdown.map((d) => d.totalWatts)
  const colors = props.result.breakdown.map((_, i) => {
    const palette = ['#3b82f6', '#38bdf8', '#6366f1', '#f59e0b', '#0ea5e9', '#818cf8']
    return palette[i % palette.length]
  })

  if (props.result.remainingWatts > 0) {
    labels.push(t('calc.chartRemaining'))
    values.push(props.result.remainingWatts)
    colors.push('rgba(148, 163, 184, 0.35)')
  }

  return {
    labels,
    datasets: [
      {
        label: 'Watts (W)',
        data: values,
        backgroundColor: colors,
        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 56
      }
    ]
  }
})

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      backgroundColor: '#0f172a',
      titleColor: '#f8fafc',
      bodyColor: '#cbd5e1',
      borderColor: '#334155',
      borderWidth: 1,
      padding: 10,
      callbacks: {
        label: (ctx) => ` ${ctx.parsed.y} W`
      }
    }
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: '#94a3b8' }
    },
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(148, 163, 184, 0.15)' },
      ticks: {
        color: '#94a3b8',
        callback: (val) => `${val}W`
      }
    }
  }
}))
</script>

<template>
  <div class="h-64 w-full sm:h-72">
    <Bar :data="chartData" :options="chartOptions" />
  </div>
</template>
