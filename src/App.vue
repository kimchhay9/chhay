<template>
  <div class="min-h-screen w-screen bg-slate-50 p-4 ">
    <StudentRegistration/>
    <router-view />
    
  </div>
</template>

<script setup>
</script>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import StudentRe from '@/components/StudentRegistration.vue'
import Dashboard from '@/components/Dashboard1.vue'

</script>

<style scoped>
/* Optional global styling */
</style>
