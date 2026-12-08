<script setup lang="ts">
import { computed, ref } from 'vue';
import { Navigation } from 'lucide-vue-next';
import { HIGHWAY_ROUTES } from '@/data/directions';
import { SCHOOL } from '@/data/school';

const activeRouteId = ref(HIGHWAY_ROUTES[0].id);
const tabRefs = ref<HTMLButtonElement[]>([]);

const activeRoute = computed(
  () => HIGHWAY_ROUTES.find((r) => r.id === activeRouteId.value) ?? HIGHWAY_ROUTES[0],
);

function onTabKeydown(event: KeyboardEvent, index: number) {
  let nextIndex = index;
  if (event.key === 'ArrowRight') nextIndex = (index + 1) % HIGHWAY_ROUTES.length;
  else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + HIGHWAY_ROUTES.length) % HIGHWAY_ROUTES.length;
  else if (event.key === 'Home') nextIndex = 0;
  else if (event.key === 'End') nextIndex = HIGHWAY_ROUTES.length - 1;
  else return;

  event.preventDefault();
  activeRouteId.value = HIGHWAY_ROUTES[nextIndex].id;
  tabRefs.value[nextIndex]?.focus();
}
</script>

<template>
  <div class="grid gap-8 lg:grid-cols-12 lg:items-start">
    <!-- Left: Turn-by-Turn Highway Routes -->
    <div class="space-y-4 lg:col-span-7">
      <div class="space-y-1">
        <p class="type-eyebrow text-[var(--brand-gold-ink)]">Turn-by-Turn Driving Directions</p>
        <h2 class="type-h2 text-[var(--brand-navy)]">Select Your Highway Approach</h2>
      </div>

      <div>
        <div
          role="tablist"
          aria-label="Highway routes to Kilmer Driving School"
          class="flex gap-1 overflow-x-auto border-b border-[var(--border-strong)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <button
            v-for="(route, idx) in HIGHWAY_ROUTES"
            :key="route.id"
            :id="`route-tab-${route.id}`"
            ref="tabRefs"
            type="button"
            role="tab"
            :aria-selected="activeRouteId === route.id"
            :tabindex="activeRouteId === route.id ? 0 : -1"
            class="tactile relative shrink-0 rounded-t-[3px] border border-b-0 px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
            :class="
              activeRouteId === route.id
                ? 'border-[var(--border-strong)] bg-white text-[var(--brand-navy)]'
                : 'border-transparent bg-transparent text-[var(--ink-secondary)] hover:text-[var(--brand-navy)]'
            "
            @click="activeRouteId = route.id"
            @keydown="onTabKeydown($event, idx)"
          >
            <span>{{ route.label }}</span>
            <span
              v-if="activeRouteId === route.id"
              class="absolute inset-x-0 top-0 h-[3px] bg-[var(--brand-navy)]"
              aria-hidden="true"
            ></span>
          </button>
        </div>

        <div
          role="tabpanel"
          :aria-labelledby="`route-tab-${activeRoute.id}`"
          class="rounded-b-[4px] border border-t-0 border-[var(--border-strong)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-7"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
            <h3 class="type-h3 text-[var(--brand-navy)]">{{ activeRoute.title }}</h3>
            <span class="rounded-[2px] border border-[var(--brand-navy)]/20 bg-[var(--brand-blue-tint)] px-2.5 py-1 text-xs font-semibold text-[var(--brand-navy)]">
              {{ activeRoute.highwayTag }}
            </span>
          </div>

          <ol class="mt-4 divide-y divide-[var(--border-hairline)]">
            <li
              v-for="(step, idx) in activeRoute.steps"
              :key="step"
              class="flex items-start gap-3.5 py-3 text-sm"
            >
              <span class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[2px] bg-[var(--brand-navy)] text-xs font-bold text-white tabular-nums">
                {{ idx + 1 }}
              </span>
              <span class="leading-relaxed text-[var(--ink-primary)]">{{ step }}</span>
            </li>
          </ol>

          <p class="mt-4 flex items-center gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
            <Navigation class="h-3.5 w-3.5 shrink-0 text-[var(--brand-blue)]" aria-hidden="true" />
            <span>{{ activeRoute.estimatedNote }}</span>
          </p>
        </div>
      </div>
    </div>

    <!-- Right: Embedded Interactive Map -->
    <div class="space-y-3 lg:col-span-5">
      <div class="overflow-hidden rounded-[4px] border border-[var(--border-strong)] bg-white p-1.5 shadow-[var(--shadow-sm)]">
        <iframe
          title="Map showing Kilmer Driving School at 646 State Route 18, Suite 117A, East Brunswick, NJ 08816"
          :src="SCHOOL.address.embedUrl"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          class="h-[360px] w-full border-0 sm:h-[420px]"
        ></iframe>
      </div>
      <p class="text-xs text-[var(--ink-muted)]">
        646 State Route 18, Suite 117A, East Brunswick, NJ 08816 • Need help finding our suite? Call
        <a :href="SCHOOL.phoneHref" class="font-semibold text-[var(--brand-blue)] underline tabular-nums">{{ SCHOOL.phoneDisplay }}</a>.
      </p>
    </div>
  </div>
</template>
