import { defineStore } from "pinia";
import librosData from "@/assets/libros.json";

export const useLibrosStore = defineStore("libros", {
  state: () => ({
    libros: [],
    filtroGenero: "Todos",
    filtroAutor: "Todos",
  }),

  getters: {
    librosFiltrados(state) {
      return state.libros.filter(libro => {
        const coincideGenero =
          state.filtroGenero === "Todos" ||
          libro.genero === state.filtroGenero;

        const coincideAutor =
          state.filtroAutor === "Todos" ||
          libro.autor === state.filtroAutor;

        return coincideGenero && coincideAutor;
      });
    },

    generosDisponibles(state) {
      const generos = state.libros.map(l => l.genero);
      return ["Todos", ...new Set(generos)];
    },
  },

  actions: {
    cargarLibros() {
      this.libros = librosData.libros;
    },

    setGenero(g) {
      this.filtroGenero = g;
      this.filtroAutor = "Todos";
    },

    setAutor(a) {
      this.filtroAutor = a;
      this.filtroGenero = "Todos";
    },
  },
});