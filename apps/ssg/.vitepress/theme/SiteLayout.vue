<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import CustomToolbar from '../components/CustomToolbar.vue'
import CompactAndroidToolbar from '../components/CompactAndroidToolbar.vue'
import { nativeBridgeActive } from '../lib/nativeBridge'

const { frontmatter } = useData()
const isAndroidCompact = computed(() => frontmatter.value.shell === 'android-compact')

const layoutTopHeight = computed(() => {
  if (!isAndroidCompact.value) return undefined
  return { '--vp-layout-top-height': nativeBridgeActive.value ? '0px' : '44px' }
})
</script>

<template>
  <div data-layout-root :style="layoutTopHeight">
    <DefaultTheme.Layout>
      <template #layout-top>
        <CompactAndroidToolbar v-if="isAndroidCompact" />
        <CustomToolbar v-else />
      </template>
    </DefaultTheme.Layout>
  </div>
</template>
