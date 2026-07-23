<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  HeartHandshake,
  RotateCcw,
  UserRound,
} from 'lucide-vue-next'
import { buildQuestions, languages } from './data/questions'

const STORAGE_KEY = 'five-love-languages-progress'
const languageCodes = Object.keys(languages)

const phase = ref('intro')
const role = ref(null)
const currentIndex = ref(0)
const answers = ref(Array(30).fill(null))
const showReview = ref(false)
const questionPanel = ref(null)

const partnerPronoun = computed(() => (role.value === 'husband' ? '她' : '他'))
const roleLabel = computed(() => (role.value === 'husband' ? '丈夫' : '妻子'))
const questions = computed(() => buildQuestions(partnerPronoun.value))
const currentQuestion = computed(() => questions.value[currentIndex.value])
const selectedAnswer = computed(() => answers.value[currentIndex.value])
const answeredCount = computed(() => answers.value.filter(Boolean).length)
const progressPercent = computed(() => (answeredCount.value / questions.value.length) * 100)

const scores = computed(() => {
  const totals = Object.fromEntries(languageCodes.map((code) => [code, 0]))
  answers.value.forEach((answer) => {
    if (answer in totals) totals[answer] += 1
  })
  return totals
})

const rankedLanguages = computed(() =>
  Object.values(languages)
    .map((language) => ({ ...language, score: scores.value[language.code] }))
    .sort((a, b) => b.score - a.score || a.code.localeCompare(b.code)),
)

const highestScore = computed(() => rankedLanguages.value[0]?.score ?? 0)
const primaryLanguages = computed(() =>
  rankedLanguages.value.filter((language) => language.score === highestScore.value),
)
const primaryNames = computed(() => primaryLanguages.value.map((language) => language.name).join('与'))
const resultLead = computed(() => {
  if (primaryLanguages.value.length === 1) {
    return primaryLanguages.value[0].shortDescription
  }
  return '这些表达方式对你同样重要。具体情境不同时，你感受爱的入口也会变化。'
})

function focusQuestion() {
  nextTick(() => questionPanel.value?.focus())
}

function startQuiz(selectedRole) {
  role.value = selectedRole
  answers.value = Array(30).fill(null)
  currentIndex.value = 0
  phase.value = 'quiz'
  showReview.value = false
  focusQuestion()
}

function chooseOption(code) {
  answers.value[currentIndex.value] = code
}

function nextQuestion() {
  if (!selectedAnswer.value) return

  if (currentIndex.value === questions.value.length - 1) {
    phase.value = 'results'
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  currentIndex.value += 1
  focusQuestion()
}

function previousQuestion() {
  if (currentIndex.value === 0) return
  currentIndex.value -= 1
  focusQuestion()
}

function restartQuiz() {
  if (answeredCount.value > 0) {
    const confirmed = window.confirm('重新开始会清除当前答案，是否继续？')
    if (!confirmed) return
  }

  localStorage.removeItem(STORAGE_KEY)
  role.value = null
  phase.value = 'intro'
  currentIndex.value = 0
  answers.value = Array(30).fill(null)
  showReview.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function selectedOptionAt(index) {
  return questions.value[index].options.find((option) => option.code === answers.value[index])
}

function persistProgress() {
  if (!role.value) return
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      role: role.value,
      phase: phase.value,
      currentIndex: currentIndex.value,
      answers: answers.value,
    }),
  )
}

onMounted(() => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    const validRole = saved?.role === 'husband' || saved?.role === 'wife'
    const validAnswers =
      Array.isArray(saved?.answers) &&
      saved.answers.length === 30 &&
      saved.answers.every((answer) => answer === null || languageCodes.includes(answer))

    if (!validRole || !validAnswers) return

    role.value = saved.role
    answers.value = saved.answers
    currentIndex.value = Math.min(Math.max(Number(saved.currentIndex) || 0, 0), 29)
    phase.value = saved.phase === 'results' && saved.answers.every(Boolean) ? 'results' : 'quiz'
  } catch {
    localStorage.removeItem(STORAGE_KEY)
  }
})

