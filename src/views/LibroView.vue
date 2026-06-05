<template>
  <div class="detalle" v-if="libro">
    <div class="portada">
      📖
    </div>

    <div class="info">
      <h1>{{ libro.titulo }}</h1>

      <p><strong>Autor:</strong> {{ libro.autor }}</p>

      <p><strong>Género:</strong> {{ libro.genero }}</p>

      <p><strong>Editorial:</strong> {{ libro.editorial }}</p>

      <p><strong>Año:</strong> {{ libro.anio_publicacion }}</p>

      <p><strong>ISBN:</strong> {{ libro.isbn }}</p>

      <p class="precio">
        $ {{ libro.precio_uyu }}
      </p>

      <router-link
        to="/listado"
        class="volver"
      >
        ← Volver al catálogo
      </router-link>
    </div>
  </div>

  <div v-else class="no-encontrado">
    <h2>Libro no encontrado</h2>

    <router-link to="/listado">
      Volver al catálogo
    </router-link>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useLibrosStore } from "@/stores/librosStore";

const route = useRoute();
const store = useLibrosStore();

onMounted(() => {
  if (store.libros.length === 0) {
    store.cargarLibros();
  }
});

const libro = computed(() =>
  store.libros.find(
    l => l.isbn === route.params.isbn
  )
);
</script>

<style scoped>
.detalle {
  max-width: 900px;
  margin: 40px auto;
  padding: 30px;

  display: flex;
  gap: 40px;
  flex-wrap: wrap;

  background: white;
  border-radius: 16px;

  box-shadow: 0 5px 15px rgba(0,0,0,.1);
}

.portada {
  font-size: 120px;
}

.info {
  flex: 1;
}

.info h1 {
  margin-bottom: 20px;
}

.info p {
  margin-bottom: 10px;
}

.precio {
  margin-top: 20px;
  font-size: 24px;
  font-weight: bold;
  color: #16a34a;
}

.volver {
  display: inline-block;
  margin-top: 25px;

  padding: 10px 20px;

  background: #3b82f6;
  color: white;

  text-decoration: none;

  border-radius: 10px;
}

.volver:hover {
  background: #2563eb;
}

.no-encontrado {
  text-align: center;
  margin-top: 80px;
}
</style>