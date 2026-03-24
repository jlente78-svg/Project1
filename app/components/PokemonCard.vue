<script setup lang="ts">
import { ref, watch, onUnmounted } from "vue"

const props = defineProps<{
  pokemon: {
    id: number
    name: string
    height: number
    weight: number
    sprites: {
      front_default: string
      back_default?: string
      front_shiny?: string
      back_shiny?: string
    }
    cry?: string
    abilities?: string[]  // added abilities
  }
  isShiny?: boolean
}>()

let audio: HTMLAudioElement | null = null

// 🎵 Play Pokémon cry
const playCry = () => {
  if (!props.pokemon.cry) return
  if (audio) {
    audio.pause()
    audio.currentTime = 0
  }
  audio = new Audio(props.pokemon.cry)
  audio.play()
}

// Sprite animation
const currentSprite = ref("")
let interval: any = null

const startAnimation = () => {
  const s = props.pokemon.sprites
  const spriteList = props.isShiny
    ? [s.front_shiny, s.back_shiny].filter(Boolean)
    : [s.front_default, s.back_default].filter(Boolean)

  // Repeat to make it 4 sprites
  const sprites = [...spriteList, ...spriteList]
  let index = 0
  currentSprite.value = sprites[0]

  interval = setInterval(() => {
    index = (index + 1) % sprites.length
    currentSprite.value = sprites[index]
  }, 400)
}

// Watch for new Pokémon
watch(
  () => props.pokemon,
  (newVal) => {
    if (interval) clearInterval(interval)
    if (newVal) startAnimation()
  },
  { immediate: true }
)

// Cleanup
onUnmounted(() => {
  if (interval) clearInterval(interval)
})
</script>

<template>
  <section class="card">
    <h2>{{ pokemon.name }} {{ isShiny ? "(Shiny)" : "" }} (ID: {{ pokemon.id }})</h2>

    <!-- Animated sprite -->
    <img :src="currentSprite" alt="Sprite" class="sprite"/>

    <p style="color: #1A4599;">Height: {{ pokemon.height }}</p>
    <p style="color: #1A4599;">Weight: {{ pokemon.weight }}</p>

    <!--  Abilities -->
    <p v-if="pokemon.abilities && pokemon.abilities.length" style="color: black ; font-weight: bold;">
      Abilities: {{ pokemon.abilities.join(", ") }}
    </p>

    <button v-if="pokemon.cry" @click="playCry">Play Cry</button>
  </section>
</template>

<style scoped>
@keyframes float {
  0%,100%{transform:translateY(0);}
  50%{transform:translateY(-10px);}
}
@keyframes bounce {
  0%,100%{transform:translateY(0);}
  25%{transform:translateY(-10px);}
  50%{transform:translateY(-20px);}
  75%{transform:translateY(-10px);}
}

.card {
  position: relative;
  border: 2px solid #fff;
  border-radius: 15px;
  padding: 20px;
  width: 250px;
  margin: 20px auto;
  text-align: center;
  color: #fff;
  overflow: hidden;
  background-image: url("/explosion-bg.jpg");
  background-size: cover;
  background-position: center;
  animation: float 3s ease-in-out infinite;
  box-shadow: 0 0 20px #ffdd55;
}

.card h2 {
  font-size: 24px;
  font-weight: 900;
  color: #FFDE00;
  -webkit-text-stroke: 1px #1A4599;
  text-transform: uppercase;
  text-shadow: 2px 2px 0 #00000033;
  margin: 10px 0;
}

.card p {
  position: relative;
  z-index: 1;
}

.card .sprite {
  width: 120px;
  display: block;
  margin: 10px auto;
  position: relative;
  z-index: 1;
  animation: bounce 2s ease-in-out infinite;
}

button{
  margin-top: 10px;
  padding: 5px 10px;
  border-radius: 8px;
  border: none;
  background: #ffdd55;
  color: #222;
  cursor: pointer;
  font-weight: bold;
  z-index: 1;
  position: relative;
}
button:hover{
  background: #fff066;
}
</style>