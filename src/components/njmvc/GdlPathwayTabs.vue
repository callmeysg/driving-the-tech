<script setup lang="ts">
import { computed, ref } from 'vue';
import { AlertCircle, CheckCircle2, ArrowRight } from 'lucide-vue-next';
import { GDL_PATHWAYS, type GdlPathway } from '@/data/njmvc';

const activeId = ref<GdlPathway['id']>('age16');
const tabRefs = ref<HTMLButtonElement[]>([]);

const activePathway = computed(
  () => GDL_PATHWAYS.find((p) => p.id === activeId.value) ?? GDL_PATHWAYS[0],
);

function selectTab(id: GdlPathway['id']) {
  activeId.value = id;
}

function onTabKeydown(event: KeyboardEvent, index: number) {
  let nextIndex = index;
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % GDL_PATHWAYS.length;
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + GDL_PATHWAYS.length) % GDL_PATHWAYS.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = GDL_PATHWAYS.length - 1;
  else return;

  event.preventDefault();
  activeId.value = GDL_PATHWAYS[nextIndex].id;
  tabRefs.value[nextIndex]?.focus();
}
</script>

<template>
  <section class="py-12 sm:py-14">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 space-y-5">
      <div class="max-w-2xl space-y-1.5">
        <p class="type-eyebrow text-[var(--brand-gold-ink)]">NJ Graduated Driver License (GDL)</p>
        <h2 class="type-h2 text-[var(--brand-navy)]">Select Your Age Group for Exact NJMVC Rules</h2>
      </div>

      <div
        role="tablist"
        aria-label="New Jersey GDL pathways by age"
        class="flex gap-1 overflow-x-auto border-b border-[var(--border-strong)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <button
          v-for="(path, idx) in GDL_PATHWAYS"
          :key="path.id"
          :id="`gdl-tab-${path.id}`"
          ref="tabRefs"
          type="button"
          role="tab"
          :aria-selected="activeId === path.id"
          :tabindex="activeId === path.id ? 0 : -1"
          class="tactile relative shrink-0 rounded-t-[3px] border border-b-0 px-3 py-2.5 text-xs sm:px-4 sm:py-3 sm:text-sm font-semibold transition-colors"
          :class="
            activeId === path.id
              ? 'border-[var(--border-strong)] bg-white text-[var(--brand-navy)]'
              : 'border-transparent bg-transparent text-[var(--ink-secondary)] hover:text-[var(--brand-navy)]'
          "
          @click="selectTab(path.id)"
          @keydown="onTabKeydown($event, idx)"
        >
          <span>{{ path.tabLabel }}</span>
          <span
            v-if="activeId === path.id"
            class="absolute inset-x-0 top-0 h-[3px] bg-[var(--brand-navy)]"
            aria-hidden="true"
          ></span>
        </button>
      </div>

      <div
        role="tabpanel"
        :aria-labelledby="`gdl-tab-${activePathway.id}`"
        class="rounded-b-[4px] border border-t-0 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8"
      >
        <div class="grid gap-8 lg:grid-cols-12">
          <div class="space-y-5 lg:col-span-7">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-[var(--brand-blue)]">
                {{ activePathway.badge }}
              </span>
              <h3 class="type-h3 mt-1.5 text-[var(--brand-navy)]">{{ activePathway.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {{ activePathway.summary }}
              </p>
            </div>

            <ol class="space-y-3">
              <li
                v-for="item in activePathway.steps"
                :key="item.step"
                class="rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <h4 class="text-sm font-bold text-[var(--brand-navy)]">{{ item.step }}</h4>
                <p class="mt-1 text-sm text-[var(--ink-secondary)]">{{ item.detail }}</p>
              </li>
            </ol>
          </div>

          <div class="space-y-5 lg:col-span-5">
            <div class="rounded-[3px] border border-[var(--border-hairline)] border-l-4 border-l-[var(--brand-gold)] bg-[var(--status-warning-bg)] p-5">
              <div class="flex items-center gap-2 text-sm font-bold text-[var(--status-warning)]">
                <AlertCircle class="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Key GDL Permit Restrictions</span>
              </div>
              <ul class="mt-3 space-y-2 text-sm text-[#78350f]">
                <li v-for="rule in activePathway.restrictions" :key="rule" class="flex items-start gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{{ rule }}</span>
                </li>
              </ul>
            </div>

            <div class="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5">
              <div class="flex items-center gap-2 text-sm font-bold text-[var(--brand-navy)]">
                <CheckCircle2 class="h-4 w-4 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
                <span>How Kilmer Helps</span>
              </div>
              <p class="mt-2 text-sm text-[var(--ink-secondary)]">{{ activePathway.kilmerHelp }}</p>
              <a
                href="/contact/"
                class="tactile mt-4 inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--brand-blue)]"
              >
                <span>Get Started with Kilmer</span>
                <ArrowRight class="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
