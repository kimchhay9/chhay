<template>
  <div class="p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-semibold">Student Information</h2>
      <Dropdown
        v-model="selectedYear"
        :options="academicYears"
        optionLabel="label"
        placeholder="Academic Year"
        class="w-60"
      />
    </div>

    <!-- Semester 1 -->
    <div class="mb-10">
      <h3 class="font-semibold text-lg mb-2">Semester 1</h3>
      <DataTable :value="semester1" responsiveLayout="scroll">
        <Column field="subject" header="Subject" />
        <Column field="credit" header="Credit" />
        <Column field="absence" header="Absence" />
        <Column field="score" header="Score" />
      </DataTable>
    </div>

    <!-- Semester 2 -->
    <div>
      <h3 class="font-semibold text-lg mb-2">Semester 2</h3>
      <DataTable :value="semester2" responsiveLayout="scroll">
        <Column field="subject" header="Subject" />
        <Column field="credit" header="Credit" />
        <Column field="absence" header="Absence" />
        <Column field="score" header="Score" />
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { DataTable, Column, Dropdown } from 'primevue'

// Mock dropdown data
const academicYears = ref([
  { label: '2024-2025', value: '2024-2025' },
  { label: '2023-2024', value: '2023-2024' },
])
const selectedYear = ref(academicYears.value[0])

// Table data
const semester1 = ref([
  { subject: 'Calculus III', credit: 2, absence: 0, score: 10 },
  { subject: 'Electricity', credit: 3, absence: 2, score: 10 },
  { subject: 'Linear Algebra', credit: 2, absence: 4, score: 10 },
  { subject: 'Mechanic II', credit: 3, absence: 3, score: 10 },
  { subject: 'Piseth', credit: 'ABA', absence: 1, score: 10 },
  { subject: 'Piseth', credit: 'ABA', absence: 0, score: 10 },
])

const semester2 = ref([...semester1.value]) // reusing same for demo
</script>

<style scoped>
/* PrimeVue already styled with Tailwind */
</style>
