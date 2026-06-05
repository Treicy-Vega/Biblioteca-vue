<template>
  <div class="view">
    <h1>🎭 Género: {{ nombreGenero }}</h1>

    <ListaLibros />
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useLibrosStore } from "@/stores/librosStore";
import ListaLibros from "@/components/ListaLibros.vue";

const route = useRoute();
const store = useLibrosStore();

const nombreGenero = computed(() => route.params.nombreGenero);

onMounted(() => {
  if (nombreGenero.value && nombreGenero.value !== "Todos") {
    store.setGenero(nombreGenero.value);
  }
});
</script>

<style scoped>
.view {
  padding: 20px;
}
</style>