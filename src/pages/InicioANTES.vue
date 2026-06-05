<template>
  <div class="inicio">

    <h1>📚 Biblioteca Virtual</h1>

    <p class="descripcion">
      Bienvenido a nuestra biblioteca virtual. Explora nuestro catálogo y descubre nuevas lecturas.
    </p>

    <p class="subtitulo">
      Más de 20 títulos disponibles en nuestra colección.
    </p>

    <div class="botones">
      <router-link to="/listado" class="boton">
        Ver Catálogo
      </router-link>

      <router-link to="/genero" class="boton">
        Explorar Géneros
      </router-link>
    </div>

  </div>
</template>

<style scoped>
.inicio {
  text-align: center;
  padding: 60px 20px;
}

h1 {
  color: #34495e;
  margin-bottom: 20px;
}

.descripcion {
  font-size: 18px;
  color: #555;
  max-width: 700px;
  margin: 0 auto;
}

.subtitulo {
  margin-top: 15px;
  color: #777;
  font-size: 16px;
}

.botones {
  margin-top: 35px;
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.boton {
  background: #42b883;
  color: white;
  padding: 12px 24px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: bold;
  transition: 0.3s;
}

.boton:hover {
  transform: translateY(-2px);
}
</style>