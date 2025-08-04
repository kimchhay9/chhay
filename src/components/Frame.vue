<template>
  <div class="flex min-h-screen bg-gray-100">
    <!-- Sidebar -->
    <aside class="w-64 bg-white shadow-md">
      <div class="p-4 text-2xl font-bold border-b">TailAdmin</div>
      <nav class="p-4 space-y-2">
        <router-link to="/dashboard" class="block px-3 py-2 rounded hover:bg-blue-100">Dashboard</router-link>
        <router-link to="/student" class="block px-3 py-2 rounded hover:bg-blue-100">Students</router-link>
        <router-link to="/login" class="block px-3 py-2 rounded hover:bg-blue-100">Logout</router-link>
      </nav>
    </aside>

    <!-- Main content -->
    <div class="flex-1 p-6">
      <header class="mb-6 text-xl font-semibold text-gray-700">Admin Dashboard</header>
      <router-view />
    </div>
  </div>
</template>

<script setup></script>

<style scoped></style>
