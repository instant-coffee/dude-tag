<script setup lang="ts">
  import ContainerLabel from "../ContainerLabel.vue";
  import Tag from "./Tag.vue";

  const { tags } = defineProps<{ tags: string[] }>()
  const emit = defineEmits<{ removeTag: [tag: string] }>()
</script>

<template>
  <div>
    <ContainerLabel label="Tag Collection" />
    <div class="tag-list">
      <div v-for="tag in tags" :key="tag" class="tag">
        <Tag :tag="tag" @removeTag="emit('removeTag', tag)" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.tag-list {
  display: flex;
  flex-wrap: wrap;
  background-color: var(--base0);
  padding: 24px;
}
</style>
