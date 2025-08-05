<template>
  <div>
    <label class="text-sm font-medium text-gray-700 block mb-1">{{ label }}</label>
    <input
      type="text"
      :value="value"
      readonly
      class="w-full px-4 py-2 rounded-lg bg-white border border-gray-300 text-gray-800"
    />
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: String,
})
</script>
