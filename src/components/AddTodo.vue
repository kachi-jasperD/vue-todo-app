<template>
  <div class="flex gap-2 mb-4">
    <input v-model="newTitle" placeholder="New todo..." class="border p-2 flex-1 rounded" />
    <button @click="handleAdd" class="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{(e:'add', title:string):void}>()

const newTitle = ref('')

function handleAdd() {
  if (newTitle.value.trim() === '') return
  emit('add', newTitle.value)
  newTitle.value = ''
}
</script>
