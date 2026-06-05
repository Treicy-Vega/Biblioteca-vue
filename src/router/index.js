import { createRouter, createWebHistory } from "vue-router";

import InicioView from "@/views/InicioView.vue";
import ListadoView from "@/views/ListadoView.vue";
import GeneroView from "@/views/GeneroView.vue";
import LibroView from "@/views/LibroView.vue";

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: InicioView },
    { path: "/listado", component: ListadoView },
    { path: "/libro/:isbn", component: LibroView },
  ],
});