<template>
  <section class="flex h-full w-screen flex-col items-center justify-center p-6">
    <div class="max-w-md w-full">
      <div class="bg-white shadow rounded p-6">
        <h1 class="text-3xl mb-4">Login</h1>
        <div class="space-y-3">
          <input v-model="email" placeholder="Email" class="w-full border px-3 py-2 rounded" />
          <input v-model="password" type="password" placeholder="Password" class="w-full border px-3 py-2 rounded" />
          <div class="flex justify-end">
            <button @click="handleLogin" class="px-4 py-2 bg-blue-600 text-white rounded">Login</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

function handleLogin() {
  // very simple client-side "login" - in original project this posts to /api/auth/login
  if (email.value && password.value) {
    // store fake token
    localStorage.setItem('auth', JSON.stringify({ email: email.value }))
    router.push('/todo')
  } else {
    alert('enter credentials (any)')
  }
}
</script>

<style scoped></style>