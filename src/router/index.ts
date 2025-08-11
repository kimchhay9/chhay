import { vue } from '@vitejs/plugin-vue';
import { createRouter, createWebHistory } from "vue-router"
import type { RouteRecordRaw } from "vue-router"
import HomeView from "@/views/HomeView.vue"
import LoginForm from "@/components/LoginForm.vue"
import StudentRegistration from "@/components/StudentRegistration.vue"
import Dashboard from "@/components/Dashboard1.vue"
import AppLayout from "@/layout/AppLayout.vue"
import Timetable from "@/components/Timetable.vue"
import Viewscores from "@/components/Viewscores.vue"
import Choosecourse from "@/components/Choosecourse.vue"
import Profile from "../components/Profile.vue"
import Schedule from "@/components/Schedule.vue"
import EnrollmentPage from "@/views/EnrollmentPage.vue"; 
import EnrollmentThanks from '@/components/EnrollmentThanks.vue';


const routes: RouteRecordRaw[] = [
  // Login route - standalone (no sidebar)
  {
    path: "/login",
    name: "login",
    component: LoginForm,
  },

  // Main app routes with sidebar layout
  {
    path: "/",
    component: AppLayout, // This will show the sidebar + topbar
    children: [
      {
        path: "", // Empty path means this is the default route for '/'
        name: "home",
        component: HomeView,
      },
      {
        path: "dashboard", // No leading slash for child routes
        name: "dashboard",
        component: Dashboard,
      },
      {
        path: "student", // No leading slash for child routes
        name: "student",
        component: StudentRegistration,
      },
      {
        path: "timetable", // Add this new route
        name: "timetable",
        component: Timetable,
      },
      {
        path: "viewscores",// Add this new route
        name: "Viewscores",
        component: Viewscores,
      },
      {
        path: "choosecourse",// Add this new route
        name: "Choosecourse",
        component: Choosecourse,
      },
      {
       path: '/profile',
      name: 'Profile',
      component: Profile,
      },
      {
       path: '/schedule',
      name: 'Schedule',
      component: Schedule,
      },
      {
       path: "/enrollmentthanks",
       name: "EnrollmentThanks",
       component: EnrollmentThanks,
},
    

      
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
