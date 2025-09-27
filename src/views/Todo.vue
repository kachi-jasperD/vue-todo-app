<template>
  <div class="p-6">
    <NavBar />
    <h1 class="text-2xl font-bold mb-4">Your Todos</h1>
    <AddTodo @add="addTodo" />
    <TodoList
      :todos="todos"
      @toggle="toggleTodo"
      @delete="deleteTodo"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import AddTodo from '@/components/AddTodo.vue'
import TodoList from '@/components/TodoList.vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const todos = ref<Todo[]>([])

onMounted(() => {
  const saved = localStorage.getItem('todos')
  todos.value = saved ? JSON.parse(saved) : []
})

function addTodo(title: string) {
  const todo: Todo = {
    id: Date.now(),
    title,
    completed: false,
  }
  todos.value.push(todo)
  localStorage.setItem('todos', JSON.stringify(todos.value))
}

function toggleTodo(id: number) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
    localStorage.setItem('todos', JSON.stringify(todos.value))
  }
}

function deleteTodo(id: number) {
  todos.value = todos.value.filter(t => t.id !== id)
  localStorage.setItem('todos', JSON.stringify(todos.value))
}
</script>
