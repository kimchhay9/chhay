<script setup>
import { ref } from 'vue'

const message = ref('Welcome to our project!')

function sayHi() {
  alert('Hello from PrimeVue button!')
}

function changeMessage() {
  message.value = 'You clicked the button! 🎉'
}
</script>

<template>
  <div class="container">
    <h1 class="title">welcome</h1>
    
    <p class="message">{{ message }}</p>

    <div class="button-group">
      <Button label="Say Hi" icon="pi pi-smile" class="p-button-success" @click="sayHi" />
      <Button label="Change Message" icon="pi pi-refresh" class="p-button-warning" @click="changeMessage" />
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 400px;
  margin: 3rem auto;
  padding: 2rem;
  background: #f9fafb;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  text-align: center;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.title {
  font-size: 2.8rem;
  color: #334155;
  margin-bottom: 1.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.message {
  font-size: 1.25rem;
  color: #475569;
  margin-bottom: 2rem;
  min-height: 3rem;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 1rem;
}

/* Optional: add a little hover scale effect on buttons */
.p-button {
  transition: transform 0.2s ease;
}
.p-button:hover {
  transform: scale(1.05);
}
</style>



