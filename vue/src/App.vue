<script setup>
import { ref } from 'vue'
import Line from './components/Line.vue'
import Sqwore from './components/Sqwore.vue'
import Chisla from './components/Chisla.vue'
import Sistema from './components/Sistema.vue'

const page = ref('')
</script>

<template>
  <div class="wrapper">
    <header class="header">
      <h1>Пр немощь неграмотный, это тебе помощь</h1>
      <nav class="tabs">
        <button :class="{ active: page == 'line' }" @click="page = 'line'">Линейные уравнения</button>
        <button :class="{ active: page == 'sqwore' }" @click="page = 'sqwore'">Квадратные уравнения</button>
        <button :class="{ active: page == 'chisla' }" @click="page = 'chisla'">Множители числа</button>
        <button :class="{ active: page == 'sistema' }" @click="page = 'sistema'">Системы счисления</button>
      </nav>
    </header>

    <main v-if="page" class="card">
      <Line v-if="page == 'line'" />
      <Sqwore v-if="page == 'sqwore'" />
      <Chisla v-if="page == 'chisla'" />
      <Sistema v-if="page == 'sistema'" />
    </main>
  </div>
</template>


