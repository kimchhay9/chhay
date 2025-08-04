<template>
  <div class="layout-wrapper">
    <AppSidebar />
    
    <div class="layout-main-container">
      <div class="layout-topbar">
        <button class="layout-menu-button" @click="toggleSidebar">
          <i class="pi pi-bars"></i>
        </button>
        <h2 >SMIS Dashboard</h2>
      </div>
      
      <div class="layout-main">
        <!-- This is where your page components will render -->
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'

const sidebarVisible = ref(false)

const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value
}
</script>

<style scoped>
.layout-wrapper {
  display: flex;
  min-height: 100vh;
  background-color: #f8f9fa;
}

.layout-main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.layout-topbar {
  display: flex;
  align-items: center;
  padding: 1rem 2rem;
  background: white;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  gap: 1rem;
}

.layout-menu-button {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  color: #495057;
}

.layout-menu-button:hover {
  background-color: #f8f9fa;
}

.layout-main {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  background-color: #ffffff;
  margin: 1rem;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

h2 {
  color: #495057;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
}
</style>