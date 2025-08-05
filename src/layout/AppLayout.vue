<template>
  <div class="layout-wrapper">
    <!-- Sidebar -->
    <AppSidebar v-show="sidebarVisible" />

    <!-- Main container -->
    <div class="layout-main-container">
      <!-- Topbar -->
      <div class="layout-topbar">
        <div class="left-topbar">
          <button class="layout-menu-button" @click="toggleSidebar">
            <i class="pi pi-bars"></i>
          </button>
          <h2>EFISMIS</h2>
        </div>

        <div class="right-topbar">
          <!-- Notification Icon -->
          <div class="notification-section" @click="toggleNotificationDropdown">
            <i class="pi pi-bell"></i>
            <div v-if="notificationDropdownVisible" class="notification-dropdown">
              <ul>
                <li>No new notifications</li>
              </ul>
            </div>
          </div>

          <!-- Profile -->
          <div class="profile-section" @click="toggleProfileDropdown">
            <img src="https://i.pravatar.cc/40" alt="User Avatar" class="profile-avatar" />

            <div v-if="profileDropdownVisible" class="profile-dropdown">
              <ul>
                <li><RouterLink to="profile">Profile</RouterLink></li>
                <li><a href="#">Settings</a></li>
                <li><a href="#">Logout</a></li>
              </ul>
            </div>
            

          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="layout-main">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppSidebar from '@/components/AppSidebar.vue'

const sidebarVisible = ref(true)
const profileDropdownVisible = ref(false)
const notificationDropdownVisible = ref(false)

const toggleSidebar = () => {
  sidebarVisible.value = !sidebarVisible.value
}

const toggleProfileDropdown = () => {
  profileDropdownVisible.value = !profileDropdownVisible.value
  notificationDropdownVisible.value = false
}

const toggleNotificationDropdown = () => {
  notificationDropdownVisible.value = !notificationDropdownVisible.value
  profileDropdownVisible.value = false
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
  justify-content: space-between;
  padding: 1rem 2rem;
  background: white;
  border-bottom: 1px solid #dee2e6;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.left-topbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.right-topbar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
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

/* Profile Styles */
.profile-section {
  position: relative;
  cursor: pointer;
}

.profile-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.profile-dropdown {
  position: absolute;
  top: 3.5rem;
  right: 0;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 6px;
  overflow: hidden;
  z-index: 1000;
  min-width: 150px;
}

.profile-dropdown ul,
.notification-dropdown ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.profile-dropdown li,
.notification-dropdown li {
  border-bottom: 1px solid #eee;
}

.profile-dropdown li a,
.notification-dropdown li {
  display: block;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: #333;
  transition: background 0.2s;
}

.profile-dropdown li a:hover,
.notification-dropdown li:hover {
  background-color: #f1f1f1;
}

/* Notification Styles */
.notification-section {
  position: relative;
  cursor: pointer;
  font-size: 1.2rem;
  color: #495057;
}

.notification-dropdown {
  position: absolute;
  top: 2.5rem;
  right: 0;
  background-color: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 6px;
  overflow: hidden;
  z-index: 1000;
  min-width: 200px;
}
</style>
