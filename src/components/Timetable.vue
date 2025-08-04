<template>
  <div  class=" w-full bg-gradient-to-br from-gray-50 to-gray-100">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <CalendarIcon class="h-6 w-6 text-blue-600" />
            <h1 class="text-2xl font-bold text-gray-900 ">Weekly Timetable</h1>
          </div>
        </div>
        <div class="flex items-center space-x-4">
          <select 
            v-model="selectedWeek" 
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white hover:border-gray-400"
          >
            <option value="Current Week">Current Week</option>
            <option value="Next Week">Next Week</option>
            <option value="Previous Week">Previous Week</option>
          </select>
          <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-0.5">
            Add Event
          </button>
        </div>
      </div>
    </div>

    <div class="p-6">
      <!-- Filters -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 hover:shadow-md transition-shadow duration-200">
        <div class="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
          <h2 class="text-lg font-semibold text-gray-900 flex items-center">
            <SearchIcon class="h-5 w-5 mr-2 text-gray-600" />
            Filters
          </h2>
        </div>
        <div class="p-6">
          <div class="flex flex-wrap gap-4">
            <div class="flex-1 min-w-64">
              <div class="relative">
                <SearchIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  v-model="searchTerm"
                  type="text"
                  placeholder="Search events..."
                  class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-400"
                />
              </div>
            </div>
            <select 
              v-model="selectedDay" 
              class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white hover:border-gray-400"
            >
              <option value="All Days">All Days</option>
              <option v-for="day in days" :key="day" :value="day">{{ day }}</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Timetable Grid -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
        <div class="overflow-x-auto">
          <div class="grid grid-cols-8 min-w-full">
            <!-- Time column header -->
            <div class="bg-gradient-to-r from-gray-50 to-gray-100 border-r border-b border-gray-200 p-4 font-semibold text-center text-gray-700 sticky left-0 z-10">
              Time
            </div>

            <!-- Day headers -->
            <div 
              v-for="day in days" 
              :key="day" 
              class="bg-gradient-to-r from-gray-50 to-gray-100 border-r border-b border-gray-200 p-4 font-semibold text-center text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              {{ day }}
            </div>

            <!-- Time slots and events -->
            <template v-for="time in timeSlots" :key="time">
              <!-- Time slot -->
              <div class="border-r border-b border-gray-200 p-4 text-center text-sm font-medium text-gray-600 bg-gray-50 sticky left-0 z-10 hover:bg-gray-100 transition-colors duration-200">
                {{ time }}
              </div>

              <!-- Day columns -->
              <div 
                v-for="day in days" 
                :key="`${day}-${time}`" 
                class="border-r border-b border-gray-200 p-2 min-h-16 relative hover:bg-gray-50 transition-colors duration-200"
              >
                <div 
                  v-if="getEventAtTime(day, time)"
                  :class="[
                    'p-2 rounded-lg border text-xs shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer',
                    getTypeColor(getEventAtTime(day, time).type)
                  ]"
                  :style="getEventStyle(getEventAtTime(day, time))"
                >
                  <div class="font-semibold mb-1">{{ getEventAtTime(day, time).title }}</div>
                  <div class="flex items-center text-xs opacity-75 mb-1">
                    <ClockIcon class="h-3 w-3 mr-1" />
                    {{ getEventAtTime(day, time).time }} ({{ getEventAtTime(day, time).duration }}h)
                  </div>
                  <div class="flex items-center text-xs opacity-75">
                    <MapPinIcon class="h-3 w-3 mr-1" />
                    {{ getEventAtTime(day, time).location }}
                  </div>
                  <span class="inline-block mt-1 px-2 py-1 text-xs border rounded-full bg-white bg-opacity-50">
                    {{ getEventAtTime(day, time).type }}
                  </span>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>

      <!-- Summary Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Total Events</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalEvents }}</p>
            </div>
            <div class="p-3 bg-blue-100 rounded-full">
              <CalendarIcon class="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Total Hours</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalHours }}h</p>
            </div>
            <div class="p-3 bg-green-100 rounded-full">
              <ClockIcon class="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Meetings</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalMeetings }}</p>
            </div>
            <div class="p-3 bg-purple-100 rounded-full">
              <UserIcon class="h-8 w-8 text-purple-600" />
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 transform hover:-translate-y-1">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600 font-medium">Busy Days</p>
              <p class="text-2xl font-bold text-gray-900">{{ busyDays }}</p>
            </div>
            <div class="p-3 bg-orange-100 rounded-full">
              <MapPinIcon class="h-8 w-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Calendar, Search, Clock, MapPin, User } from 'lucide-vue-next'
// import AppTopbar from './AppTopbar.vue'

