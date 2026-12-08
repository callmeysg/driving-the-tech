<script setup lang="ts">
import { computed, ref } from 'vue';
import { Check, ArrowRight } from 'lucide-vue-next';

const includeSixHour = ref(true);
const includePermit = ref(true);
const roadTestOption = ref<'none' | 'edison' | 'regional'>('edison');

const lineItems = computed(() => {
  const items: Array<{ label: string; amount: number }> = [];
  if (includeSixHour.value) {
    items.push({ label: 'State-Required 6-Hour Behind-the-Wheel Course', amount: 390 });
  }
  if (includePermit.value) {
    items.push({ label: 'Permit + Registration Fees (includes FREE Vision Test)', amount: 50 });
  }
  if (roadTestOption.value === 'edison') {
    items.push({ label: 'Road Test Package — Edison DMV (Refresher + Car)', amount: 160 });
  } else if (roadTestOption.value === 'regional') {
    items.push({ label: 'Road Test Package — Eatontown / Rahway / Bakers Basin', amount: 240 });
  }
  return items;
});

const total = computed(() => lineItems.value.reduce((sum, item) => sum + item.amount, 0));

const contactHref = computed(() => {
  if (lineItems.value.length === 0) return '/contact/';
  const summary = lineItems.value.map((i) => `${i.label} ($${i.amount})`).join(' + ');
  return `/contact/?service=${encodeURIComponent(`Custom Bundle: ${summary} — Est. $${total.value}`)}`;
});
</script>

<template>
  <section class="py-8">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <div class="rounded-[4px] border border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div class="space-y-5 lg:col-span-7">
            <div class="border-b border-[var(--border-hairline)] pb-3">
              <p class="type-eyebrow text-[var(--brand-gold-ink)]">Estimate Your Fees</p>
              <h2 class="type-h3 mt-1 text-[var(--brand-navy)]">Package Cost Worksheet</h2>
            </div>

            <div class="space-y-2.5">
              <label
                class="tactile flex cursor-pointer items-start justify-between gap-4 rounded-[3px] border p-4 transition-colors"
                :class="includeSixHour ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55' : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'"
              >
                <span class="flex items-start gap-3">
                  <input
                    v-model="includeSixHour"
                    type="checkbox"
                    class="mt-1 h-4 w-4 rounded-[2px] accent-[var(--brand-navy)]"
                  />
                  <span>
                    <strong class="block text-sm font-semibold text-[var(--ink-primary)]">State-Required 6-Hour Course</strong>
                    <span class="block text-xs text-[var(--ink-secondary)]">Mandatory 6 hours behind the wheel (road test not included).</span>
                  </span>
                </span>
                <span class="text-base font-bold text-[var(--brand-navy)] tabular-nums">$390</span>
              </label>

              <label
                class="tactile flex cursor-pointer items-start justify-between gap-4 rounded-[3px] border p-4 transition-colors"
                :class="includePermit ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55' : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'"
              >
                <span class="flex items-start gap-3">
                  <input
                    v-model="includePermit"
                    type="checkbox"
                    class="mt-1 h-4 w-4 rounded-[2px] accent-[var(--brand-navy)]"
                  />
                  <span>
                    <strong class="block text-sm font-semibold text-[var(--ink-primary)]">Permit + Registration Processing</strong>
                    <span class="block text-xs text-[var(--ink-secondary)]">Includes a FREE vision test at our East Brunswick office.</span>
                  </span>
                </span>
                <span class="text-base font-bold text-[var(--brand-navy)] tabular-nums">$50</span>
              </label>

              <fieldset class="space-y-2 pt-2">
                <legend class="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Optional Road Test Package (Refresher + School Car)
                </legend>
                <div class="grid gap-2 sm:grid-cols-3">
                  <label
                    class="tactile flex cursor-pointer items-center justify-between rounded-[3px] border px-3.5 py-2.5 text-sm"
                    :class="roadTestOption === 'none' ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold' : 'border-[var(--border-hairline)]'"
                  >
                    <span class="flex items-center gap-2">
                      <input v-model="roadTestOption" type="radio" value="none" class="accent-[var(--brand-navy)]" />
                      <span>None</span>
                    </span>
                    <span class="tabular-nums text-[var(--ink-muted)]">$0</span>
                  </label>

                  <label
                    class="tactile flex cursor-pointer items-center justify-between rounded-[3px] border px-3.5 py-2.5 text-sm"
                    :class="roadTestOption === 'edison' ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold' : 'border-[var(--border-hairline)]'"
                  >
                    <span class="flex items-center gap-2">
                      <input v-model="roadTestOption" type="radio" value="edison" class="accent-[var(--brand-navy)]" />
                      <span>Edison DMV</span>
                    </span>
                    <span class="tabular-nums">$160</span>
                  </label>

                  <label
                    class="tactile flex cursor-pointer items-center justify-between rounded-[3px] border px-3.5 py-2.5 text-sm"
                    :class="roadTestOption === 'regional' ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold' : 'border-[var(--border-hairline)]'"
                  >
                    <span class="flex items-center gap-2">
                      <input v-model="roadTestOption" type="radio" value="regional" class="accent-[var(--brand-navy)]" />
                      <span>Other MVCs</span>
                    </span>
                    <span class="tabular-nums">$240</span>
                  </label>
                </div>
              </fieldset>
            </div>
          </div>

          <!-- Summary Ledger -->
          <div class="rounded-[3px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 lg:col-span-5">
            <p class="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">Estimated Fee Summary</p>

            <ul v-if="lineItems.length > 0" class="mt-4 divide-y divide-[var(--border-hairline)] text-sm">
              <li
                v-for="item in lineItems"
                :key="item.label"
                class="flex items-start justify-between gap-3 py-2.5 text-[var(--ink-secondary)]"
              >
                <span class="flex items-start gap-2">
                  <Check class="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
                  <span>{{ item.label }}</span>
                </span>
                <span class="font-semibold text-[var(--brand-navy)] tabular-nums">${{ item.amount }}</span>
              </li>
            </ul>
            <p v-else class="mt-4 text-sm text-[var(--ink-muted)]">
              Select one or more items on the left to calculate your estimate.
            </p>

            <div class="mt-4 flex items-baseline justify-between border-t-2 border-[var(--brand-navy)] pt-4">
              <span class="text-sm font-bold text-[var(--ink-primary)]">Estimated Total</span>
              <span class="font-serif-display text-3xl font-bold text-[var(--brand-navy)] tabular-nums">${{ total }}</span>
            </div>

            <p class="mt-2 text-xs text-[var(--ink-muted)]">
              Office vision screening is FREE • Free pick-up &amp; drop-off included.
            </p>

            <a
              :href="contactHref"
              class="tactile mt-5 inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-blue)]"
            >
              <span>Request This Package</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
