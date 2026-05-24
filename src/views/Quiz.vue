<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

/**
 * 🎯 題庫
 */
const pool = [
  {
    q: '「食べます」是什麼意思？',
    options: ['吃', '喝', '看', '買'],
    answer: 0
  },
  {
    q: '「行きます」是什麼意思？',
    options: ['來', '去', '說', '寫'],
    answer: 1
  },
  {
    q: '「ありがとう」是什麼意思？',
    options: ['再見', '謝謝', '你好', '請'],
    answer: 1
  },
  {
    q: '「日本語」意思是？',
    options: ['中文', '英文', '日文', '韓文'],
    answer: 2
  },
  {
    q: '「すみません」意思是？',
    options: ['不好意思', '謝謝', '再見', '早安'],
    answer: 0
  },
  {
    q: '「見る」意思是？',
    options: ['吃', '看', '走', '聽'],
    answer: 1
  },
  {
    q: '「書く」意思是？',
    options: ['寫', '買', '吃', '喝'],
    answer: 0
  },
  {
    q: '「来ます」意思是？',
    options: ['去', '來', '走', '看'],
    answer: 1
  },
  {
    q: '「いくらですか」是？',
    options: ['多少錢', '在哪裡', '是誰', '幾點'],
    answer: 0
  },
  {
    q: '「助けてください」是？',
    options: ['救命/幫我', '再見', '謝謝', '請坐'],
    answer: 0
  }
]

/**
 * 🎲 隨機 5 題
 */
const questions = computed(() => {
  return [...pool]
    .sort(() => Math.random() - 0.5)
    .slice(0, 5)
})

const index = ref(0)
const score = ref(0)
const selected = ref(null)
const status = ref(null)
const finished = ref(false)

/**
 * ❌ 錯題紀錄
 */
const wrongAnswers = ref([])

/**
 * 🎯 作答
 */
const answer = (i) => {
  if (selected.value !== null) return

  selected.value = i

  const current = questions.value[index.value]

  if (i === current.answer) {
    status.value = 'correct'
    score.value++
  } else {
    status.value = 'wrong'

    // ✅ 記錄錯題
    wrongAnswers.value.push({
      question: current.q,
      yourAnswer: current.options[i],
      correctAnswer: current.options[current.answer]
    })
  }

  setTimeout(() => {
    next()
  }, 900)
}

/**
 * ➡️ 下一題
 */
const next = () => {
  selected.value = null
  status.value = null

  if (index.value < 4) {
    index.value++
  } else {
    finished.value = true
  }
}

/**
 * 🔄 重來
 */
const restart = () => {
  index.value = 0
  score.value = 0
  selected.value = null
  status.value = null
  finished.value = false
  wrongAnswers.value = []
}
</script>

<template>
  <div class="quiz">

    <h2>日文測驗 Challenge</h2>

    <!-- 🎉 完成 -->
    <div v-if="finished" class="result">

      <h1>🎉 測驗完成</h1>

      <p class="score">
        你的分數：{{ score }} / 5
      </p>

      <!-- ❌ 錯題回顧 -->
      <div v-if="wrongAnswers.length > 0" class="review">

        <h2>❌ 錯題回顧</h2>

        <div
          v-for="(item,i) in wrongAnswers"
          :key="i"
          class="wrong-card"
        >
          <p><strong>題目：</strong>{{ item.question }}</p>

          <p class="your">
            你的答案：{{ item.yourAnswer }}
          </p>

          <p class="correct-text">
            正確答案：{{ item.correctAnswer }}
          </p>
        </div>
      </div>

      <!-- 🏆 全對 -->
      <div v-else class="perfect">
        🎊 恭喜全對！
      </div>

      <button @click="restart">
        再挑戰一次
      </button>

      <button @click="router.push('/')">
        回首頁
      </button>

    </div>

    <!-- 📘 題目 -->
    <div v-else class="card">

      <h3>
        第 {{ index + 1 }} 題 / 5
      </h3>

      <p class="q">
        {{ questions[index].q }}
      </p>

      <div class="options">
        <button
          v-for="(opt,i) in questions[index].options"
          :key="i"
          @click="answer(i)"
          :class="{
            correct: selected !== null && i === questions[index].answer && status === 'correct',
            wrong: selected === i && status === 'wrong'
          }"
        >
          {{ opt }}
        </button>
      </div>

    </div>

  </div>
</template>

<style scoped>
.quiz {
  padding: 30px;
  color: white;
  background: #0b1220;
  min-height: 100vh;
  text-align: center;
}

.card {
  margin-top: 20px;
  padding: 20px;
  background: rgba(255,255,255,0.08);
  border-radius: 16px;
}

.q {
  font-size: 22px;
  margin: 20px 0;
}

.options {
  display: grid;
  gap: 10px;
}

button {
  padding: 12px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: 0.2s;
  font-size: 16px;
}

.correct {
  background: #22c55e !important;
  transform: scale(1.05);
  box-shadow: 0 0 15px #22c55e;
}

.wrong {
  background: #ef4444 !important;
  animation: shake 0.3s;
}

@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  100% { transform: translateX(0); }
}

.result {
  margin-top: 50px;
}

.score {
  font-size: 24px;
  margin-bottom: 20px;
}

.review {
  margin-top: 30px;
}

.wrong-card {
  background: rgba(255,255,255,0.08);
  padding: 15px;
  border-radius: 14px;
  margin-bottom: 15px;
  text-align: left;
}

.your {
  color: #f87171;
}

.correct-text {
  color: #4ade80;
}

.perfect {
  font-size: 28px;
  color: gold;
  margin: 30px 0;
}
</style>