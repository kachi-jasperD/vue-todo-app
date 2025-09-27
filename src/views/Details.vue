<template>
  <section class="p-6">
    <NavBar />
    <div class="max-w-2xl mx-auto bg-white p-4 rounded shadow mt-6">
      <div v-if="todo">
        <h2 class="text-2xl mb-2">{{ todo.text }}</h2>
        <div class="text-sm text-gray-600 mb-4">Created: {{ todo.createdAt }}</div>
        <p class="mb-4">
          Status:
          <span :class="todo.completed ? 'text-green-600' : 'text-red-600'">
            {{ todo.completed ? 'Completed' : 'Not Completed' }}
          </span>
        </p>

        <div class="flex gap-2">
          <button @click="toggleTodo" class="bg-blue-500 text-white px-4 py-2 rounded">
            {{ todo.completed ? 'Mark Uncompleted' : 'Mark Completed' }}
          </button>
          <button @click="goBack" class="px-4 py-2 border rounded">Back to list</button>
        </div>
      </div>

      <div v-else>
        <p>Todo not found.</p>
        <button @click="goBack" class="mt-4 px-4 py-2 border rounded">Back</button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NavBar from '@/components/NavBar.vue'

interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt?: string
  completedAt?: string
}

const route = useRoute()
const router = useRouter()
const todo = ref<Todo | null>(null)

onMounted(() => {
  const id = Number(route.params.id)
  const saved = localStorage.getItem('todos') || '[]'
  const list: Todo[] = JSON.parse(saved)
  const found = list.find((t) => t.id === id)
  if (found) {
    // clone to keep reactivity straightforward
    todo.value = { ...found }
  } else {
    todo.value = null
  }
})

function saveList(list: Todo[]) {
  localStorage.setItem('todos', JSON.stringify(list))
}

function toggleTodo() {
  if (!todo.value) return
  // update storage source of truth
  const saved = localStorage.getItem('todos') || '[]'
  let list: Todo[] = JSON.parse(saved)
  list = list.map((t) => {
    if (t.id === todo.value!.id) {
      const completed = !t.completed
      todo.value!.completed = completed
      todo.value!.completedAt = completed ? new Date().toISOString() : undefined
      return { ...t, ...todo.value! }
    }
    return t
  })
  saveList(list)
}

function goBack() {
  router.push('/todo')
}
</script>
