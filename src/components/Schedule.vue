<template>
  <div class="p-6 bg-gradient-to-br from-blue-50 to-white min-h-screen">
    <!-- Header -->
    <div class="mb-6 bg-blue-400 text-white px-6 py-4 rounded-xl shadow flex justify-between items-center">
      <h2 class="text-2xl font-bold">📅 Weekly Schedule</h2>
      <p class="text-sm">Academic Year 2025</p>
    </div>

    <!-- Schedule Grid -->
    <div class="grid grid-cols-8 text-center text-sm font-semibold border rounded-xl overflow-hidden shadow-lg">
      <!-- Top Row: Day Headers -->
      <div class="bg-red-100 border-r p-2 text-left pl-3 text-gray-700">Time</div>
      <div
        v-for="(day, index) in days"
        :key="day"
        class="bg-blue-100 text-black p-2 border-r"
      >
        {{ day }}
      </div>

      <!-- Time Rows -->
      <template v-for="(slot, rowIndex) in timeSlots" :key="rowIndex">
        <!-- Time Column -->
        <div class="border-r border-b h-24 bg-slate-100 flex items-center justify-end pr-3 text-xs font-semibold text-gray-700">
          <span class="px-2 py-1 rounded bg-gray-300 hover:bg-gray-400 shadow-sm">
            {{ slot }}
          </span>
        </div>

        <!-- Special Break Row -->
        <template v-if="slot === '11 AM - 1 PM'">
          <div class="col-span-7 border-r border-b h-24 bg-red-100 flex items-center justify-center text-red-700 font-semibold text-sm">
            🍽️ Break Time
          </div>
        </template>

        <!-- Other Time Rows -->
        <template v-else>
          <div
            v-for="(day, colIndex) in days"
            :key="`${day}-${rowIndex}`"
            :class="['relative border-r border-b h-24', columnColors[colIndex]]"
          >
            <!-- Event content if exists -->
            <div
              v-for="(event, idx) in getEvents(day, slot)"
              :key="idx"
              :class="['absolute top-1 left-1 right-1 p-2 rounded text-xs text-white shadow', event.color]"
            >
              <strong>{{ event.title }}</strong><br />
              <span>{{ event.time }}</span>
            </div>
          </div>
        </template>
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const timeSlots = ['7 AM - 9 AM', '9 AM - 11 AM', '11 AM - 1 PM', '1 PM - 3 PM', '3 PM - 5 PM']

// Background colors per day (if you want full-column bg)
const columnColors = [
  'bg-blue-50',
  'bg-green-50',
  'bg-yellow-50',
  'bg-pink-50',
  'bg-purple-50',
  'bg-indigo-50',
  'bg-rose-50'
]

// Example class events
const classEvents = ref([
  { day: 'Monday', time: '7 AM - 9 AM', title: 'Math', color: 'bg-blue-500' },
  { day: 'Tuesday', time: '9 AM - 11 AM', title: 'English', color: 'bg-green-500' },
  { day: 'Wednesday', time: '1 PM - 3 PM', title: 'Science', color: 'bg-yellow-500' },
  { day: 'Thursday', time: '3 PM - 5 PM', title: 'History', color: 'bg-pink-500' },
  { day: 'Friday', time: '7 AM - 9 AM', title: 'Computer', color: 'bg-purple-500' },
  { day: 'Saturday', time: '1 PM - 3 PM', title: 'PE', color: 'bg-indigo-500' },
])

// Filter events for each cell
const getEvents = (day, time) => {
  return classEvents.value.filter(event => event.day === day && event.time === time)
}
</script>

<style scoped>
/* Optional: Add transitions or hover effects */
</style>