// Use the correct icon names
const CalendarIcon = Calendar;
const SearchIcon = Search;
const ClockIcon = Clock;
const MapPinIcon = MapPin;
const UserIcon = User;

const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"]
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

const selectedWeek = ref("Current Week")
const searchTerm = ref("")
const selectedDay = ref("All Days")

const sampleSchedule = {
  Monday: [
    { time: "09:00", title: "Team Standup", type: "meeting", location: "Conference Room A", duration: 1 },
    { time: "10:00", title: "Project Review", type: "review", location: "Room B", duration: 2 },
    { time: "14:00", title: "Client Call", type: "call", location: "Online", duration: 1 },
  ],
  Tuesday: [
    { time: "09:00", title: "Design Workshop", type: "workshop", location: "Studio", duration: 3 },
    { time: "15:00", title: "Code Review", type: "review", location: "Dev Room", duration: 1 },
  ],
  Wednesday: [
    { time: "10:00", title: "Sprint Planning", type: "planning", location: "Conference Room A", duration: 2 },
    { time: "16:00", title: "1:1 Meeting", type: "meeting", location: "Office", duration: 1 },
  ],
  Thursday: [
    { time: "09:00", title: "Training Session", type: "training", location: "Training Room", duration: 2 },
    { time: "13:00", title: "Lunch & Learn", type: "learning", location: "Cafeteria", duration: 1 },
    { time: "15:00", title: "Product Demo", type: "demo", location: "Main Hall", duration: 1 },
  ],
  Friday: [
    { time: "09:00", title: "Weekly Retrospective", type: "meeting", location: "Conference Room B", duration: 1 },
    { time: "11:00", title: "Client Presentation", type: "presentation", location: "Boardroom", duration: 2 },
  ],
  Saturday: [],
  Sunday: [],
}

const getTypeColor = (type) => {
  const colors = {
    meeting: "bg-blue-50 text-blue-900 border-blue-200 hover:bg-blue-100",
    review: "bg-green-50 text-green-900 border-green-200 hover:bg-green-100",
    call: "bg-purple-50 text-purple-900 border-purple-200 hover:bg-purple-100",
    workshop: "bg-orange-50 text-orange-900 border-orange-200 hover:bg-orange-100",
    planning: "bg-indigo-50 text-indigo-900 border-indigo-200 hover:bg-indigo-100",
    training: "bg-yellow-50 text-yellow-900 border-yellow-200 hover:bg-yellow-100",
    learning: "bg-pink-50 text-pink-900 border-pink-200 hover:bg-pink-100",
    demo: "bg-teal-50 text-teal-900 border-teal-200 hover:bg-teal-100",
    presentation: "bg-red-50 text-red-900 border-red-200 hover:bg-red-100",
  }
  return colors[type] || "bg-gray-50 text-gray-900 border-gray-200 hover:bg-gray-100"
}

const getEventStyle = (event) => {
  if (event && event.duration > 1) {
    return {
      height: `${event.duration * 64 - 8}px`,
      zIndex: 10,
    }
  }
  return { zIndex: 10 }
}

const filteredSchedule = computed(() => {
  return Object.entries(sampleSchedule).reduce((acc, [day, events]) => {
    if (selectedDay.value !== "All Days" && day !== selectedDay.value) return acc

    const filteredEvents = events.filter(
      (event) =>
        event.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
        event.type.toLowerCase().includes(searchTerm.value.toLowerCase())
    )

    if (filteredEvents.length > 0) {
      acc[day] = filteredEvents
    }

    return acc
  }, {})
})

const getEventAtTime = (day, time) => {
  const dayEvents = filteredSchedule.value[day] || []
  return dayEvents.find((event) => event.time === time)
}

const totalEvents = computed(() => {
  return Object.values(filteredSchedule.value).flat().length
})

const totalHours = computed(() => {
  return Object.values(filteredSchedule.value)
    .flat()
    .reduce((sum, event) => sum + event.duration, 0)
})

const totalMeetings = computed(() => {
  return Object.values(filteredSchedule.value)
    .flat()
    .filter((e) => e.type === "meeting").length
})

const busyDays = computed(() => {
  return Object.values(filteredSchedule.value).filter((events) => events.length > 0).length
})
</script>

<style scoped>
/* Custom scrollbar for the timetable */

.overflow-x-auto::-webkit-scrollbar {
  height: 8px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #0e365e;
  border-radius: 4px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

/* Smooth animations */
* {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

/* Focus states */
input:focus, select:focus, button:focus {
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Grid hover effects */
.grid > div:hover {
  background-color: rgba(249, 250, 251, 0.8);
}

/* Event card animations */
.event-card {
  animation: slideIn 0.3s ease-out;
}


@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

</style>