<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

/**
 * 📘 判斷純假名（不處理）
 */
const kanaOnly = /^[ぁ-んァ-ンー]+$/

/**
 * 📘 漢字ふりがな表（維持你原本架構，只補一個關鍵修正）
 */
const kanjiMap = {
  食: 'た',
  行: 'い',
  見: 'み',
  聞: 'き',
  来: 'き',
  買: 'か',
  書: 'か',
  読: 'よ',
  話: 'はな',

  日: 'に',
  本: 'ほん',
  語: 'ご',

  少: 'すこ',
  分: 'わか',

  何: 'なん',
  助: 'たす',

  // ✅ ⭐ 這一行就是你要的修正
  願: 'ねが'
}

/**
 * 📘 只對漢字加 ruby（不動邏輯）
 */
const toRuby = (text) => {
  if (kanaOnly.test(text)) return text

  return text
    .split('')
    .map(char => {
      if (kanjiMap[char]) {
        return `<ruby>${char}<rt>${kanjiMap[char]}</rt></ruby>`
      }
      return char
    })
    .join('')
}

/**
 * 📚 課程資料（完全不動）
 */
const lessons = {
  1: {
    title: '五十音完整表（平假名＋片假名）',
    hiragana: [
      ['あ','a'],['い','i'],['う','u'],['え','e'],['お','o'],
      ['か','ka'],['き','ki'],['く','ku'],['け','ke'],['こ','ko'],
      ['さ','sa'],['し','shi'],['す','su'],['せ','se'],['そ','so'],
      ['た','ta'],['ち','chi'],['つ','tsu'],['て','te'],['と','to'],
      ['な','na'],['に','ni'],['ぬ','nu'],['ね','ne'],['の','no'],
      ['は','ha'],['ひ','hi'],['ふ','fu'],['へ','he'],['ほ','ho'],
      ['ま','ma'],['み','mi'],['む','mu'],['め','me'],['も','mo'],
      ['や','ya'],['ゆ','yu'],['よ','yo'],
      ['ら','ra'],['り','ri'],['る','ru'],['れ','re'],['ろ','ro'],
      ['わ','wa'],['を','wo'],['ん','n']
    ],
    katakana: [
      ['ア','a'],['イ','i'],['ウ','u'],['エ','e'],['オ','o'],
      ['カ','ka'],['キ','ki'],['ク','ku'],['ケ','ke'],['コ','ko'],
      ['サ','sa'],['シ','shi'],['ス','su'],['セ','se'],['ソ','so'],
      ['タ','ta'],['チ','chi'],['ツ','tsu'],['テ','te'],['ト','to'],
      ['ナ','na'],['ニ','ni'],['ヌ','nu'],['ネ','ne'],['ノ','no'],
      ['ハ','ha'],['ヒ','hi'],['フ','fu'],['ヘ','he'],['ホ','ho'],
      ['マ','ma'],['ミ','mi'],['ム','mu'],['メ','me'],['モ','mo'],
      ['ヤ','ya'],['ユ','yu'],['ヨ','yo'],
      ['ラ','ra'],['リ','ri'],['ル','ru'],['レ','re'],['ロ','ro'],
      ['ワ','wa'],['ヲ','wo'],['ン','n']
    ]
  },

  2: {
    title: '基本問候語',
    words: [
      ['こんにちは', '你好'],
      ['おはようございます', '早安'],
      ['こんばんは', '晚安'],
      ['さようなら', '再見'],
      ['ありがとう', '謝謝'],
      ['すみません', '不好意思'],
      ['はじめまして', '初次見面'],
      ['よろしくお願いします', '請多指教']
    ]
  },

  3: {
    title: '動詞ます形',
    words: [
      ['食べます', '吃'],
      ['行きます', '去'],
      ['見ます', '看'],
      ['聞きます', '聽'],
      ['します', '做'],
      ['来ます（きます）', '來'],
      ['買います', '買'],
      ['読みます', '讀'],
      ['書きます', '寫'],
      ['話します', '說話']
    ]
  },

  4: {
    title: '日常會話',
    words: [
      ['これは何ですか', '這是什麼？'],
      ['トイレはどこですか', '廁所在哪裡？'],
      ['いくらですか', '多少錢？'],
      ['日本語が少し分かります', '我懂一點日文'],
      ['助けてください', '請幫助我'],
      ['よろしくお願いします', '請多指教']
    ]
  }
}

const lesson = lessons[route.params.id] || null
</script>

<template>
  <div class="page">

    <div v-if="!lesson">
      <h1>找不到課程</h1>
      <button @click="router.push('/')">回首頁</button>
    </div>

    <div v-else class="box">

      <h1>{{ lesson.title }}</h1>

      <div v-if="lesson.hiragana">
        <h2>平假名</h2>
        <div class="grid">
          <div v-for="(h,i) in lesson.hiragana" :key="i" class="card">
            <div class="big">{{ h[0] }}</div>
            <div class="small">{{ h[1] }}</div>
          </div>
        </div>

        <h2>片假名</h2>
        <div class="grid">
          <div v-for="(k,i) in lesson.katakana" :key="i" class="card">
            <div class="big">{{ k[0] }}</div>
            <div class="small">{{ k[1] }}</div>
          </div>
        </div>
      </div>

      <div v-else>
        <div v-for="(w,i) in lesson.words" :key="i" class="row">
          <div class="jp" v-html="toRuby(w[0])"></div>
          <div class="zh">{{ w[1] }}</div>
        </div>
      </div>

      <button class="back" @click="router.push('/')">
        ← 回首頁
      </button>

    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  background: #0b1220;
  color: white;
  display: flex;
  justify-content: center;
  padding: 20px;
}

.box {
  width: 100%;
  max-width: 1000px;
  background: rgba(255,255,255,0.06);
  padding: 30px;
  border-radius: 20px;
}

h1 { font-size: 32px; }
h2 { color: #93c5fd; margin-top: 20px; }

.grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.card {
  background: rgba(255,255,255,0.08);
  padding: 10px;
  border-radius: 10px;
  text-align: center;
}

.big { font-size: 26px; }
.small { color: #93c5fd; }

.row {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  margin: 6px 0;
  background: rgba(255,255,255,0.08);
  border-radius: 10px;
}

.jp { font-size: 20px; }
.zh { color: #93c5fd; }

ruby { font-size: 22px; }
rt { font-size: 12px; color: #93c5fd; }

.back {
  margin-top: 20px;
  padding: 10px;
}
</style>