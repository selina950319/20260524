<script setup>
import { ref } from 'vue'
import WelcomeScreen from './components/WelcomeScreen.vue'

const started = ref(false)
</script>

<template>

  <WelcomeScreen
    v-if="!started"
    @start="started = true"
  />

  <router-view v-else />

</template>