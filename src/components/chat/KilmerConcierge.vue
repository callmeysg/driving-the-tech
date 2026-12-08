<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { MessageSquare, X, Send, RotateCcw, ArrowRight, Loader2 } from 'lucide-vue-next';
import { SCHOOL } from '@/data/school';
import {
  INITIAL_SUGGESTIONS,
  resolveAdvisorQuery,
  type AdvisorAction,
  type AdvisorTopic,
} from '@/lib/advisorEngine';

interface ChatMessage {
  id: number;
  sender: 'user' | 'advisor';
  text: string;
  bullets?: string[];
  actions?: AdvisorAction[];
}

const isOpen = ref(false);
const inputText = ref('');
const isThinking = ref(false);
const thinkingLabel = ref('');
const lastTopic = ref<AdvisorTopic | null>(null);
const activeSuggestions = ref<string[]>([...INITIAL_SUGGESTIONS]);

const messages = ref<ChatMessage[]>([
  {
    id: 1,
    sender: 'advisor',
    text: `Welcome to **${SCHOOL.name}** (NJ Lic. #${SCHOOL.licenseNumber}). Ask me about course pricing, 16-year-old NJ permit rules, Edison road test cars, or pick-up areas.`,
  },
]);

const launcherRef = ref<HTMLButtonElement | null>(null);
const inputRef = ref<HTMLInputElement | null>(null);
const scrollBodyRef = ref<HTMLElement | null>(null);

let timers: number[] = [];
let nextId = 2;

function clearPendingTimers() {
  for (const id of timers) {
    window.clearTimeout(id);
  }
  timers = [];
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatRichText(raw: string): string {
  const safe = escapeHtml(raw);
  return safe
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-[var(--brand-navy)]">$1</strong>')
    .replace(/\*(.+?)\*/g, '<em class="italic text-[var(--ink-muted)]">$1</em>');
}

async function scrollToBottom() {
  await nextTick();
  if (scrollBodyRef.value) {
    scrollBodyRef.value.scrollTop = scrollBodyRef.value.scrollHeight;
  }
}

function toggleChat() {
  isOpen.value = !isOpen.value;
  if (isOpen.value) {
    nextTick(() => {
      scrollToBottom();
      inputRef.value?.focus();
    });
  }
}

function closeChat() {
  isOpen.value = false;
  nextTick(() => launcherRef.value?.focus());
}

function resetChat() {
  clearPendingTimers();
  isThinking.value = false;
  thinkingLabel.value = '';
  lastTopic.value = null;
  activeSuggestions.value = [...INITIAL_SUGGESTIONS];
  messages.value = [
    {
      id: nextId++,
      sender: 'advisor',
      text: `Welcome to **${SCHOOL.name}** (NJ Lic. #${SCHOOL.licenseNumber}). Ask me about course pricing, 16-year-old NJ permit rules, Edison road test cars, or pick-up areas.`,
    },
  ];
  nextTick(() => scrollToBottom());
}

function submitQuery(prefill?: string) {
  const query = (prefill ?? inputText.value).trim();
  if (!query || isThinking.value) return;

  if (!prefill) inputText.value = '';

  messages.value.push({
    id: nextId++,
    sender: 'user',
    text: query,
  });

  const plan = resolveAdvisorQuery(query, lastTopic.value);
  lastTopic.value = plan.topic;

  isThinking.value = true;
  thinkingLabel.value = plan.thinkingSteps[0] ?? 'Checking Kilmer Driving School info…';
  scrollToBottom();

  clearPendingTimers();

  if (plan.thinkingSteps.length > 1) {
    const midTimer = window.setTimeout(() => {
      thinkingLabel.value = plan.thinkingSteps[1];
      scrollToBottom();
    }, Math.round(plan.delayMs * 0.45));
    timers.push(midTimer);
  }

  const doneTimer = window.setTimeout(() => {
    isThinking.value = false;
    thinkingLabel.value = '';
    messages.value.push({
      id: nextId++,
      sender: 'advisor',
      text: plan.answer,
      bullets: plan.bullets,
      actions: plan.actions,
    });
    activeSuggestions.value = plan.suggestions;
    scrollToBottom();
  }, plan.delayMs);
  timers.push(doneTimer);
}

function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    submitQuery();
  }
}

function onWindowKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) {
    closeChat();
  }
}

onMounted(() => {
  window.addEventListener('keydown', onWindowKeydown);
});

onUnmounted(() => {
  clearPendingTimers();
  window.removeEventListener('keydown', onWindowKeydown);
});
</script>

