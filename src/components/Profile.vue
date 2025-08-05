<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6 flex justify-center">
    <div class="bg-white rounded-2xl shadow-lg p-8 w-full max-w-5xl">
      <!-- Profile Header -->
      <div class=" flex items-center space-x-6 mb-8 border-b pb-6">
        <img
          src="https://via.placeholder.com/120"
          
          class="text-center mt-5 w-28 h-28 rounded-full object-cover border-4 border-indigo-300 shadow"
        />
        <div>
          <h2 class="text-3xl  font-bold text-indigo-800"> Soeung Kimchhay</h2>
          <p class="text-gray-600">Medical • 2nd Year Student</p>
        </div>
      </div>

      <!-- Info Sections -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Personal Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4 flex items-center text-indigo-700">
            <span class="mr-2">👤</span> Personal Information
          </h3>
          <div class="space-y-4">
            <ProfileField label="Full Name" value="Soeung Kimchhay" />
            <ProfileField label="Date of Birth" value="20-July-2005" />
            <ProfileField label="Gender" value="Female" />
            <ProfileField label="Address" value="St 10, NO 59" />
            <ProfileField label="Email Address" value="Chhay03@gmail.com" />
            <ProfileField label="Phone Number" value="016 312 421" />
          </div>
        </div>

        <!-- Academic Info -->
        <div>
          <h3 class="text-lg font-semibold mb-4 flex items-center text-indigo-700">
            <span class="mr-2">🎓</span> Academic Information
          </h3>
          <div class="space-y-4">
            <ProfileField label="ID" value="e20211234" />
            <ProfileField label="Degree" value="Bachelor" />
            <ProfileField label="Grade" value="Year 4" />
            <ProfileField label="Department" value="GIC" />
            <ProfileField label="Generation" value="25" />
            <ProfileField label="Sub-Department" value="WEB" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ProfileField from './ProfileField.vue'
</script>