watch([role, phase, currentIndex, answers], persistProgress, { deep: true })
</script>

<template>
  <main class="app-shell">
    <header class="site-header">
      <div class="brand-lockup" aria-label="爱的五种语言测评">
        <span class="brand-mark" aria-hidden="true">
          <HeartHandshake :size="21" :stroke-width="1.8" />
        </span>
        <span class="brand-name">五语</span>
        <span class="brand-description">伴侣沟通测评</span>
      </div>

      <button
        v-if="phase !== 'intro'"
        class="header-action"
        type="button"
        title="重新开始测评"
        @click="restartQuiz"
      >
        <RotateCcw :size="17" :stroke-width="1.8" />
        <span>重新开始</span>
      </button>
      <span v-else class="header-meta">30 题，约 6 分钟</span>
    </header>

    <Transition name="page" mode="out-in">
      <section v-if="phase === 'intro'" key="intro" class="intro-view">
        <div class="intro-copy">
          <p class="eyebrow">爱的五种语言</p>
          <h1>听见爱，原来有不同的语言。</h1>
          <p class="intro-lead">
            在两种表达中，选择更能让你感受到爱的那一种。
          </p>
          <div class="intro-note">
            <span>没有标准答案</span>
            <span>请以当下的真实感受作答</span>
          </div>
        </div>

        <div class="role-selector" aria-labelledby="role-title">
          <div class="role-heading">
            <span class="selection-step">01</span>
            <div>
              <h2 id="role-title">先选择你的身份</h2>
              <p>题目会自动使用对应的伴侣称谓。</p>
            </div>
          </div>

          <div class="role-options">
            <button class="role-option" type="button" @click="startQuiz('husband')">
              <span class="role-icon" aria-hidden="true">
                <UserRound :size="23" :stroke-width="1.7" />
              </span>
              <span class="role-option-copy">
                <strong>我是丈夫</strong>
                <small>以丈夫视角作答</small>
              </span>
              <ArrowRight class="role-arrow" :size="20" :stroke-width="1.7" />
            </button>

            <button class="role-option" type="button" @click="startQuiz('wife')">
              <span class="role-icon" aria-hidden="true">
                <UserRound :size="23" :stroke-width="1.7" />
              </span>
              <span class="role-option-copy">
                <strong>我是妻子</strong>
                <small>以妻子视角作答</small>
              </span>
              <ArrowRight class="role-arrow" :size="20" :stroke-width="1.7" />
            </button>
          </div>
        </div>
      </section>

      <section v-else-if="phase === 'quiz'" key="quiz" class="quiz-view">
        <div class="quiz-topline">
          <span>{{ roleLabel }}视角</span>
          <span aria-live="polite">{{ currentIndex + 1 }} / {{ questions.length }}</span>
        </div>
        <div class="progress-line" aria-hidden="true">
          <span :style="{ width: `${progressPercent}%` }"></span>
        </div>

        <div class="quiz-layout">
          <aside class="quiz-context">
            <span class="question-count">{{ String(currentIndex + 1).padStart(2, '0') }}</span>
            <p>{{ answeredCount }} 题已作答</p>
            <p class="context-note">当两个选项都很像你时，选择“更希望发生”的那一个。</p>
          </aside>

          <article ref="questionPanel" class="question-panel" tabindex="-1">
            <p class="question-label">这一题，哪种感受对你更重要？</p>
            <div class="option-list">
              <button
                v-for="option in currentQuestion.options"
                :key="option.code"
                class="answer-option"
                :class="{ selected: selectedAnswer === option.code }"
                type="button"
                :aria-pressed="selectedAnswer === option.code"
                @click="chooseOption(option.code)"
              >
                <span class="option-code">{{ option.code }}</span>
                <span class="option-text">{{ option.text }}</span>
                <span class="option-check" aria-hidden="true">
                  <Check v-if="selectedAnswer === option.code" :size="18" :stroke-width="2" />
                </span>
              </button>
            </div>

            <div class="question-actions">
              <button
                class="button button-secondary"
                type="button"
                :disabled="currentIndex === 0"
                @click="previousQuestion"
              >
                <ArrowLeft :size="18" :stroke-width="1.8" />
                <span>上一题</span>
              </button>
              <button
                class="button button-primary"
                type="button"
                :disabled="!selectedAnswer"
                @click="nextQuestion"
              >
                <span>{{ currentIndex === questions.length - 1 ? '查看结果' : '下一题' }}</span>
                <ArrowRight :size="18" :stroke-width="1.8" />
              </button>
            </div>
          </article>
        </div>
      </section>

      <section v-else key="results" class="results-view">
        <div class="result-hero">
          <div class="result-heading">
            <p class="eyebrow">{{ roleLabel }}的测评结果</p>
            <h1 :class="{ compact: primaryLanguages.length > 2 }">
              你更容易从“{{ primaryNames }}”中感受到爱
            </h1>
            <p>{{ resultLead }}</p>
          </div>
          <div class="result-score" aria-label="最高得分">
            <span class="score-number">{{ highestScore }}</span>
            <span class="score-total">/ 12</span>
            <small>{{ primaryLanguages.length > 1 ? '并列最高分' : '最高分' }}</small>
          </div>
        </div>

        <div class="result-grid">
          <section class="score-board" aria-labelledby="score-title">
            <div class="section-heading">
              <h2 id="score-title">五种爱语分布</h2>
              <p>30 次选择的完整计数</p>
            </div>
            <ol class="score-list">
              <li
                v-for="(language, index) in rankedLanguages"
                :key="language.code"
                :class="{ leading: language.score === highestScore }"
              >
                <span class="rank">{{ index + 1 }}</span>
                <span class="language-code">{{ language.code }}</span>
                <span class="language-name">
                  <strong>{{ language.name }}</strong>
                  <small v-if="language.score === highestScore">主要爱语</small>
                </span>
                <span class="language-score">
                  <strong>{{ String(language.score).padStart(2, '0') }}</strong>
                  <small>次</small>
                </span>
              </li>
            </ol>
          </section>

          <section class="result-guidance" aria-labelledby="guidance-title">
            <div class="section-heading">
              <h2 id="guidance-title">把结果带进关系里</h2>
              <p>爱语不是标签，它是一个更容易说清需要的起点。</p>
            </div>

            <div class="guidance-list">
              <article v-for="language in primaryLanguages" :key="language.code">
                <span class="guidance-code">{{ language.code }}</span>
                <div>
                  <h3>{{ language.name }}</h3>
                  <p>{{ language.action }}</p>
                  <blockquote>“{{ language.phrase }}”</blockquote>
                </div>
              </article>
            </div>
          </section>
        </div>

        <section class="answer-review" aria-labelledby="review-title">
          <button
            class="review-toggle"
            type="button"
            :aria-expanded="showReview"
            aria-controls="review-content"
            @click="showReview = !showReview"
          >
            <span>
              <strong id="review-title">我的 30 项选择</strong>
              <small>查看每道题的实际答案</small>
            </span>
            <ChevronUp v-if="showReview" :size="20" :stroke-width="1.8" />
            <ChevronDown v-else :size="20" :stroke-width="1.8" />
          </button>

          <div v-if="showReview" id="review-content" class="review-content">
            <article v-for="(question, index) in questions" :key="index" class="review-item">
              <span class="review-number">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="review-code">{{ answers[index] }}</span>
              <p>{{ selectedOptionAt(index)?.text }}</p>
            </article>
          </div>
        </section>

        <div class="result-footer">
          <p>结果反映当下偏好，不是对关系或人格的诊断。</p>
          <button class="button button-primary" type="button" @click="restartQuiz">
            <RotateCcw :size="17" :stroke-width="1.8" />
            <span>重新测一次</span>
          </button>
        </div>
      </section>
    </Transition>
  </main>
</template>
