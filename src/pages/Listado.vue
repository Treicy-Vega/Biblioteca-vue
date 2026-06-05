<template>
  <div class="page">
    <h1>📖 Listado de Libros</h1>

    <p>Libros cargados: {{ store.libros.length }}</p>

    <FiltroGenero />

    <div class="grid">
      <LibroCard
        v-for="libro in store.librosFiltrados"
        :key="libro.isbn"
        :libro="libro"
      />
    </div>
  </div>
</template>

<script setup>
import { useLibrosStore } from "@/stores/librosStore";
import FiltroGenero from "@/components/FiltroGenero.vue";
import LibroCard from "@/components/LibroCard.vue";

const store = useLibrosStore();

store.cargarLibros();
</script>

<style scoped>
.page {
  padding: 20px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}
</style>