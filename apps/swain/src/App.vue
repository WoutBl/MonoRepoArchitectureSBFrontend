<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200 px-6 py-4">
      <h1 class="text-xl font-semibold text-gray-800">Swain Admin</h1>
    </header>
    <main class="p-6 space-y-4">
      <h2 class="text-lg font-medium text-gray-700">Admin Panel</h2>
      <div class="flex gap-3">
        <OrButton label="Manage Users" severity="primary" />
        <OrButton label="Settings" severity="secondary" outlined />
        <OrButton label="Delete All" severity="danger" />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { OrButton } from '@workspace/orianna'
</script>
