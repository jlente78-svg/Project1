<script setup lang="ts">


const searchQuery = ref("")
const pokemonData = ref(null)
const errorMsg = ref("")

const fetchPokemon = async () => {
  errorMsg.value = ""
  pokemonData.value = null
  if (!searchQuery.value.trim) return
  try {
    const data = await $fetch(`/api/${searchQuery.value}`)
    pokemonData.value = data
  } catch {
    errorMsg.value = "Pokemon NOT FOUND!"
  }
}
</script>

<template>
  <!-- Logo pokemon -->
  <div class="logo-container">
    <img src="/pokemon-logo.png" alt="Pokémon Logo" class="logo" />
  </div>

  <!-- ootstrap Icons -->
  <form @submit.prevent="fetchPokemon" class="search-form input-group mb-3">
    <span class="input-group-text bg-yellow border-yellow">
      <i class="bi bi-search"></i>
    </span>
    <input
      v-model="searchQuery"
      placeholder="Enter Pokémon name or ID"
      class="form-control search-input"
    />
    <button type="submit" class="btn btn-yellow">
      <i class="bi bi-controller"></i> Search
    </button>
  </form>

  <!-- Error Mesge -->
  <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

  <!-- Pokémon Cards -->
  <div v-if="pokemonData" class="cards-container">
    <!-- Normal Pokémon -->
    <PokemonCard :pokemon="pokemonData" :isShiny="false" />
    <!-- Shiny Pokémon -->
    <PokemonCard :pokemon="pokemonData" :isShiny="true" />
  </div>
</template>

<style scoped>
/* Logo */
.logo-container {
  text-align: center;
  margin-bottom: 20px;
}
.logo {
  width: 300px;
  max-width: 80%;
}

/* Cards spacing */
.cards-container > * + * {
  margin-top: 30px;
}

/* Search Form custom colors with Bootstrap */
.bg-yellow {
  background-color: #FFDE00 !important;
}
.border-yellow {
  border-color: #1A4599 !important;
  color: #1A4599;
}
.btn-yellow {
  background-color: #FFDE00;
  color: #1A4599;
  font-weight: bold;
  border: 2px solid #1A4599;
  border-radius: 12px;
  text-transform: uppercase;
  transition: 0.3s;
}
.btn-yellow:hover {
  background-color: #1A4599;
  color: #FFDE00;
  box-shadow: 0 0 10px #FFDE00;
}

/* Input field overrides */
.search-input {
  border-radius: 12px !important;
  border: 2px solid #1A4599 !important;
  text-transform: capitalize;
  font-weight: bold;
}
.search-input:focus {
  border-color: #FFDE00 !important;
  box-shadow: 0 0 10px #FFDE00 !important;
}

/* Error Message */
.error {
  color: #ff4d4d;
  text-align: center;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>