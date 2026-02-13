<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white border-b border-gray-200 px-6 py-4">
      <h1 class="text-xl font-semibold text-gray-800">Magrathea</h1>
    </header>
    <main>
      <DashboardView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { DashboardView } from '@workspace/views'
</script>
