<template>
  <div class="grid">
    <LibroCard
      v-for="libro in store.librosFiltrados"
      :key="libro.isbn"
      :libro="libro"
    />
  </div>
</template>

<script setup>
import LibroCard from "./LibroCard.vue";
import { useLibrosStore } from "@/stores/librosStore";

const store = useLibrosStore();

store.cargarLibros();
</script>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}
</style>