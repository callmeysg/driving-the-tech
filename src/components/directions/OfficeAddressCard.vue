<script setup lang="ts">
import { ref } from 'vue';
import { MapPin, Copy, Check, ExternalLink, CarFront } from 'lucide-vue-next';
import { SCHOOL } from '@/data/school';

const copied = ref(false);

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(SCHOOL.address.full);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div class="rounded-[4px] border border-[var(--border-strong)] border-l-4 border-l-[var(--brand-navy)] bg-[var(--bg-canvas)] p-6 shadow-[var(--shadow-sm)] sm:p-7">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div class="space-y-2">
        <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-gold-ink)]">
          <MapPin class="h-4 w-4" aria-hidden="true" />
          <span>East Brunswick Office Location</span>
        </div>
        <h2 class="type-h3 text-[var(--brand-navy)]">{{ SCHOOL.address.full }}</h2>
        <p class="flex items-center gap-2 text-sm text-[var(--ink-secondary)]">
          <CarFront class="h-4 w-4 shrink-0 text-[var(--status-success)]" aria-hidden="true" />
          <span>
            <strong class="text-[var(--ink-primary)]">Free Pick-Up &amp; Drop-Off</strong> for all driving lessons • Office visits by appointment only.
          </span>
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <a
          :href="SCHOOL.address.googleMapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tactile inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-blue)]"
        >
          <span>Google Maps</span>
          <ExternalLink class="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          :href="SCHOOL.address.appleMapsUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tactile inline-flex items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--brand-navy)] hover:bg-[var(--bg-subtle)]"
        >
          <span>Apple Maps</span>
          <ExternalLink class="h-4 w-4" aria-hidden="true" />
        </a>

        <button
          type="button"
          class="tactile inline-flex items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
          @click="copyAddress"
        >
          <component :is="copied ? Check : Copy" class="h-4 w-4" :class="copied ? 'text-[var(--status-success)]' : ''" aria-hidden="true" />
          <span>{{ copied ? 'Copied' : 'Copy Address' }}</span>
        </button>
      </div>
    </div>
  </div>
</template>
