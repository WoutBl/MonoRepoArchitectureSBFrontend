import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: string
  name: string
  email: string
}

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const isAuthenticated = computed<boolean>(() => user.value !== null)

  function login(userData: User): void {
    user.value = userData
  }

  function logout(): void {
    user.value = null
  }

  return {
    user,
    isAuthenticated,
    login,
    logout,
  }
})
