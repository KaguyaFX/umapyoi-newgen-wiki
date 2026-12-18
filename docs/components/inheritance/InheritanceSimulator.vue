<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useData } from 'vitepress'
import { mountCalculator } from './calculator.js'
import layout from './layout.html?raw'
import css from './calculator.css?raw'

const { lang } = useData()
const host = ref(null)
const english = () => lang.value.startsWith('en')
let app

onMounted(() => {
  // Keep the calculator's styles and element IDs local to this component.
  const root = host.value.shadowRoot || host.value.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = css
  root.innerHTML = layout
  root.prepend(style)
  app = mountCalculator(root, english())
})
watch(lang, () => app?.language(english()))
onBeforeUnmount(() => app?.dispose())
</script>

<template>
  <div ref="host" class="inheritance-simulator"></div>
</template>

<style>
.inheritance-page .content-container { max-width: 1200px; }
.inheritance-simulator { margin-top: 1rem; min-width: 0; }
</style>
