<template>
  <div class="p-6">
    <NavBar />
    <div v-if="todo" class="mt-6">
      <h1 class="text-2xl font-bold mb-2">{{ todo.title }}</h1>
      <p class="mb-4">
        Status:
        <span :class="todo.completed ? 'text-green-600' : 'text-red-600'">
          {{ todo.completed ? 'Completed' : 'Not Completed' }}
        </span>
      </p>
      <button
        @click="toggleTodo"
        class="bg-blue-500 text-white px-4 py-2 rounded mr-2"
      >
        {{ todo.completed ? 'Mark Uncompleted' : 'Mark Completed' }}
      </button>
      <router-link to="/todo" class="underline">Back to list</router-link>
    </div>
    <div v-else>
      <p>Todo not found.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import NavBar from '@/components/NavBar.vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const route = useRoute()
const router = useRouter()
const todo = ref<Todo | null>(null)

onMounted(() => {
  const saved = localStorage.getItem('todos')
  const todos: Todo[] = saved ? JSON.parse(saved) : []
  const found = todos.find(t => t.id === Number(route.params.id))
  if (found) {
    todo.value = found
  }
})

function toggleTodo() {
  if (!todo.value) return
  todo.value.completed = !todo.value.completed
  // Update storage
  const saved = localStorage.getItem('todos')
  let todos: Todo[] = saved ? JSON.parse(saved) : []
  todos = todos.map(t => (t.id === todo.value!.id ? todo.value! : t))
  localStorage.setItem('todos', JSON.stringify(todos))
}
</script>
