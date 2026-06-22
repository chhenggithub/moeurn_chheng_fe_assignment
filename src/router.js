import SignIn from "@/components/auth/SignIn.vue";
import SignUp from "@/components/auth/SignUp.vue";
import Dashboard from "@/components/pages/Dashboard.vue";

import { createRouter, createWebHistory } from "vue-router";

const routers = [
  {
    path: "/",
    name: "SignIn",
    component: SignIn,
  },
  {
    path: "/signup",
    name: "SignUp",
    component: SignUp,
  },
  {
    path: "/dashboard",
    name: "Dashboard",
    component: Dashboard,
  },
  {
    path: "/:path(.*)*",
    redirect: { name: "SignIn" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes: routers,
});

export default router;
