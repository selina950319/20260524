<script setup>
import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/**
 * 📚 課程
 */
const lessons = ref([
  { id: 1, title: '五十音（平假名＋片假名）' },
  { id: 2, title: '基本問候語' },
  { id: 3, title: '動詞ます形' },
  { id: 4, title: '日常會話' }
])

/**
 * 💾 已完成（記憶）
 */
const completed = ref(
  JSON.parse(localStorage.getItem('completedLessons')) || []
)

/**
 * 🔄 自動存檔
 */
watch(
  completed,
  (val) => {
    localStorage.setItem(
      'completedLessons',
      JSON.stringify(val)
    )
  },
  { deep: true }
)

/**
 * ✅ 切換完成
 */
const toggleComplete = (id) => {
  if (completed.value.includes(id)) {
    completed.value =
      completed.value.filter(i => i !== id)
  } else {
    completed.value.push(id)
  }
}

/**
 * 🚀 進入學習（你要的功能保留）
 */
const goLesson = (id) => {
  router.push(`/lesson/${id}`)
}

/**
 * 🧪 測驗
 */
const goQuiz = () => {
  router.push('/quiz')
}

/**
 * 📊 進度
 */
const progress = computed(() => {
  return Math.round(
    (completed.value.length / lessons.value.length) * 100
  )
})

/**
 * 🧠 等級
 */
const levelText = computed(() => {
  const p = progress.value
  if (p === 100) return '👑 全熟練'
  if (p >= 70) return '🥈 進階'
  if (p >= 40) return '🥉 初級'
  return '🌱 新手'
})

/**
 * 🧨 重置學習
 */
const resetProgress = () => {
  const ok = confirm('確定要重新開始嗎？')

  if (ok) {
    completed.value = []
    localStorage.removeItem('completedLessons')
  }
}
</script>

<template>
  <div class="home">

    <h1>🇯🇵 日文學習系統</h1>

    <p class="level">學習程度：{{ levelText }}</p>

    <p>完成度：{{ progress }}%</p>

    <!-- 📊 進度條 -->
    <div class="bar">
      <div class="fill" :style="{ width: progress + '%' }"></div>
    </div>

    <!-- 🚀 功能按鈕 -->
    <div class="actions">

      <button class="quiz-btn" @click="goQuiz">
        🧪 前往測驗
      </button>

      <button class="reset-btn" @click="resetProgress">
        ♻️ 重新開始
      </button>

    </div>

    <!-- 📚 課程 -->
    <div class="grid">

      <div
        v-for="lesson in lessons"
        :key="lesson.id"
        class="card"
      >

        <h3>{{ lesson.title }}</h3>

        <!-- ✔ 完成 -->
        <label>
          <input
            type="checkbox"
            :checked="completed.includes(lesson.id)"
            @change="toggleComplete(lesson.id)"
          />
          已完成
        </label>

        <!-- 🚀 進入學習（已保留） -->
        <button class="learn-btn" @click="goLesson(lesson.id)">
          進入學習
        </button>

      </div>

    </div>

  </div>
</template>

<style scoped>
.home {
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg,#0b1220,#1e3a8a);
  color: white;
}

h1 {
  font-size: 40px;
}

.level {
  font-size: 20px;
  color: #facc15;
}

/* 進度條 */
.bar {
  width: 100%;
  height: 14px;
  background: rgba(255,255,255,0.2);
  border-radius: 10px;
  overflow: hidden;
  margin: 20px 0;
}

.fill {
  height: 100%;
  background: #60a5fa;
  transition: width .4s ease;
}

/* 按鈕區 */
.actions {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

/* 測驗 */
.quiz-btn {
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: #22c55e;
  color: white;
  cursor: pointer;
}

/* 重置 */
.reset-btn {
  padding: 12px 16px;
  border: none;
  border-radius: 12px;
  background: #ef4444;
  color: white;
  cursor: pointer;
}

/* 進入學習 */
.learn-btn {
  margin-top: 10px;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  background: #60a5fa;
  color: white;
  cursor: pointer;
}

.quiz-btn:hover,
.reset-btn:hover,
.learn-btn:hover {
  transform: scale(1.05);
}

/* 卡片 */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
  gap: 20px;
}

.card {
  background: rgba(255,255,255,0.08);
  padding: 20px;
  border-radius: 16px;
}
</style>