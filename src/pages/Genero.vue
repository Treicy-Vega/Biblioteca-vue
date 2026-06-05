<template>
  <div class="page">
    <h1>🎭 Género: {{ $route.params.nombreGenero }}</h1>

    <div class="grid">
      <LibroCard
        v-for="libro in filtrados"
        :key="libro.isbn"
        :libro="libro"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useLibrosStore } from "@/stores/librosStore";
import LibroCard from "@/components/LibroCard.vue";

const route = useRoute();
const store = useLibrosStore();

const filtrados = computed(() =>
  store.libros.filter(l => l.genero === route.params.nombreGenero)
);
</script>