<template>
  <div class="no-print">
    <!-- Launcher Button -->
    <button
      ref="launcherRef"
      type="button"
      aria-controls="kilmer-advisor-panel"
      :aria-expanded="isOpen"
      class="tactile fixed right-3 bottom-[4.6rem] z-45 inline-flex items-center gap-2.5 rounded-[3px] border border-[#C4932B]/70 bg-[var(--brand-navy)] px-4 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-chrome)] hover:bg-[var(--brand-blue)] lg:right-6 lg:bottom-6"
      @click="toggleChat"
    >
      <span class="h-2 w-2 rounded-[1px] bg-[#34D399]" aria-hidden="true"></span>
      <MessageSquare class="h-4 w-4 text-[#E5B84B]" aria-hidden="true" />
      <span>{{ isOpen ? 'Close Advisor' : 'Ask Kilmer Desk' }}</span>
    </button>

    <!-- Concierge Panel -->
    <section
      v-if="isOpen"
      id="kilmer-advisor-panel"
      role="dialog"
      aria-label="Kilmer Student Advisor"
      class="fixed inset-x-3 bottom-[8.1rem] z-50 flex h-[min(32rem,calc(100dvh-10rem))] flex-col rounded-[4px] border border-[var(--border-strong)] bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:w-[24.5rem] lg:bottom-[5.25rem]"
    >
      <!-- Header -->
      <div class="flex items-center justify-between border-b border-white/10 bg-[var(--brand-navy)] px-4 py-3 text-white rounded-t-[3px]">
        <div>
          <div class="flex items-center gap-2">
            <span class="h-2 w-2 rounded-[1px] bg-[#34D399]" aria-hidden="true"></span>
            <h2 class="text-sm font-bold tracking-tight">Kilmer Student Advisor</h2>
          </div>
          <p class="text-[0.7rem] text-white/75">Rates, NJMVC GDL Rules &amp; Road Test Info</p>
        </div>

        <div class="flex items-center gap-1">
          <button
            type="button"
            class="tactile inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-white/75 hover:bg-white/10 hover:text-white"
            aria-label="Restart conversation"
            title="Restart conversation"
            @click="resetChat"
          >
            <RotateCcw class="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="tactile inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-white/75 hover:bg-white/10 hover:text-white"
            aria-label="Close advisor"
            @click="closeChat"
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <!-- Message Stream -->
      <div
        ref="scrollBodyRef"
        aria-live="polite"
        class="flex-1 space-y-3 overflow-y-auto bg-[var(--bg-canvas)] p-3.5 text-sm"
      >
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="flex flex-col"
          :class="msg.sender === 'user' ? 'items-end' : 'items-start'"
        >
          <div
            class="max-w-[90%] rounded-[3px] px-3.5 py-2.5 leading-relaxed"
            :class="
              msg.sender === 'user'
                ? 'bg-[var(--brand-navy)] text-white'
                : 'border border-[var(--border-hairline)] border-l-[3px] border-l-[var(--brand-gold)] bg-white text-[var(--ink-primary)] shadow-xs'
            "
          >
            <p v-if="msg.sender === 'user'">{{ msg.text }}</p>
            <div v-else class="space-y-2">
              <p v-html="formatRichText(msg.text)"></p>

              <ul v-if="msg.bullets && msg.bullets.length > 0" class="space-y-1 border-t border-[var(--border-hairline)] pt-2 text-xs text-[var(--ink-secondary)]">
                <li v-for="(b, idx) in msg.bullets" :key="idx" class="flex items-start gap-1.5">
                  <span class="font-bold text-[var(--brand-gold-ink)]" aria-hidden="true">•</span>
                  <span v-html="formatRichText(b)"></span>
                </li>
              </ul>

              <div v-if="msg.actions && msg.actions.length > 0" class="flex flex-wrap gap-1.5 pt-1">
                <a
                  v-for="act in msg.actions"
                  :key="act.label"
                  :href="act.href"
                  class="tactile inline-flex items-center gap-1 rounded-[2px] px-2.5 py-1.5 text-xs font-semibold"
                  :class="
                    act.primary
                      ? 'bg-[var(--brand-navy)] text-white hover:bg-[var(--brand-blue)]'
                      : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--brand-navy)] hover:bg-[var(--bg-subtle)]'
                  "
                >
                  <span>{{ act.label }}</span>
                  <ArrowRight class="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Multi-Stage Agent Thinking Indicator -->
        <div v-if="isThinking" class="flex items-start" role="status">
          <div class="flex items-center gap-2.5 rounded-[3px] border border-[var(--border-hairline)] bg-white px-3.5 py-2.5 text-xs font-medium text-[var(--ink-secondary)] shadow-xs">
            <Loader2 class="h-3.5 w-3.5 animate-spin text-[var(--brand-blue)]" aria-hidden="true" />
            <span>{{ thinkingLabel }}</span>
          </div>
        </div>

        <!-- Quick Prompts -->
        <div v-if="!isThinking && activeSuggestions.length > 0" class="pt-1">
          <p class="mb-1.5 text-[0.68rem] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            Suggested Questions
          </p>
          <div class="flex flex-wrap gap-1.5">
            <button
              v-for="sug in activeSuggestions"
              :key="sug"
              type="button"
              class="tactile rounded-[2px] border border-[var(--border-strong)] bg-white px-2.5 py-1.5 text-left text-xs font-medium text-[var(--brand-navy)] hover:border-[var(--brand-navy)] hover:bg-[var(--brand-blue-tint)]"
              @click="submitQuery(sug)"
            >
              {{ sug }}
            </button>
          </div>
        </div>
      </div>

      <!-- Input Bar -->
      <form
        class="flex items-center gap-2 border-t border-[var(--border-hairline)] bg-white p-2.5 rounded-b-[3px]"
        @submit.prevent="submitQuery()"
      >
        <label for="kilmer-advisor-input" class="visually-hidden">Ask a driving school question</label>
        <input
          id="kilmer-advisor-input"
          ref="inputRef"
          v-model="inputText"
          type="text"
          :disabled="isThinking"
          placeholder="Ask about prices, 16yo permit, Edison road test..."
          class="min-h-[40px] flex-1 rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--brand-navy)] focus:outline-none disabled:opacity-60"
          @keydown="onInputKeydown"
        />
        <button
          type="submit"
          :disabled="isThinking || !inputText.trim()"
          aria-label="Send message"
          class="tactile inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[3px] bg-[var(--brand-navy)] text-white hover:bg-[var(--brand-blue)] disabled:opacity-45"
        >
          <Send class="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </section>
  </div>
</template>
