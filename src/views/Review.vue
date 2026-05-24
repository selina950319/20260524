<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/**
 * ❌ 錯題資料
 */
const wrongList = ref(
  JSON.parse(localStorage.getItem('wrongQuestions')) || []
)

/**
 * 🧠 題型分類（自動分析）
 */
const categories = computed(() => {
  const data = {
    五十音: 0,
    問候語: 0,
    動詞: 0,
    會話: 0
  }

  wrongList.value.forEach(q => {
    if (q.includes('こんにちは') || q.includes('ありがとう')) {
      data.問候語++
    } else if (q.includes('買います') || q.includes('きます')) {
      data.動詞++
    } else if (q.includes('さようなら') || q.includes('すみません')) {
      data.會話++
    } else {
      data.五十音++
    }
  })

  return data
})

/**
 * 📊 總錯題數
 */
const total = computed(() => wrongList.value.length)

/**
 * 📈 最弱類型
 */
const weakest = computed(() => {
  let maxKey = '無'
  let maxVal = 0

  Object.entries(categories.value).forEach(([k, v]) => {
    if (v > maxVal) {
      maxVal = v
      maxKey = k
    }
  })

  return maxKey
})

/**
 * 🧠 AI學習建議（加分點）
 */
const advice = computed(() => {
  if (total.value === 0) return '🎉 你沒有錯題，已達成全熟練！'

  switch (weakest.value) {
    case '動詞':
      return '📌 建議加強：動詞變化（ます形）'
    case '問候語':
      return '📌 建議加強：日常基本對話'
    case '會話':
      return '📌 建議加強：情境句型理解'
    default:
      return '📌 建議從五十音開始複習'
  }
})

/**
 * 🔁 回首頁
 */
const goHome = () => {
  router.push('/')
}

/**
 * 🔁 重新測驗錯題（超加分功能）
 */
const retryQuiz = () => {
  router.push('/quiz')
}
</script>

<template>
  <div class="review">

    <h1>📊 錯題分析中心</h1>

    <!-- 📉 基本統計 -->
    <div class="card">
      <h2>總錯題數：{{ total }}</h2>
      <p>最弱領域：{{ weakest }}</p>
    </div>

    <!-- 📊 分類統計 -->
    <div class="card">
      <h2>錯題分類</h2>

      <ul>
        <li>五十音：{{ categories.五十音 }}</li>
        <li>問候語：{{ categories.問候語 }}</li>
        <li>動詞：{{ categories.動詞 }}</li>
        <li>會話：{{ categories.會話 }}</li>
      </ul>
    </div>

    <!-- 🧠 AI建議 -->
    <div class="card highlight">
      <h2>🧠 學習建議</h2>
      <p>{{ advice }}</p>
    </div>

    <!-- ❌ 錯題列表 -->
    <div class="card">
      <h2>錯題清單</h2>

      <ul>
        <li v-for="(q,i) in wrongList" :key="i">
          ❌ {{ q }}
        </li>
      </ul>
    </div>

    <!-- 🔘 操作 -->
    <div class="actions">

      <button @click="retryQuiz">
        🔁 重新測驗
      </button>

      <button @click="goHome">
        🏠 回首頁
      </button>

    </div>

  </div>
</template>

<style scoped>
.review {
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg,#0b1220,#1e3a8a);
  color: white;
}

.card {
  background: rgba(255,255,255,0.08);
  padding: 20px;
  margin-bottom: 15px;
  border-radius: 12px;
}

.highlight {
  border: 1px solid #facc15;
}

.actions {
  display: flex;
  gap: 10px;
}

button {
  padding: 10px;
  border: none;
  background: #22c55e;
  color: white;
  border-radius: 8px;
}
</style>