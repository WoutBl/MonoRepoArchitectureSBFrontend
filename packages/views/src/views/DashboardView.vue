<template>
  <div class="p-6 space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard View</h1>
      <OrButton label="Create New" severity="primary" />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div v-for="stat in stats" :key="stat.title" class="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <p class="text-sm text-gray-500">{{ stat.title }}</p>
        <p class="mt-1 text-3xl font-semibold text-gray-900">{{ stat.value }}</p>
      </div>
    </div>

    <div class="flex gap-3">
      <OrButton label="Export" severity="secondary" outlined />
      <OrButton label="Refresh" severity="success" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { OrButton } from '@workspace/orianna'
import { ref } from 'vue'

interface Stat {
  title: string
  value: string
}

const stats = ref<Stat[]>([
  { title: 'Total Users', value: '1,234' },
  { title: 'Active Sessions', value: '567' },
  { title: 'Revenue', value: '$12,345' },
])
</script>
