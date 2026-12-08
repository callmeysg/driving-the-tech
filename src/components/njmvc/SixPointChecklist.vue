<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { CheckSquare, RotateCcw } from 'lucide-vue-next';
import { ROAD_TEST_CHECKLIST } from '@/data/njmvc';

const STORAGE_KEY = 'kilmer-njmvc-checklist-v1';
const checkedIds = ref<string[]>([]);

onMounted(() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) checkedIds.value = parsed;
    }
  } catch {
    // Ignore storage restriction
  }
});

watch(
  checkedIds,
  (val) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(val));
    } catch {
      // Ignore storage restriction
    }
  },
  { deep: true },
);

const readyCount = computed(() => checkedIds.value.length);

function resetChecklist() {
  checkedIds.value = [];
}
</script>

<template>
  <section class="border-y border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-12 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <div class="rounded-[4px] border border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8">
        <div class="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div class="space-y-1">
            <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-gold-ink)]">
              <CheckSquare class="h-4 w-4" aria-hidden="true" />
              <span>Test-Day Document Checklist</span>
            </div>
            <h2 class="type-h3 text-[var(--brand-navy)]">
              NJMVC 6 Points of ID &amp; Road Test Requirements
            </h2>
            <p class="text-sm text-[var(--ink-secondary)]">
              NJMVC rejects students missing any original document. Check off each item as you prepare.
            </p>
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <span class="rounded-[2px] border border-[var(--brand-navy)]/20 bg-[var(--brand-blue-tint)] px-3 py-1.5 text-xs font-bold text-[var(--brand-navy)] tabular-nums">
              {{ readyCount }} / {{ ROAD_TEST_CHECKLIST.length }} Ready
            </span>
            <button
              v-if="readyCount > 0"
              type="button"
              class="tactile inline-flex items-center gap-1 rounded-[3px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]"
              @click="resetChecklist"
            >
              <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div class="mt-6 grid gap-3 sm:grid-cols-2">
          <label
            v-for="item in ROAD_TEST_CHECKLIST"
            :key="item.id"
            class="tactile flex cursor-pointer items-start gap-3 rounded-[3px] border p-4 transition-colors"
            :class="
              checkedIds.includes(item.id)
                ? 'border-[var(--status-success)]/50 bg-[var(--status-success-bg)]/60'
                : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
            "
          >
            <input
              v-model="checkedIds"
              type="checkbox"
              :value="item.id"
              class="mt-1 h-4 w-4 shrink-0 rounded-[2px] accent-[var(--status-success)]"
            />
            <span>
              <strong
                class="block text-sm font-semibold"
                :class="checkedIds.includes(item.id) ? 'line-through text-[var(--ink-muted)]' : 'text-[var(--ink-primary)]'"
              >
                {{ item.label }}
              </strong>
              <span class="mt-0.5 block text-xs leading-relaxed text-[var(--ink-secondary)]">
                {{ item.detail }}
              </span>
            </span>
          </label>
        </div>
      </div>
    </div>
  </section>
</template>
