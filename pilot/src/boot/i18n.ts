// boot/i18n.ts — vue-i18n + Quasar lang; packs from driver/locales/ next to config.toml
import { watch } from 'vue'
import { Quasar } from 'quasar'
import i18n, { loadAndApplyLocale } from 'src/i18n'
import { useConfigStore } from 'stores/config'
import { useCatalogStore } from 'stores/catalog'

export default ({ app }: { app: { use: (plugin: unknown) => void } }) => {
  app.use(i18n)
  void loadAndApplyLocale('', Quasar)

  const cfg = useConfigStore()
  watch(
    () => cfg.language,
    (lang, prev) => {
      void (async () => {
        await loadAndApplyLocale(lang, Quasar)
        // Reload DSO catalog when language actually changes ('' → zh-CN after ConfigFetch).
        if (prev === undefined || prev === lang) return
        try {
          await useCatalogStore().catalogFetch()
        } catch {
          /* catalog store may be unused on this page */
        }
      })()
    },
    { immediate: true },
  )
}
