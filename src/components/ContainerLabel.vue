<script setup lang="ts">
defineProps({
  label: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="container-label">
    <h1>{{ label }}</h1>
  </div>
</template>

<style scoped>
.container-label {
  display: flex;
  padding: 8px;
  margin-top: 8px;
  color: var(--base03);
  background: var(--base1);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
}

h1 {
  font-size: 16px;
}
</style>
