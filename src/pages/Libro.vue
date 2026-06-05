<template>
  <div class="page" v-if="libro">
    <h1>📖 {{ libro.titulo }}</h1>

    <p><b>Autor:</b> {{ libro.autor }}</p>
    <p><b>Género:</b> {{ libro.genero }}</p>
    <p><b>ISBN:</b> {{ libro.isbn }}</p>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router";
import { useLibrosStore } from "@/stores/librosStore";

const route = useRoute();
const store = useLibrosStore();

const libro = store.libros.find(
  l => l.isbn === route.params.isbn
);
</script>