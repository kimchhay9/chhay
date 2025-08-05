<template>
  <div class="min-h-screen bg-blue-50 p-6">
    <!-- Card Container -->
    <div class="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
      <!-- Header -->
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-black-700">Student Information</h2>
        <Dropdown
          v-model="selectedYear"
          :options="academicYears"
          optionLabel="label"
          placeholder="Academic Year"
          class="w-60"
        />
      </div>

      <!-- Toggle Buttons -->
      <div class="flex space-x-4 mb-6">
        <button
          @click="activeSemester = 'semester1'"
          :class="[
            'px-6 py-2 rounded-full font-medium shadow',
            activeSemester === 'semester1' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'
          ]"
        >
          Semester 1
        </button>
        <button
          @click="activeSemester = 'semester2'"
          :class="[
            'px-6 py-2 rounded-full font-medium shadow',
            activeSemester === 'semester2' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'
          ]"
        >
          Semester 2
        </button>
        <button
          @click="activeSemester = 'all'"
          :class="[
            'px-6 py-2 rounded-full font-medium shadow',
            activeSemester === 'all' ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-800'
          ]"
        >
          All
        </button>
      </div>

      <!-- Display Semester 1 -->
      <div v-if="activeSemester === 'semester1' || activeSemester === 'all'" class="mb-10">
        <h3 class="text-lg font-semibold text-blue-600 mb-2">Semester 1</h3>
        <DataTable :value="semester1" responsiveLayout="scroll" class="rounded-lg overflow-hidden shadow-sm">
          <Column field="subject" header="Subject" />
          <Column field="credit" header="Credit" />
          <Column field="absence" header="Absence" />
          <Column field="score" header="Score" />
        </DataTable>
      </div>

      <!-- Display Semester 2 -->
      <div v-if="activeSemester === 'semester2' || activeSemester === 'all'">
        <h3 class="text-lg font-semibold text-blue-600 mb-2">Semester 2</h3>
        <DataTable :value="semester2" responsiveLayout="scroll" class="rounded-lg overflow-hidden shadow-sm">
          <Column field="subject" header="Subject" />
          <Column field="credit" header="Credit" />
          <Column field="absence" header="Absence" />
          <Column field="score" header="Score" />
        </DataTable>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { DataTable, Column, Dropdown } from 'primevue'

const academicYears = ref([
  { label: '2024-2025', value: '2024-2025' },
  { label: '2023-2024', value: '2023-2024' },
])
const selectedYear = ref(academicYears.value[0])
const activeSemester = ref('semester1')

const semester1 = ref([
  { subject: 'Calculus III', credit: 3, absence: 0, score: 90 },
  { subject: 'Electricity', credit: 4, absence: 2, score: 85 },
  { subject: 'Linear Algebra', credit: 3, absence: 1, score: 87 },
  { subject: 'Mechanic II', credit: 4, absence: 3, score: 80 },
  { subject: 'English', credit: 3, absence: 2, score: 70 },
])

const semester2 = ref([
  { subject: 'Thermodynamics', credit: 3, absence: 0, score: 88 },
  { subject: 'Programming', credit: 4, absence: 1, score: 91 },
  { subject: 'Electronics', credit: 3, absence: 2, score: 84 },
  { subject: 'Statistics', credit: 2, absence: 0, score: 89 },
  { subject: 'Programming', credit: 4, absence: 3, score: 70 },
])
</script>



