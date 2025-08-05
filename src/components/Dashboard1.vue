<!-- src/layouts/Frame.vue -->
<template>
  <div class="min-h-screen flex bg-slate-100">
    
    <aside class="w-64 bg-white shadow-md">
      <div class="p-4 font-bold text-xl border-b">MyApp</div>
      <nav class="p-4 space-y-2">
        
        <router-link
          to="/timetable"
          class="block px-3 py-2 rounded hover:bg-blue-100"
        >
          Timetable
        </router-link>
        <router-link
          to="/student"
          class="block px-3 py-2 rounded hover:bg-blue-100"
        >
          Student Registration
        </router-link>
        <router-link
          to="/Viewscores"
          class="block px-3 py-2 rounded hover:bg-blue-100"
        >
          Viewscores
        </router-link>
      </nav>
    </aside>

     
    <!-- <div class="flex-1 p-6">
      < Topbar (optional) >
       <header class="mb-4">
        <h1 class="text-2xl font-bold text-gray-700">Admin Dashboard</h1>
      </header> -->

      <!-- Routed content goes here -->
      <router-view />
    </div> 
  
</template>

<script setup>
</script>

<style scoped>
/* Add styles if needed */
</style>
