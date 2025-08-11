<template>
  <div class="sidebar">
    <!-- HOME Section -->
    <div class="sidebar-section">
      <h3 class="section-title">HOME</h3>
      <ul class="nav-list">
        <li class="nav-item">
          <router-link to="/dashboard" class="nav-link" active-class="active">
            <i class="pi pi-home nav-icon"></i>
            <span>Dashboard</span>
          </router-link>
        </li>
        
        <li class="nav-item">
    <router-link to="/timetable" class="nav-link" active-class="active">
      <i class="pi pi-clock nav-icon"></i>
      <span>Timetable</span>
    </router-link>
        </li>
       <li class="nav-item">
    <router-link to="/choosecourse" class="nav-link" active-class="active">
      <i class="pi pi-book nav-icon"></i>
      <span>ChooseCourse</span>
    </router-link>
  </li>
        <li class="nav-item">
          <router-link to="/Viewscores" class="nav-link" active-class="active">
            <i class="pi  pi-clipboard nav-icon "></i>
            <span>Viewscores</span>
          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/student" class="nav-link" active-class="active">
            <i class="pi pi-users nav-icon"></i>
            <span>Student</span>

          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/schedule" class="nav-link" active-class="active">
            <i class="pi pi-calendar nav-icon"></i>
            <span>Schedule</span>

          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/enrollmentthanks" class="nav-link" active-class="active">
            <i class="pi pi-users nav-icon"></i>
            <span>EnrollmentThanks</span>

          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/profile" class="nav-link" active-class="active">
            <i class="pi pi-user nav-icon"></i>
            <span>Profile</span>

          </router-link>
        </li>
        <li class="nav-item">
          <router-link to="/login" class="nav-link" active-class="active">
            <i class="pi pi-globe nav-icon"></i>
            <span>Login</span>
          </router-link>
        </li>
      </ul>
      
    </div>

    <!-- UI COMPONENTS Section
    <div class="sidebar-section">
      <h3 class="section-title">UI COMPONENTS</h3>
      <ul class="nav-list">
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-table nav-icon"></i>
            <span>Form Layout</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-check-square nav-icon"></i>
            <span>Input</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-mobile nav-icon"></i>
            <span>Button</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-th-large nav-icon"></i>
            <span>Table</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-list nav-icon"></i>
            <span>List</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-share-alt nav-icon"></i>
            <span>Tree</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-tablet nav-icon"></i>
            <span>Panel</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-clone nav-icon"></i>
            <span>Overlay</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-image nav-icon"></i>
            <span>Media</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-bars nav-icon"></i>
            <span>Menu</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-comment nav-icon"></i>
            <span>Message</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-file nav-icon"></i>
            <span>File</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-chart-bar nav-icon"></i>
            <span>Chart</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-calendar nav-icon"></i>
            <span>Timeline</span>
          </a>
        </li>
        <li class="nav-item">
          <a href="#" class="nav-link">
            <i class="pi pi-circle nav-icon"></i>
            <span>Misc</span>
          </a>
        </li>
      </ul>
    </div> -->

    <!-- PAGES Section -->
   
  </div>
</template>

<script setup>
// Component logic here if needed
</script>

<style scoped>
.sidebar {
  width: 280px;
  height: 100vh;
  background-color: #f8f9fa;
  padding: 20px 0;
  overflow-y: auto;
  border-right: 1px solid #e9ecef;
}

.sidebar-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 11px;
  font-weight: 600;
  color: #6c757d;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 15px 20px;
  padding: 0;
}

.nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-item {
  margin: 0;
}

.nav-link {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: #495057;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  position: relative;
}

.nav-link:hover {
  background-color: #e9ecef;
  color: #212529;
}

.nav-link.active {
  background-color: #e8f5e8;
  color: #28a745;
  border-right: 3px solid #28a745;
}

.nav-icon {
  width: 16px;
  height: 16px;
  margin-right: 12px;
  font-size: 16px;
  color: inherit;
}

.nav-link span {
  flex: 1;
}

/* Scrollbar styling */
.sidebar::-webkit-scrollbar {
  width: 4px;
}

.sidebar::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar::-webkit-scrollbar-thumb {
  background: #dee2e6;
  border-radius: 2px;
}

.sidebar::-webkit-scrollbar-thumb:hover {
  background: #adb5bd;
}

/* Responsive design */
@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    height: auto;
    position: fixed;
    top: 0;
    left: -100%;
    z-index: 1000;
    transition: left 0.3s ease;
  }
  
  .sidebar.active {
    left: 0;
  }
}
</style>
