<template>
        <q-chip :color="statusColor" :outline="statusOutline" class="q-pa-md">
        <q-icon v-if="cfg.advanced_pec_worm" name="mdi-sine-wave" size="xs" class="q-mr-xs"/>
        <q-icon v-if="cfg.advanced_pec_drift" name="mdi-trending-up" size="xs" class="q-mr-xs"/>
        {{statusLabel}}
      </q-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStatusStore } from 'src/stores/status'
import { useConfigStore } from 'stores/config';

const { t } = useI18n()
const p = useStatusStore()
const cfg = useConfigStore()

function toNumber(x: unknown, fallback = 0): number {
  if (typeof x === 'number') return x
  if (typeof x === 'string') {
    const n = Number(x)
    return isNaN(n) ? fallback : n
  }
  return fallback
}

function fmt_r2(x: unknown, decimals:number=3): string {
  const n = toNumber(x)
  return (n == 0)  ? t('Idle') :
         (n == -1) ? t('Valid') :
         (n == -2) ? t('Warmup') :
         (n == -3) ? t('Adapt') :
         (n == -4) ? t('RMSE') :
         (n == -5) ? t('R² Low') :
                     t('R² {n}', { n: n.toFixed(decimals) })
}

function col_r2(r2ra: unknown, r2dec: unknown) {
  const v = Math.min(toNumber(r2ra), toNumber(r2dec))
  return v == 0 ? 'primary' : 
         v < 0 ? 'warning' :
         v > 0.5 ? 'positive' :
         'primary'
}

const isIdle = computed(() => (p.pec[2] == 0 && p.pec[3] == 0)  || !p.tracking)
const isWarmup = computed(() => (p.pec[2] == -2 && p.pec[3] == -2)  || !p.tracking)
const isOff = computed(() => !cfg.advanced_pec_drift && !cfg.advanced_pec_worm)
const statusLabel = computed(() =>  
                 isOff.value ? t('Disabled') : 
    !cfg.advanced_pec_drift  ? t('Worm Gear') :
                isIdle.value ? t('Idle') :
              isWarmup.value ? t('Warmup') :
                               `${fmt_r2(p.pec[2])} | ${fmt_r2(p.pec[3])}`
)

const statusColor = computed(() =>
                 isOff.value ? "grey-8" : 
    !cfg.advanced_pec_drift  ? "primary" :
                               col_r2(p.pec[2], p.pec[3])
)

const statusOutline = computed(() => 
                 isOff.value ? true :
    !cfg.advanced_pec_drift  ? false :
                isIdle.value ? true :
                               false
)



</script>

<style scoped>

</style>
