<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Printer,
  Shuffle,
  BookOpen,
  ClipboardCheck,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-vue-next';
import {
  WRITTEN_TEST_CATEGORIES,
  WRITTEN_TEST_QUESTIONS,
  type QuestionCategory,
  type WrittenTestQuestion,
} from '@/data/writtenTest';

const mode = ref<'quiz' | 'sheet'>('quiz');
const selectedCategory = ref<'All' | QuestionCategory>('All');
const shuffleEnabled = ref(false);
const showAllSheetAnswers = ref(true);

const activeDeck = ref<WrittenTestQuestion[]>([...WRITTEN_TEST_QUESTIONS]);
const currentIndex = ref(0);
const selectedAnswers = ref<Record<number, number>>({});
const showResults = ref(false);

const optionLetters = ['A', 'B', 'C', 'D'] as const;

function buildDeck(category: 'All' | QuestionCategory, shuffle: boolean) {
  let list =
    category === 'All'
      ? [...WRITTEN_TEST_QUESTIONS]
      : WRITTEN_TEST_QUESTIONS.filter((q) => q.category === category);

  if (shuffle) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
  }
  activeDeck.value = list;
  currentIndex.value = 0;
  selectedAnswers.value = {};
  showResults.value = false;
}

function selectCategory(cat: 'All' | QuestionCategory) {
  selectedCategory.value = cat;
  buildDeck(cat, shuffleEnabled.value);
}

function toggleShuffle() {
  shuffleEnabled.value = !shuffleEnabled.value;
  buildDeck(selectedCategory.value, shuffleEnabled.value);
}

function restartQuiz() {
  buildDeck(selectedCategory.value, shuffleEnabled.value);
}

const currentQuestion = computed(() => activeDeck.value[currentIndex.value]);
const currentChoice = computed(() =>
  currentQuestion.value ? selectedAnswers.value[currentQuestion.value.id] : undefined,
);
const isAnswered = computed(() => currentChoice.value !== undefined);

function pickOption(optionIdx: number) {
  if (!currentQuestion.value || isAnswered.value) return;
  selectedAnswers.value = {
    ...selectedAnswers.value,
    [currentQuestion.value.id]: optionIdx,
  };
}

function nextQuestion() {
  if (currentIndex.value < activeDeck.value.length - 1) {
    currentIndex.value += 1;
  } else {
    showResults.value = true;
  }
}

function prevQuestion() {
  if (currentIndex.value > 0) {
    currentIndex.value -= 1;
  }
}

const answeredCount = computed(() => Object.keys(selectedAnswers.value).length);

const correctCount = computed(() =>
  activeDeck.value.reduce((acc, q) => {
    return acc + (selectedAnswers.value[q.id] === q.correctIndex ? 1 : 0);
  }, 0),
);

const scorePercent = computed(() => {
  if (activeDeck.value.length === 0) return 0;
  return Math.round((correctCount.value / activeDeck.value.length) * 100);
});

const passed = computed(() => scorePercent.value >= 80);

const missedQuestions = computed(() =>
  activeDeck.value.filter(
    (q) =>
      selectedAnswers.value[q.id] !== undefined &&
      selectedAnswers.value[q.id] !== q.correctIndex,
  ),
);

function printSheet() {
  window.print();
}
</script>

