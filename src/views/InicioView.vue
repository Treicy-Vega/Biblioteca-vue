<template>
  <div class="inicio">

    <section class="hero">
      <div class="hero-imagen">
        📚
      </div>

      <div class="hero-texto">
        <h1>Bienvenido a tu biblioteca virtual</h1>

        <p>
          Explora libros, géneros y encuentra tu próxima lectura.
        </p>

        <router-link
          to="/listado"
          class="btn"
        >
          Ver catálogo
        </router-link>
      </div>
    </section>

    <section class="destacados">
      <h2>⭐ Libros destacados</h2>

      <div class="cards">
        <router-link
          v-for="libro in destacados"
          :key="libro.isbn"
          :to="`/libro/${libro.isbn}`"
          class="card"
        >
          <div class="card-icon">📖</div>

          <h3>{{ libro.titulo }}</h3>

          <p>{{ libro.autor }}</p>

          <span class="genero">
            {{ libro.genero }}
          </span>

          <div class="precio">
            $ {{ libro.precio_uyu }}
          </div>
        </router-link>
      </div>
    </section>


  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useLibrosStore } from "@/stores/librosStore";

const store = useLibrosStore();

onMounted(() => {
  store.cargarLibros();
});

const destacados = computed(() =>
  store.libros.slice(0, 3)
);
</script>

<style scoped>
.inicio {
  max-width: 1200px;
  margin: auto;
  padding: 20px 20px;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 80px;
  padding: 20px 20px;
  flex-wrap: wrap;
}

.hero-imagen {
  font-size: 140px;
}

.hero-texto {
  max-width: 500px;
}

.hero-texto h1 {
  font-size: 30px;
  margin-bottom: 20px;
}

.hero-texto p {
  font-size: 20px;
  color: #666;
  margin-bottom: 25px;
}

.btn {
  display: inline-block;
  padding: 14px 30px;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: bold;
  transition: 0.3s;
}

.btn:hover {
  background: #2563eb;
}

.destacados,
.generos {
  margin-top: 70px;
}

.cards {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 20px;
}

.card {
  flex: 1;
  min-width: 250px;

  background: white;
  padding: 20px;

  border-radius: 15px;

  text-decoration: none;
  color: inherit;

  box-shadow: 0 3px 12px rgba(0,0,0,.1);

  transition:
    transform .25s ease,
    box-shadow .25s ease;
}

.card:hover {
  transform: translateY(-8px);

  box-shadow:
    0 12px 25px rgba(0,0,0,.15);
}

.card-icon {
  font-size: 40px;
  margin-bottom: 10px;
}

.card h3 {
  margin-bottom: 10px;
}

.card p {
  color: #666;
  margin-bottom: 10px;
}

.genero {
  display: inline-block;
  background: #eef4ff;
  color: #2563eb;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 14px;
}

.precio {
  margin-top: 15px;
  font-weight: bold;
  color: #16a34a;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 20px;
}

.chip {
  background: white;
  padding: 12px 20px;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 3px 10px rgba(0,0,0,.08);
  transition: 0.25s;
}

.chip:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 18px rgba(0,0,0,.12);
}
</style>