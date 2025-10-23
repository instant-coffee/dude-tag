<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ tag: string }>()
const tagLabel = computed(() => {
  const upper = props.tag.toUpperCase()
  return upper.length > 10 ? upper.slice(0, 10) + '...' : upper
})

const emit = defineEmits<{ removeTag: [tag: string] }>()

const removeTag = () => {
  emit('removeTag', props.tag)
}

// choose a random background from theme variables per instance
const palette = ['--yellow', '--orange', '--red', '--magenta', '--violet', '--blue', '--cyan', '--green'] as const
const randomVar = palette[Math.floor(Math.random() * palette.length)]
const tagStyle = { background: `var(${randomVar})` }
</script>

<template>
  <div class="tag" :style="tagStyle">
    <p>{{ tagLabel }}</p>
    <button @click="removeTag">x</button>
  </div>
</template>

<style scoped>
.tag {
  display: flex;
  justify-content: space-between;
  margin: 4px;
  border-radius: 8px;
  max-width: 240px;
}
p {
  margin: 8px 24px;
  font-size: 16px;
  font-weight: bold;
}
button {
  background-color: var(--surface-3);
  color: var(--text-muted);
  font-size: 24px;
  border: none;
  padding: 0 16px;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}

button:hover {
  background-color: var(--surface-4);

}
</style>