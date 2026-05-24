<script setup>
defineProps({
  task: Object
})
</script>

<template>
  <div style="display:flex; gap:10px; margin:5px 0;">
    <input type="checkbox" v-model="task.done" />
    <span :style="{ textDecoration: task.done ? 'line-through' : 'none' }">
      {{ task.text }}
    </span>
  </div>
</template>