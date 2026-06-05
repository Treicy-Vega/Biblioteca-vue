<template>
  <div class="filtro">
    <button
      v-for="g in store.generosDisponibles"
      :key="g"
      @click="store.setGenero(g)"
    >
      {{ g }}
    </button>
  </div>
</template>

<script setup>
import { useLibrosStore } from "@/stores/librosStore";

const store = useLibrosStore();
</script>

<style scoped>
button {
  margin: 5px;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}
button:hover {
  background: #2c3e50;
  color: white;
}
</style>