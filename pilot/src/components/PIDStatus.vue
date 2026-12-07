<template>
        <q-chip :color="statusColor" :outline="statusOutline" :icon="statusIcon" class="q-pa-md">
        {{statusLabel}}
        <q-circular-progress v-if="long_cmd" :value="progress" :thickness="0.4" size="25px" color="white" track-color="green-10" class="q-ml-md"/>
      </q-chip>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStatusStore } from 'src/stores/status'

const { t } = useI18n()
const p = useStatusStore()

const long_cmd = computed(() => p.gotoing || p.rotating || p.pidmode=='HOMING' || p.pidmode=='PARKING' )

const progress = computed(() => {
  const [x,y,z] = p.errsig as [number, number, number] 
  const magnitude = Math.max(Math.abs(x), Math.abs(y), Math.abs(z))
  const log = Math.log(magnitude)
  const tollerance = p.tracking ? p.pidKc/60/20 : p.pidKc/60
  const min = Math.log(tollerance)
  const max = Math.log(15)
  const raw = (log - min) / (max - min) * 100
  return 100 - Math.min(100, Math.max(0, raw))
})

const statusLabel = computed(() => 
  p.pidmode=='PRESETUP' ? t('PreSetup') :
  p.pidmode=='LIMIT' ? t('Limit') :
  p.pidmode=='HOMING' ? t('Homing') :
  p.pidmode=='PARKING' ? t('Parking') :
  p.pidmode=='FLIP CW' ? t('Flip CW') :
  p.pidmode=='FLIP CCW' ? t('Flip CCW') :
  p.pidmode=='UNWIND' ? t('Unwind') :
  p.athome ? t('At Home') : 
  p.atpark ? t('Parked') : 
  p.gotoing ? t('Gotoing') : 
  p.slewing ? t('Slewing') :
  p.rotating ? t('Rotating') :
  p.ispulseguiding ? t('Guiding') :
  p.tracking  ? trackingStatusLabel.value : 
  p.pidglock  ? t('Gimbal') : 
               t('Idle')
)


const trackingStatusLabel = computed(() => {
  const [isTracking, az, alt] = p.orbitalstatus;
  const azText = az !== undefined ? `${Math.round(az)}°` : '—';
  const altText = alt !== undefined ? `${Math.round(alt)}°` : '—';
  return isTracking === 1
    ? t('{rate} (Az {az} Alt {alt})', { rate: trackingLabel.value, az: azText, alt: altText })
    : trackingLabel.value;
});



const trackingLabel = computed(() =>
  p.trackingrate==0 ? t('Sidereal') : 
  p.trackingrate==1 ? t('Lunar') : 
  p.trackingrate==2 ? t('Solar') : 
  p.trackingrate==3 && p.trackingname ? p.trackingname : 
                      t('Custom') 
)

const isIdle = computed(() =>
  !(p.pidmode=='PRESETUP' || p.pidmode=='LIMIT' || p.pidmode=='HOMING' || p.pidmode=='PARKING' ||
    p.pidmode=='FLIP CW' || p.pidmode=='FLIP CCW' || p.pidmode=='UNWIND' ||
    p.athome || p.atpark || p.gotoing || p.slewing || p.rotating || p.ispulseguiding ||
    p.tracking || p.pidglock)
)

const statusColor = computed(() =>
  p.pidmode=='PRESETUP' ? "negative" :
  p.pidmode=='LIMIT' ? "negative" : 
  p.orbitalstatus[0] == 1 && p.pidmode == 'TRACK' ? "warning" : 
  isIdle.value ? "primary" :
  "positive"
)

// Outline used to compare English statusLabel; keep same branches without translated text.
const statusOutline = computed(() => {
  if (p.pidmode=='PRESETUP' || p.pidmode=='LIMIT' || p.pidmode=='HOMING' || p.pidmode=='PARKING' ||
      p.pidmode=='FLIP CW' || p.pidmode=='FLIP CCW' || p.pidmode=='UNWIND') return false
  if (p.athome) return true
  if (p.atpark || p.gotoing || p.slewing || p.rotating || p.ispulseguiding || p.tracking) return false
  if (p.pidglock) return true
  return true // Idle
})

const statusIcon = computed(() => 
  p.pidmode=='PRESETUP' ? "mdi-cellphone-cog" :
  p.pidmode=='LIMIT' ? "mdi-alert" :
  p.pidmode=='HOMING' ? "mdi-home-outline" :
  p.pidmode=='PARKING' ? "mdi-alpha-p" :
  p.pidmode=='FLIP CW' ? "mdi-rotate-360" :
  p.pidmode=='FLIP CCW' ? "mdi-rotate-360" :
  p.pidmode=='UNWIND' ? "mdi-rotate-360" :
  p.pidglock  ? "mdi-lock" : 
  p.atpark ? "mdi-parking" : 
  p.athome ? "mdi-home" : 
  p.gotoing ? "mdi-move-resize-variant" : 
  p.slewing ? "mdi-cursor-move" :
  p.rotating ? "mdi-restore" :
  p.ispulseguiding ? "mdi-pulse" :
  p.tracking ? "mdi-star-shooting-outline" : 
               "mdi-sleep"
)



</script>

<style scoped>

</style>
