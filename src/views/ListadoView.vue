<template>
  <div class="catalogo">

    <div class="encabezado">
      <h1>📚 Catálogo completo</h1>

      <button
        class="hamburguesa"
        @click="mostrarGeneros = !mostrarGeneros"
      >
        ☰ Géneros
      </button>
    </div>

    <div
      v-if="mostrarGeneros"
      class="menu-generos"
    >
      <button
        @click="store.setGenero('Todos')"
      >
        Todos
      </button>

      <button
        v-for="g in store.generosDisponibles.filter(x => x !== 'Todos')"
        :key="g"
        @click="store.setGenero(g)"
      >
        {{ g }}
      </button>
    </div>

    <ListaLibros />

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useLibrosStore } from "@/stores/librosStore";
import ListaLibros from "@/components/ListaLibros.vue";

const store = useLibrosStore();

const mostrarGeneros = ref(false);

onMounted(() => {
  store.setGenero("Todos");
});
</script>

<style scoped>
.catalogo {
  padding: 20px;
}

.encabezado {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hamburguesa {
  border: none;
  padding: 10px 15px;
  border-radius: 10px;
  cursor: pointer;
  background: #3b82f6;
  color: white;
}

.hamburguesa:hover {
  background: #2563eb;
}

.menu-generos {
  margin-top: 20px;

  display: flex;
  flex-wrap: wrap;

  gap: 10px;
}

.menu-generos button {
  border: none;
  padding: 10px 15px;
  border-radius: 10px;
  cursor: pointer;
  background: #f1f5f9;
}

.menu-generos button:hover {
  background: #3b82f6;
  color: white;
}
</style>