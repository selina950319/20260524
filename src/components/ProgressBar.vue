<script setup>
defineProps({
  progress: Number
})
</script>

<template>
  <div class="bar">
    <div class="fill" :style="{ width: progress + '%' }"></div>
  </div>
</template>

<style scoped>
.bar {
  width: 100%;
  height: 12px;
  background: rgba(255,255,255,0.2);
  border-radius: 999px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg,#38bdf8,#22c55e);
  transition: 0.3s;
}
</style>