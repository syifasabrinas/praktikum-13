import { createRouter, createWebHistory } from "vue-router";

import UserList from "../components/UserList.vue";
import UserDetail from "../components/UserDetail.vue";
import CreateUser from "../components/CreateUser.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "UserList",
      component: UserList,
    },
    {
      path: "/user/:id",
      name: "UserDetail",
      component: UserDetail,
    },
    {
      path: "/create",
      name: "CreateUser",
      component: CreateUser,
    },
  ],
});

export default router;