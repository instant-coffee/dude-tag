<script setup lang="ts">
import { ref } from 'vue'

const { hasTags } = defineProps<{ hasTags: boolean }>()
const emit = defineEmits<{ addTag: [tag: string], undo: [] }>()

const newTag = ref('')

const doAdd = () => {
  const val = newTag.value.trim()
  if (!val) return
  emit('addTag', val)
  newTag.value = ''
}

const undo = () => emit('undo')

</script>

<template>
  <div>
    <div class="tag-input-container">
      <input type="text" v-model="newTag" @keyup.enter="doAdd" @blur="doAdd"/>
      <button class="add-tag-button" @click="doAdd">Add Tag</button>
      <button v-if="hasTags" class="undo-button" @click="undo">Undo</button>
    </div>
  </div>
</template> 

<style scoped>
.tag-input-container {
  display: flex;
  padding: 24px 0;
  width: 75%
}

input {
  flex: 1;
  padding: 8px;
  margin-right: 8px;
}

.add-tag-button {
  background-color: var(--base1);
  color: var(--surface-3);
  width: 180px;
}

.undo-button {
  background-color: var(--orange);
  color: var(--surface-3);
  width: 80px;
  margin-left: 8px;
}
</style>
