<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-white p-6">
    <div class="bg-white rounded-2xl shadow-md p-6 max-w-6xl mx-auto">
      <!-- Header -->
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-black-700">Available Courses</h2>

        <!-- Tabs -->
        <div class="flex space-x-2">
          <button
            @click="activeTab = 'all'"
            :class="activeTab === 'all' ? activeClass : inactiveClass"
          >
            All
          </button>
          <button
            @click="activeTab = 'short'"
            :class="activeTab === 'short' ? activeClass : inactiveClass"
          >
            Short Courses
          </button>
          <button
            @click="activeTab = 'professional'"
            :class="activeTab === 'professional' ? activeClass : inactiveClass"
          >
            Professional Courses
          </button>
        </div>
      </div>

      <!-- Course List -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="course in filteredCourses"
          :key="course.id"
          @click="selectCourse(course)"
          :class="[ 
            'cursor-pointer p-4 rounded-xl shadow-sm border transition-all duration-200',
            selectedCourse?.id === course.id
              ? 'bg-blue-100 border-blue-400'
              : 'bg-gray-100 hover:bg-gray-200 border-gray-200'
          ]"
        >
          <h3 class="text-lg font-semibold text-blue-900">{{ course.name }}</h3>
          <p class="text-sm text-blue-800">Duration: {{ course.duration }}</p>
          <p class="text-sm text-blue-800">Instructor: {{ course.instructor }}</p>
          <p class="text-sm text-green-600">Fee: ${{ course.fee }}</p>
         
          <router-link to="enrollmentthanks">
 <button
            class="mt-3 px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
            @click.stop="chooseCourse(course)"
          >
          
            Choose Course
          </button>
          </router-link>
        </div>
      </div>

      <!-- Selected Course Display -->
      <div
        v-if="selectedCourse"
        class="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200"
      >
        <h3 class="text-xl font-semibold text-blue-700 mb-2">You selected:</h3>
        <p><strong>Course:</strong> {{ selectedCourse.name }}</p>
        <p><strong>Duration:</strong> {{ selectedCourse.duration }}</p>
        <p><strong>Instructor:</strong> {{ selectedCourse.instructor }}</p>
        <p><strong>Fee:</strong> ${{ selectedCourse.fee }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Active tab: 'all', 'short', or 'professional'
const activeTab = ref('all')

// Currently selected course
const selectedCourse = ref(null)

// All course data
const allCourses = ref([
  {
    id: 1,
    type: 'short',
    name: 'Intro to Web Design',
    duration: '2 weeks',
    instructor: 'Mr. Vannak',
    fee: 50,
  },
  {
    id: 2,
    type: 'short',
    name: 'Excel for Beginners',
    duration: '1 week',
    instructor: 'Ms. Dara',
    fee: 30,
  },
  {
    id: 3,
    type: 'professional',
    name: 'Full Stack Web Development',
    duration: '3 months',
    instructor: 'Mr. Piseth',
    fee: 300,
  },
  {
    id: 4,
    type: 'professional',
    name: 'Data Science Bootcamp',
    duration: '4 months',
    instructor: 'Dr. Chenda',
    fee: 500,
  },
])

// Filter courses based on active tab
const filteredCourses = computed(() => {
  if (activeTab.value === 'all') return allCourses.value
  return allCourses.value.filter(course => course.type === activeTab.value)
})

// Select course
const selectCourse = (course) => {
  selectedCourse.value = course
}

// Handle choose button
const chooseCourse = (course) => {
  alert(`You have chosen: ${course.name}`)
}

// Button styles
const activeClass = 'bg-blue-600 text-white px-4 py-2 rounded'
const inactiveClass = 'bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200'
</script>
