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

const { t } = useI18n()
const p = useStatusStore()
const cfg = useConfigStore()

const mpaerror = computed(() => p.mpastatus ? p.mpastatus[1] : 0)
const mpacount = computed(() => p.mpastatus ? p.mpastatus[0] : 0)
const statusLabel = computed(() => 
  cfg.advanced_alignment==false ? t('Single') :
  mpacount.value==0 ? t('add points') :
  mpacount.value==1 ? t('1 point') :
  mpacount.value==2 ? t('2 points') :
  (mpaerror.value ?? 0) > 5 ? t('{n}° Residual', { n: mpaerror.value?.toFixed(1) }) :
                      t('{n} points', { n: mpacount.value })
)

const statusColor = computed(() =>
  cfg.advanced_alignment==false ? "primary" :
  (mpacount.value ?? 0) < 3  ? "warning" :
  (mpaerror.value ?? 0) > 5  ? "warning" :
  "positive"
)

const statusOutline = computed(() => (
  cfg.advanced_alignment==false
))

const statusIcon = computed(() => 
  cfg.advanced_alignment==false ? "mdi-star" :
  (mpaerror.value ?? 0) > 5 ? "mdi-alert" :
  "mdi-globe-model"
)



</script>

<style scoped>

</style>
