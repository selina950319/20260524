<script setup>
const emit = defineEmits(['start'])
</script>

<template>
  <div class="welcome">

    <div class="content">

      <h1 class="jp">
        ようこそ
      </h1>

      <h2>
        Interactive Japanese Learning
      </h2>

      <p>
        從五十音開始，打造你的日文基礎
      </p>

      <button @click="emit('start')">
        開始學習 →
      </button>

    </div>

  </div>
</template>

<style scoped>
.welcome {
  position: fixed;
  inset: 0;
  background: linear-gradient(
    135deg,
    #0f172a,
    #1e3a8a
  );

  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.content {
  text-align: center;
  color: white;
}

.jp {
  font-size: 80px;
  color: #facc15;
  margin-bottom: 20px;
}

h2 {
  font-size: 34px;
  margin-bottom: 20px;
}

p {
  font-size: 20px;
  margin-bottom: 40px;
}

button {
  padding: 15px 40px;
  border: none;
  border-radius: 50px;
  background: #60a5fa;
  color: white;
  font-size: 18px;
  cursor: pointer;
  transition: .3s;
}

button:hover {
  transform: scale(1.05);
}
</style>