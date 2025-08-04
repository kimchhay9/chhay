<template>
    <div class="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
            <!-- Language Switcher -->
            <div class="flex justify-end mb-4">
                <div class="flex bg-gray-200 rounded-lg p-1">
                    <button
                        @click="switchLanguage('en')"
                        :class="[
                            'px-3 py-1 rounded-md text-sm font-medium transition-all duration-200',
                            currentLang === 'en' 
                                ? 'bg-white text-blue-600 shadow-sm' 
                                : 'text-gray-600 hover:text-gray-800'
                        ]"
                    >
                        🇺🇸 EN
                    </button>
                    <button
                        @click="switchLanguage('km')"
                        :class="[
                            'px-3 py-1 rounded-md text-sm font-medium transition-all duration-200',
                            currentLang === 'km' 
                                ? 'bg-white text-blue-600 shadow-sm' 
                                : 'text-gray-600 hover:text-gray-800'
                        ]"
                    >
                        🇰🇭 ខ្មែរ
                    </button>
                </div>
            </div>

            <!-- Welcome back message for returning users -->
            <div v-if="isReturningUser" class="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p class="text-blue-800 text-sm text-center">
                    {{ translations[currentLang].welcomeBack }}
                </p>
            </div>

            <h2 class="text-2xl font-bold mb-6 text-center">{{ translations[currentLang].title }}</h2>
            
            <!-- Remember Me Checkbox -->
            <div class="flex items-center mb-4">
                <input
                    id="rememberMe"
                    v-model="rememberMe"
                    type="checkbox"
                    class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label for="rememberMe" class="ml-2 text-sm text-gray-700">
                    {{ translations[currentLang].rememberMe }}
                </label>
            </div>
            
            <label class="block mb-2 font-semibold text-gray-800" for="email">
                {{ translations[currentLang].email }}
            </label>
            <input
                id="email"
                v-model="email"
                type="email"
                :placeholder="translations[currentLang].emailPlaceholder"
                class="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            
            <label class="block mb-2 font-semibold text-gray-800" for="password">
                {{ translations[currentLang].password }}
            </label>
            <input
                id="password"
                v-model="password"
                type="password"
                :placeholder="translations[currentLang].passwordPlaceholder"
                class="w-full mb-6 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                @keyup.enter="handleLogin"
            />
            
            <button
                class="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded transition duration-200 disabled:opacity-50"
                @click="handleLogin"
                :disabled="isLoading"
            >
                <span v-if="isLoading" class="flex items-center justify-center">
                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {{ translations[currentLang].loading }}
                </span>
                <span v-else>{{ translations[currentLang].loginButton }}</span>
            </button>
            
            <p v-if="errorMsg" class="mt-4 text-red-600 text-center">{{ errorMsg }}</p>
            <p v-if="successMsg" class="mt-4 text-green-600 text-center">{{ successMsg }}</p>
            
            <!-- Additional Links -->
            <div class="mt-6 text-center space-y-2">
                <a href="#" class="text-blue-600 hover:text-blue-800 text-sm">
                    {{ translations[currentLang].forgotPassword }}
                </a>
                <div class="text-gray-600 text-sm">
                    {{ translations[currentLang].noAccount }}
                    <router-link to="/student" class="text-blue-600 hover:text-blue-800 font-medium">
                        {{ translations[currentLang].signUp }}
                    </router-link>
                </div>
            </div>

            <!-- Language preference info -->
            <div class="mt-4 text-xs text-gray-500 text-center">
                {{ translations[currentLang].languageRemembered }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

const email = ref('')
const password = ref('')
const errorMsg = ref('')
const successMsg = ref('')
const isLoading = ref(false)
const rememberMe = ref(false)
const isReturningUser = ref(false)

// Load saved language preference or default to English
const currentLang = ref(localStorage.getItem('preferredLanguage') || 'en')

// Translation object
const translations = {
    en: {
        title: 'Login',
        email: 'Email',
        password: 'Password',
        emailPlaceholder: 'Enter your email',
        passwordPlaceholder: 'Enter your password',
        loginButton: 'Login',
        loading: 'Logging in...',
        rememberMe: 'Remember me',
        errorRequired: 'Please enter email and password.',
        errorInvalid: 'Invalid email or password.',
        forgotPassword: 'Forgot Password?',
        noAccount: "Don't have an account?",
        signUp: 'Sign Up',
        welcomeBack: 'Welcome back! Your language preference has been restored.',
        languageRemembered: 'Your language preference is automatically saved.',
        loginSuccess: 'Login successful! Redirecting...'
    },
    km: {
        title: 'ចូលប្រើប្រាស់',
        email: 'អ៊ីមែល',
        password: 'ពាក្យសម្ងាត់',
        emailPlaceholder: 'បញ្ចូលអ៊ីមែលរបស់អ្នក',
        passwordPlaceholder: 'បញ្ចូលពាក្យសម្ងាត់របស់អ្នក',
        loginButton: 'ចូលប្រើប្រាស់',
        loading: 'កំពុងចូល...',
        rememberMe: 'ចងចាំខ្ញុំ',
        errorRequired: 'សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់។',
        errorInvalid: 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ។',
        forgotPassword: 'ភ្លេចពាក្យសម្ងាត់?',
        noAccount: 'មិនទាន់មានគណនី?',
        signUp: 'ចុះឈ្មោះ',
        welcomeBack: 'សូមស្វាគមន៍ការត្រលប់មកវិញ! ភាសាដែលអ្នកបានជ្រើសរើសត្រូវបានស្ដារ។',
        languageRemembered: 'ការជ្រើសរើសភាសារបស់អ្នកត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិ។',
        loginSuccess: 'ចូលប្រើប្រាស់បានជោគជ័យ! កំពុងបញ្ជូនបន្ត...'
    }
}

// Function to switch language and save preference
function switchLanguage(lang: string) {
    currentLang.value = lang
    localStorage.setItem('preferredLanguage', lang)
    console.log(`Language switched to: ${lang}`)
}

// Watch for language changes and save to localStorage
watch(currentLang, (newLang) => {
    localStorage.setItem('preferredLanguage', newLang)
})

// Load saved user data if "Remember Me" was checked
function loadSavedData() {
    const savedEmail = localStorage.getItem('rememberedEmail')
    const savedRememberMe = localStorage.getItem('rememberMe') === 'true'
    const hasVisited = localStorage.getItem('hasVisited')
    
    if (savedEmail && savedRememberMe) {
        email.value = savedEmail
        rememberMe.value = true
    }
    
    if (hasVisited) {
        isReturningUser.value = true
        // Hide welcome message after 5 seconds
        setTimeout(() => {
            isReturningUser.value = false
        }, 5000)
    }
    
    localStorage.setItem('hasVisited', 'true')
}

// Save user data if "Remember Me" is checked
function saveUserData() {
    if (rememberMe.value) {
        localStorage.setItem('rememberedEmail', email.value)
        localStorage.setItem('rememberMe', 'true')
    } else {
        localStorage.removeItem('rememberedEmail')
        localStorage.removeItem('rememberMe')
    }
}

function handleLogin() {
    errorMsg.value = ''
    successMsg.value = ''
    
    if (!email.value || !password.value) {
        errorMsg.value = translations[currentLang.value].errorRequired
        return
    }
    
    isLoading.value = true
    
    // Simulate API call
    setTimeout(() => {
        if (email.value === 'test@example.com' && password.value === 'password') {
            successMsg.value = translations[currentLang.value].loginSuccess
            saveUserData()
            
            console.log('Login successful!', {
                email: email.value,
                language: currentLang.value,
                rememberMe: rememberMe.value
            })
            
            // Simulate redirect after success
            setTimeout(() => {
                // window.location.href = '/dashboard'
                console.log('Redirecting to dashboard...')
            }, 2000)
            
        } else {
            errorMsg.value = translations[currentLang.value].errorInvalid
        }
        isLoading.value = false
    }, 1500)
}

// Load saved data when component mounts
onMounted(() => {
    loadSavedData()
})
</script>