<template>
  <section class="py-10 sm:py-12">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 space-y-5">
      <!-- Top Controls Bar -->
      <div class="no-print flex flex-col gap-3 rounded-[4px] border border-[var(--border-strong)] bg-white p-3.5 shadow-[var(--shadow-sm)] sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Study mode" class="inline-flex rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
          <button
            type="button"
            role="tab"
            :aria-selected="mode === 'quiz'"
            class="tactile inline-flex items-center gap-2 rounded-[2px] px-4 py-2 text-sm font-semibold transition-all"
            :class="
              mode === 'quiz'
                ? 'bg-[var(--brand-navy)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            @click="mode = 'quiz'"
          >
            <ClipboardCheck class="h-4 w-4" aria-hidden="true" />
            <span>Interactive Quiz</span>
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="mode === 'sheet'"
            class="tactile inline-flex items-center gap-2 rounded-[2px] px-4 py-2 text-sm font-semibold transition-all"
            :class="
              mode === 'sheet'
                ? 'bg-[var(--brand-navy)] text-white'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            "
            @click="mode = 'sheet'"
          >
            <BookOpen class="h-4 w-4" aria-hidden="true" />
            <span>Full 34 Q&amp;A Study Sheet</span>
          </button>
        </div>

        <div v-if="mode === 'quiz'" class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="tactile inline-flex items-center gap-1.5 rounded-[3px] border px-3.5 py-2 text-xs font-semibold"
            :class="
              shuffleEnabled
                ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)] text-[var(--brand-navy)]'
                : 'border-[var(--border-strong)] bg-white text-[var(--ink-secondary)]'
            "
            :aria-pressed="shuffleEnabled"
            @click="toggleShuffle"
          >
            <Shuffle class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Shuffle: {{ shuffleEnabled ? 'On' : 'Off' }}</span>
          </button>

          <button
            type="button"
            class="tactile inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--border-strong)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            @click="restartQuiz"
          >
            <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        <div v-else class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="tactile inline-flex items-center gap-1.5 rounded-[3px] border border-[var(--border-strong)] bg-white px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)]"
            @click="showAllSheetAnswers = !showAllSheetAnswers"
          >
            <component :is="showAllSheetAnswers ? EyeOff : Eye" class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{{ showAllSheetAnswers ? 'Hide Answers' : 'Show Answers' }}</span>
          </button>

          <button
            type="button"
            class="tactile inline-flex items-center gap-1.5 rounded-[3px] bg-[var(--brand-navy)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--brand-blue)]"
            @click="printSheet"
          >
            <Printer class="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print Study Sheet</span>
          </button>
        </div>
      </div>

      <!-- MODE 1: INTERACTIVE QUIZ -->
      <div v-if="mode === 'quiz'" class="space-y-4">
        <div class="flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filter questions by topic">
          <button
            v-for="cat in WRITTEN_TEST_CATEGORIES"
            :key="cat"
            type="button"
            class="tactile shrink-0 rounded-[3px] border px-3 py-1.5 text-xs font-semibold transition-colors"
            :class="
              selectedCategory === cat
                ? 'border-[var(--brand-navy)] bg-[var(--brand-navy)] text-white'
                : 'border-[var(--border-strong)] bg-white text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
            "
            :aria-pressed="selectedCategory === cat"
            @click="selectCategory(cat)"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Results View -->
        <div
          v-if="showResults"
          class="rounded-[4px] border border-[var(--border-strong)] border-t-4 border-t-[var(--brand-navy)] bg-white p-6 shadow-[var(--shadow-md)] sm:p-9"
        >
          <div class="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div class="space-y-2">
              <span
                class="inline-block rounded-[2px] border px-3 py-1 text-xs font-bold uppercase tracking-wider"
                :class="
                  passed
                    ? 'border-[var(--status-success)]/40 bg-[var(--status-success-bg)] text-[var(--status-success)]'
                    : 'border-[var(--status-warning)]/40 bg-[var(--status-warning-bg)] text-[var(--status-warning)]'
                "
              >
                {{ passed ? 'Passing Score (80%+ NJMVC Benchmark)' : 'Keep Studying (80%+ Required to Pass)' }}
              </span>
              <h2 class="type-h2 text-[var(--brand-navy)] tabular-nums">
                Score: {{ correctCount }} / {{ activeDeck.length }} ({{ scorePercent }}%)
              </h2>
              <p class="text-sm text-[var(--ink-secondary)]">
                The official NJMVC written knowledge exam requires at least 80% correct answers.
              </p>
            </div>

            <div class="flex flex-wrap gap-3">
              <button
                type="button"
                class="tactile inline-flex items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink-primary)]"
                @click="restartQuiz"
              >
                <RotateCcw class="h-4 w-4" aria-hidden="true" />
                <span>Retake Quiz</span>
              </button>
              <a
                href="/contact/?service=6-Hour%20State%20Course%20(%24390)"
                class="tactile inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-blue)]"
              >
                <span>Schedule 6-Hour Lessons</span>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div v-if="missedQuestions.length > 0" class="mt-8 border-t border-[var(--border-hairline)] pt-6">
            <h3 class="font-serif-display text-base font-bold text-[var(--brand-navy)]">
              Review Missed Questions ({{ missedQuestions.length }})
            </h3>
            <div class="mt-4 space-y-3">
              <article
                v-for="q in missedQuestions"
                :key="q.id"
                class="rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <p class="text-sm font-semibold text-[var(--ink-primary)]">
                  #{{ q.id }}. {{ q.question }}
                </p>
                <p class="mt-1.5 text-xs text-[var(--status-error)]">
                  Your answer: {{ q.options[selectedAnswers[q.id]] }}
                </p>
                <p class="mt-1 text-xs font-semibold text-[var(--status-success)]">
                  Correct answer: {{ q.options[q.correctIndex] }}
                </p>
                <p class="mt-1.5 text-xs text-[var(--ink-secondary)]">{{ q.explanation }}</p>
              </article>
            </div>
          </div>
        </div>

        <!-- Active Question Card -->
        <div
          v-else-if="currentQuestion"
          class="rounded-[4px] border border-[var(--border-strong)] border-t-4 border-t-[var(--brand-navy)] bg-white p-6 shadow-[var(--shadow-md)] sm:p-8"
        >
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="rounded-[2px] border border-[var(--brand-navy)]/20 bg-[var(--brand-blue-tint)] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[var(--brand-navy)]">
                {{ currentQuestion.category }}
              </span>
              <span class="text-xs font-semibold text-[var(--ink-muted)] tabular-nums">
                Question {{ currentIndex + 1 }} of {{ activeDeck.length }}
              </span>
            </div>
            <div class="text-xs font-semibold text-[var(--ink-secondary)] tabular-nums">
              Correct: <strong class="text-[var(--brand-navy)]">{{ correctCount }}</strong> / {{ answeredCount }} answered
            </div>
          </div>

          <div class="mt-4 h-1.5 w-full overflow-hidden rounded-[2px] bg-[var(--bg-subtle)]">
            <div
              class="h-full bg-[var(--brand-navy)] transition-all duration-300"
              :style="{ width: `${((currentIndex + 1) / activeDeck.length) * 100}%` }"
            ></div>
          </div>

          <h2 class="mt-6 font-serif-display text-xl font-bold leading-snug text-[var(--brand-navy)] sm:text-2xl">
            <span class="text-[var(--ink-muted)] tabular-nums mr-1.5">#{{ currentQuestion.id }}.</span>
            {{ currentQuestion.question }}
          </h2>

          <div class="mt-5 space-y-2.5" role="group" aria-label="Answer choices">
            <button
              v-for="(option, idx) in currentQuestion.options"
              :key="idx"
              type="button"
              :disabled="isAnswered"
              class="tactile flex w-full items-center justify-between gap-4 rounded-[3px] border px-4 py-3.5 text-left text-sm sm:text-base transition-colors"
              :class="[
                !isAnswered
                  ? 'border-[var(--border-strong)] bg-white hover:border-[var(--brand-navy)] hover:bg-[var(--brand-blue-tint)]/35'
                  : idx === currentQuestion.correctIndex
                    ? 'border-[var(--status-success)] bg-[var(--status-success-bg)] font-semibold text-[#14532d]'
                    : idx === currentChoice
                      ? 'border-[var(--status-error)] bg-[var(--status-error-bg)] text-[#7f1d1d]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] opacity-75',
              ]"
              @click="pickOption(idx)"
            >
              <span class="flex items-start gap-3">
                <span
                  class="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] border text-xs font-bold"
                  :class="
                    isAnswered && idx === currentQuestion.correctIndex
                      ? 'border-[var(--status-success)] bg-[var(--status-success)] text-white'
                      : isAnswered && idx === currentChoice
                        ? 'border-[var(--status-error)] bg-[var(--status-error)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--brand-navy)]'
                  "
                >
                  {{ optionLetters[idx] }}
                </span>
                <span>{{ option }}</span>
              </span>

              <CheckCircle2
                v-if="isAnswered && idx === currentQuestion.correctIndex"
                class="h-5 w-5 shrink-0 text-[var(--status-success)]"
                aria-hidden="true"
              />
              <XCircle
                v-else-if="isAnswered && idx === currentChoice && idx !== currentQuestion.correctIndex"
                class="h-5 w-5 shrink-0 text-[var(--status-error)]"
                aria-hidden="true"
              />
            </button>
          </div>

          <div
            v-if="isAnswered"
            role="status"
            aria-live="polite"
            class="mt-5 rounded-[3px] border-l-4 p-4 text-sm"
            :class="
              currentChoice === currentQuestion.correctIndex
                ? 'border-l-[var(--status-success)] bg-[var(--status-success-bg)] text-[#14532d]'
                : 'border-l-[var(--status-error)] bg-[var(--status-error-bg)] text-[#7f1d1d]'
            "
          >
            <p class="font-bold">
              {{ currentChoice === currentQuestion.correctIndex ? 'Correct Answer' : 'Incorrect — NJ Driver Manual Rule:' }}
            </p>
            <p class="mt-1 leading-relaxed">{{ currentQuestion.explanation }}</p>
            <p v-if="currentQuestion.lawNote" class="mt-1.5 text-xs font-semibold opacity-85">
              Note: {{ currentQuestion.lawNote }}
            </p>
          </div>

          <div class="mt-6 flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
            <button
              type="button"
              :disabled="currentIndex === 0"
              class="tactile rounded-[3px] border border-[var(--border-strong)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] disabled:opacity-40"
              @click="prevQuestion"
            >
              Previous
            </button>

            <button
              type="button"
              class="tactile inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-blue)]"
              @click="nextQuestion"
            >
              <span>{{ currentIndex === activeDeck.length - 1 ? 'Finish & View Score' : 'Next Question' }}</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <!-- MODE 2: FULL 34 Q&A PRINTABLE STUDY SHEET -->
      <div v-else class="space-y-4">
        <div class="rounded-[4px] border border-[var(--border-strong)] bg-white p-5 shadow-[var(--shadow-sm)]">
          <h2 class="font-serif-display text-lg font-bold text-[var(--brand-navy)]">
            Complete 34-Question NJMVC Written Test Study Sheet
          </h2>
          <p class="mt-1 text-sm text-[var(--ink-secondary)]">
            Updated for current New Jersey law (including 0.08% BAC limit, 60-day new-resident rule, and complete Answer #10).
          </p>
        </div>

        <ol class="space-y-3">
          <li
            v-for="q in WRITTEN_TEST_QUESTIONS"
            :key="q.id"
            class="break-inside-avoid rounded-[4px] border border-[var(--border-strong)] bg-white p-5 shadow-xs"
          >
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-[var(--brand-blue)]">{{ q.category }}</span>
              <span v-if="q.lawNote" class="rounded-[2px] border border-[var(--brand-gold)]/40 bg-[var(--brand-gold-tint)] px-2 py-0.5 text-[0.7rem] font-semibold text-[var(--brand-gold-ink)]">
                {{ q.lawNote }}
              </span>
            </div>
            <p class="mt-1.5 font-serif-display text-base font-bold text-[var(--brand-navy)]">
              {{ q.id }}. {{ q.question }}
            </p>
            <ul class="mt-3 grid gap-1.5 sm:grid-cols-2 text-sm">
              <li
                v-for="(opt, idx) in q.options"
                :key="idx"
                class="rounded-[2px] border px-3 py-2"
                :class="
                  showAllSheetAnswers && idx === q.correctIndex
                    ? 'border-[var(--status-success)] bg-[var(--status-success-bg)] font-semibold text-[#14532d]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                "
              >
                <strong class="mr-1.5">{{ optionLetters[idx] }}.</strong>{{ opt }}
              </li>
            </ul>
            <p v-if="showAllSheetAnswers" class="mt-3 text-xs text-[var(--ink-muted)]">
              <strong class="text-[var(--status-success)]">Answer {{ optionLetters[q.correctIndex] }}:</strong>
              {{ q.explanation }}
            </p>
          </li>
        </ol>
      </div>

      <!-- Post-Test Callout -->
      <div class="no-print rounded-[4px] border-l-4 border-l-[var(--brand-gold)] bg-[var(--brand-navy)] p-6 text-white sm:p-7">
        <div class="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div class="space-y-1">
            <h2 class="font-serif-display text-lg font-bold text-white">Ready for Behind-the-Wheel Lessons?</h2>
            <p class="text-sm text-white/80">
              After you pass the NJMVC written test, contact Kilmer Driving School for your state-mandated 6-hour behind-the-wheel driving course ($390).
            </p>
          </div>
          <a
            href="/contact/?service=6-Hour%20State%20Course%20(%24390)"
            class="tactile shrink-0 rounded-[3px] bg-[var(--brand-gold)] px-5 py-3 text-sm font-bold text-[#081428] hover:brightness-105"
          >
            Schedule 6-Hour Course
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
