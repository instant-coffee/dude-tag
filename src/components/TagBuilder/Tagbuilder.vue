
<script setup lang="ts">
  import TagInputBar from "./TagInputBar.vue";
  import TagLister from "./TagLister.vue";
  import { ref } from "vue";

  const tags = ref<string[]>([]);

  const emit = defineEmits<{ addTag: [tag: string] }>()

  const addTag = (tag: string) => {
    tags.value.push(tag)
    emit('addTag', tag)
  }

  const removeTag = (tag: string) => {
    tags.value = tags.value.filter((t) => t !== tag)
  }

  const undoLast = () => {
    if (tags.value.length > 0) tags.value.pop()
  }
</script>

<template>
  <div>
    <h1>Tag Builder</h1>
    <div class="tag-builder-container">
      <TagInputBar :hasTags="tags.length > 0" @addTag="addTag" @undo="undoLast"/>
      <TagLister :tags="tags" @removeTag="removeTag"/>
    </div>

  </div>
</template>

<style scoped>
.tag-builder-container {
  display: flex;
  flex-direction: column;
  margin: 24px;
  padding: 24px 48px;
  border: 1px solid var(--border);
  border-radius: 8px;
  width: 50vw;
}
</style>
