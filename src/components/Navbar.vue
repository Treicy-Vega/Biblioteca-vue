<template>
  <nav class="navbar">
    <div class="logo">
      📚 Librisfera
    </div>

    <div class="links">
      <router-link
        to="/"
        title="Inicio"
      >
        🏠
      </router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 18px 25px;

  background: linear-gradient(
    135deg,
    #2c3e50,
    #1a242f
  );

  color: white;
}

.logo {
  font-size: 24px;
  font-weight: bold;
}

.links {
  display: flex;
  align-items: center;
}

a {
  color: white;
  text-decoration: none;

  font-size: 24px;

  padding: 8px 12px;

  border-radius: 10px;

  transition: 0.2s;
}

a:hover {
  background: white;
  color: #2c3e50;
}
</style>