import { ref } from 'vue'

/**
 * Shared reactive flag: true when the native client's JS bridge is active
 * and the web toolbar should be hidden.
 *
 * Set by CompactAndroidToolbar.vue on mount after detecting `window.bcs`.
 * Read by SiteLayout.vue to adjust `--vp-layout-top-height`.
 */
export const nativeBridgeActive = ref(false)
