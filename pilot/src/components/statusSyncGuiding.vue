<template>
        <q-chip :color="statusColor" :outline="statusOutline" :icon="statusIcon" class="q-pa-md">
        {{statusLabel}}
      </q-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStatusStore } from 'src/stores/status'
import { useConfigStore } from 'stores/config';

const MAX_SYNC_INTERVAL_SEC = 60*5

const { t } = useI18n()
const p = useStatusStore()
const cfg = useConfigStore()

const valid = computed(() => p.sgstatus ? p.sgstatus[0] : 0)
const interval = computed(() => p.sgstatus ? p.sgstatus[1] : 0)
const last = computed(() => p.sgstatus ? p.sgstatus[2] : 0)
const isfirst = computed(() => ((interval.value??0)==0) && ((last.value??0) > 0))
const islate = computed(() => ((interval.value??0) > 0) && ((last.value??0) > (interval.value??0)*2))
const isnone = computed(() => (last.value??0) > MAX_SYNC_INTERVAL_SEC)
const isIdle = computed(() => valid.value==0 || !p.tracking)

const statusLabel = computed(() => 
  cfg.advanced_sync_guiding==false ? t('Disabled') :
                      isIdle.value ? t('Idle') :
                      isnone.value ? t('None for {n} min', { n: Math.floor((last.value??0)/60) }) :
                      islate.value ? t('Missed for {n}s', { n: last.value??0 }) :
                      isfirst.value ? t('Received {n}s ago', { n: last.value??0 }) :
               interval.value == 0 ? t('Enabled') :
                                     t('Every {n}s', { n: interval.value??0 })
)

const statusColor = computed(() =>
  cfg.advanced_sync_guiding==false ? "grey-8" :
                      isIdle.value  ? "primary" :
                      isnone.value ? "warning" :
                      islate.value ? "warning" :
                                     "positive"
)

const statusOutline = computed(() => (
  cfg.advanced_sync_guiding==false ? true :
                     isIdle.value  ? true :
                                    false

))

const statusIcon = computed(() =>  "mdi-sync")



</script>

<style scoped>

</style>
