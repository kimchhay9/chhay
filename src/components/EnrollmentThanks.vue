<template>
  <div
    class="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-100 p-8"
  >
    <div
      class="bg-white shadow-2xl rounded-3xl p-10 max-w-lg w-full text-center border border-blue-200"
    >
      <!-- Success Icon -->
      <div class="flex justify-center mb-6">
        <i class="pi pi-check-circle text-green-500" style="font-size: 5rem"></i>
      </div>

      <!-- Header -->
      <h1
        class="text-4xl font-extrabold text-blue-800 mb-6 tracking-wide drop-shadow-sm"
      >
        🎉 Thanks for Enrollment!
      </h1>

      <!-- Course Name Summary -->
      <p class="text-gray-800 mb-3 text-lg">
        You have selected
        <span class="font-semibold text-blue-600">{{ courseName }}</span>
      </p>

      <!-- Inline label + dropdown for course level -->
      <div class="max-w-xs mx-auto mb-4 p-0 flex items-center space-x-4">
        <label
          for="levelDropdown"
          class="text-blue-700 font-semibold text-lg whitespace-nowrap"
          >Select Course Level:</label
        >
        <Dropdown
          id="levelDropdown"
          v-model="selectedLevel"
          :options="levels"
          optionLabel="label"
          placeholder="Choose a level"
          inputId="levelDropdownInput"
          class="flex-grow bg-transparent border-b-2 border-gray-300 focus:border-blue-600 transition-colors duration-300 shadow-none p-2"
          panelClass="rounded-none"
        />
      </div>

      <!-- Start and End Date info below dropdown -->
      <div
        v-if="selectedLevel"
        class="max-w-xs mx-auto mb-6 p-3 bg-blue-50 text-blue-700 rounded-lg shadow-inner text-sm text-center"
      >
        Start Date:
        <span class="font-semibold">{{ levelStartDate }}</span> —
        End Date:
        <span class="font-semibold">{{ levelEndDate }}</span>
      </div>

      <!-- Admin Contact Info -->
      <div
        class=" bg-green-50 border border-green-300 rounded-lg p-5 mb-8  text-green-700 shadow-inner"
      >
        <i class="pi pi-phone mr-2"></i>
        <span class="font-medium"
          >Our admin will contact you with your information soon.</span
        >
      </div>

      <!-- Course Content -->
      <div class="text-left mb-10" v-if="selectedLevel">
        <h2
          class="text-2xl font-semibold text-blue-700 mb-4 border-b border-blue-200 pb-2"
        >
          📚 Course Content ({{ selectedLevel.label }}):
        </h2>
        <ul
          class="list-disc list-inside text-gray-700 space-y-2 text-lg"
        >
          <li
            v-for="(item, idx) in selectedLevel.content"
            :key="idx"
            class="hover:text-blue-600 transition-colors cursor-default"
          >
            {{ item }}
          </li>
        </ul>
      </div>

      <!-- Buttons -->
      <div class="flex flex-col sm:flex-row gap-5 mb-6">
        <Button
          label="Go to Dashboard"
          icon="pi pi-arrow-right"
          class="p-button-success flex-1 text-lg font-semibold shadow-lg hover:shadow-xl transition-shadow"
          @click="$emit('goDashboard')"
          :disabled="!selectedLevel"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import Button from "primevue/button";
import Dropdown from "primevue/dropdown";

const courseName = "Web Development";

const levels = [
  {
    label: "Level 1",
    startDate: "2025-09-01",
    endDate: "2025-11-30",
    content: [
      "Introduction to HTML & CSS",
      "JavaScript Basics",
      "Vue.js Fundamentals",
      "Final Project",
    ],
  },
  {
    label: "Level 2",
    startDate: "2025-12-01",
    endDate: "2026-02-28",
    content: [
      "Advanced JavaScript",
      "Vuex & Router",
      "Composition API",
      "Project Deployment",
    ],
  },
  {
    label: "Level 3",
    startDate: "2026-03-01",
    endDate: "2026-05-31",
    content: [
      "Testing Vue Apps",
      "Performance Optimization",
      "Nuxt.js Intro",
      "Capstone Project",
    ],
  },
];

const selectedLevel = ref(null);

const levelStartDate = computed(() => {
  if (!selectedLevel.value) return "";
  return new Date(selectedLevel.value.startDate).toLocaleDateString();
});
const levelEndDate = computed(() => {
  if (!selectedLevel.value) return "";
  return new Date(selectedLevel.value.endDate).toLocaleDateString();
});
</script>
