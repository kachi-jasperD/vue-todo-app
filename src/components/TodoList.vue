<template>
  <ul class="space-y-2">
    <li
      v-for="todo in todos"
      :key="todo.id"
      class="flex items-center justify-between border-b pb-2"
    >
      <div class="flex items-center gap-2 flex-1">
        <input
          type="checkbox"
          v-model="todo.completed"
          @change="emit('toggle', todo.id)"
        />
        <router-link
          :to="`/todo/details/${todo.id}`"
          class="cursor-pointer flex-1"
          :class="{ 'line-through text-gray-500': todo.completed }"
        >
          {{ todo.title }}
        </router-link>
      </div>

      <div class="flex gap-2">
        <button
          v-if="editingId !== todo.id"
          @click="startEditing(todo)"
          class="text-blue-500 hover:underline"
        >
          Edit
        </button>

        <div v-else class="flex gap-1">
          <input
            v-model="editTitle"
            class="border px-2 py-1 rounded"
            @keyup.enter="saveEdit(todo.id)"
          />
          <button @click="saveEdit(todo.id)" class="text-green-600">Save</button>
          <button @click="cancelEdit" class="text-gray-500">Cancel</button>
        </div>

        <button @click="emit('delete', todo.id)" class="text-red-500 hover:underline">
          Delete
        </button>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const props = defineProps<{ todos: Todo[] }>()
const emit = defineEmits<{
  (e: 'toggle', id: number): void
  (e: 'delete', id: number): void
  (e: 'edit', id: number, title: string): void
}>()

const editingId = ref<number | null>(null)
const editTitle = ref('')

function startEditing(todo: Todo) {
  editingId.value = todo.id
  editTitle.value = todo.title
}

function cancelEdit() {
  editingId.value = null
  editTitle.value = ''
}

function saveEdit(id: number) {
  if (!editTitle.value.trim()) return
  emit('edit', id, editTitle.value)
  cancelEdit()
}
</script>
