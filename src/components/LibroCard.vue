<template>
  <div class="card">
    <h3>{{ libro.titulo }}</h3>

    <p><strong>Autor:</strong> {{ libro.autor }}</p>
    <p><strong>Género:</strong> {{ libro.genero }}</p>
    <p><strong>Año:</strong> {{ libro.anio_publicacion }}</p>
    <p class="precio">${{ libro.precio_uyu }}</p>

    <router-link :to="`/libro/${libro.isbn}`" class="boton">
      Ver detalles 📖
    </router-link>
  </div>
</template>

<script setup>
defineProps({
  libro: Object,
});
</script>

<style scoped>
.card {
  background: white;
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,.1);
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

h3 {
  color: #2c3e50;
  margin-bottom: 10px;
}

p {
  margin: 6px 0;
}

.precio {
  font-size: 20px;
  font-weight: bold;
  color: #080213;
  margin-top: 10px;
}

.boton {
  display: inline-block;
  margin-top: 15px;
  background: #089940;
  color: white;
  text-decoration: none;
  padding: 10px 15px;
  border-radius: 8px;
  font-weight: bold;
}

.boton:hover {
  opacity: 0.9;
}
</style>