<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { Menu, Phone, X, ChevronRight, MapPin, Clock } from 'lucide-vue-next';
import { SCHOOL } from '@/data/school';

interface Props {
  currentPath: string;
}

const props = defineProps<Props>();

const drawerRef = ref<HTMLDialogElement | null>(null);
const sheetRef = ref<HTMLElement | null>(null);
const isOpen = ref(false);

function isCurrent(href: string) {
  const cleanCurrent = props.currentPath.replace(/\/+$/, '') || '/';
  const cleanHref = href.replace(/\/+$/, '') || '/';
  return cleanCurrent === cleanHref;
}

function openDrawer() {
  const dialog = drawerRef.value;
  if (!dialog || dialog.open) return;
  dialog.showModal();
  isOpen.value = true;
}

function closeDrawer() {
  const dialog = drawerRef.value;
  if (!dialog || !dialog.open) return;
  dialog.close();
  isOpen.value = false;
}

function handleBackdropClick(event: MouseEvent) {
  if (sheetRef.value && !sheetRef.value.contains(event.target as Node)) {
    closeDrawer();
  }
}

function handleCancel(event: Event) {
  event.preventDefault();
  closeDrawer();
}

onMounted(() => {
  const dialog = drawerRef.value;
  if (dialog) {
    dialog.addEventListener('cancel', handleCancel);
  }
});

onUnmounted(() => {
  const dialog = drawerRef.value;
  if (dialog) {
    dialog.removeEventListener('cancel', handleCancel);
  }
});
</script>

<template>
  <div class="sticky top-0 z-50 w-full">
    <!-- Classic Top Institutional Utility Bar -->
    <div class="bg-[var(--brand-navy)] text-white/90 text-[0.75rem] border-b border-white/10">
      <div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <div class="flex items-center gap-4 min-w-0">
          <span class="shrink-0 font-semibold tracking-wide text-[#E5B84B]">
            NJ State License #{{ SCHOOL.licenseNumber }}
          </span>
          <span class="hidden lg:inline-flex items-center gap-1.5 truncate text-white/80">
            <MapPin class="h-3.5 w-3.5 shrink-0 text-white/60" aria-hidden="true" />
            <span class="truncate">{{ SCHOOL.address.full }}</span>
          </span>
        </div>
        <div class="flex items-center gap-4 shrink-0 text-white/85">
          <span class="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap">
            <Clock class="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
            <span>{{ SCHOOL.hours.summary }} • {{ SCHOOL.hours.days }}</span>
          </span>
          <span class="whitespace-nowrap text-white/75">English • Spanish • Arabic</span>
        </div>
      </div>
    </div>

    <!-- Main Authoritative Navigation Bar (Single-line locked on laptop/desktop) -->
    <header class="glass-chrome">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="/"
          class="inline-flex shrink-0 items-center gap-2.5 py-0.5 text-left transition-opacity hover:opacity-90"
          :aria-label="`${SCHOOL.name} — Home`"
        >
          <svg class="h-9 w-9 shrink-0" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect width="64" height="64" rx="4" fill="#0D1F3C" />
            <rect x="4" y="4" width="56" height="56" rx="2" stroke="#C4932B" stroke-width="1.5" />
            <circle cx="32" cy="32" r="17" stroke="#FFFFFF" stroke-width="3.8" />
            <circle cx="32" cy="32" r="4.5" fill="#C4932B" />
            <path
              d="M16 29.5h11.5m9 0H48M32 36.5V49"
              stroke="#FFFFFF"
              stroke-width="3.8"
              stroke-linecap="square"
            />
          </svg>
          <span class="flex flex-col whitespace-nowrap">
            <span class="text-[0.98rem] xl:text-[1.08rem] font-bold tracking-tight leading-tight text-[var(--brand-navy)]">
              {{ SCHOOL.name }}
            </span>
            <span class="text-[0.7rem] font-medium leading-tight text-[var(--ink-muted)]">
              East Brunswick, NJ
            </span>
          </span>
        </a>

        <!-- Desktop Primary Navigation (single-line nowrap, compact spacing on 1024-1280px laptops) -->
        <nav aria-label="Primary" class="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
          <a
            v-for="link in SCHOOL.navLinks"
            :key="link.href"
            :href="link.href"
            :aria-current="isCurrent(link.href) ? 'page' : undefined"
            class="tactile whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-[0.84rem] xl:text-[0.9rem] font-semibold transition-colors"
            :class="
              isCurrent(link.href)
                ? 'text-[var(--brand-navy)] border-b-2 border-[var(--brand-navy)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--brand-navy)] border-b-2 border-transparent'
            "
          >
            {{ link.label }}
          </a>
        </nav>

        <!-- Desktop CTA + Mobile Menu Trigger -->
        <div class="flex shrink-0 items-center gap-2.5">
          <a
            :href="SCHOOL.phoneHref"
            class="tactile hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-3.5 xl:px-4 py-2.5 text-[0.84rem] xl:text-[0.875rem] font-semibold text-white hover:bg-[var(--brand-blue)] tabular-nums"
          >
            <Phone class="h-4 w-4 shrink-0 text-[#E5B84B]" aria-hidden="true" />
            <span>{{ SCHOOL.phoneDisplay }}</span>
          </a>

          <button
            type="button"
            class="tactile inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-white text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            aria-label="Open navigation menu"
            :aria-expanded="isOpen"
            aria-controls="mobile-nav-drawer"
            @click="openDrawer"
          >
            <Menu class="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

    <!-- Native Top-Layer Modal Navigation Drawer -->
    <dialog
      id="mobile-nav-drawer"
      ref="drawerRef"
      aria-label="Mobile navigation"
      class="mobile-drawer m-0 ml-auto h-dvh max-h-none w-full max-w-[21rem] border-0 bg-transparent p-0 backdrop:bg-black/50"
      @click="handleBackdropClick"
    >
      <nav
        ref="sheetRef"
        aria-label="Mobile"
        class="flex h-full flex-col justify-between border-l border-[var(--border-strong)] bg-white px-5 py-5 shadow-2xl"
      >
        <div>
          <div class="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
            <div>
              <p class="text-base font-bold text-[var(--brand-navy)]">{{ SCHOOL.name }}</p>
              <p class="text-xs text-[var(--ink-muted)]">NJ License #{{ SCHOOL.licenseNumber }} • 7 Days/Wk</p>
            </div>
            <button
              type="button"
              autofocus
              class="tactile inline-flex h-10 w-10 items-center justify-center rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              aria-label="Close navigation menu"
              @click="closeDrawer"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul class="mt-3 divide-y divide-[var(--border-hairline)]" role="list">
            <li v-for="link in SCHOOL.navLinks" :key="link.href">
              <a
                :href="link.href"
                :aria-current="isCurrent(link.href) ? 'page' : undefined"
                class="tactile flex items-center justify-between py-3.5 px-2 text-base font-semibold"
                :class="
                  isCurrent(link.href)
                    ? 'border-l-4 border-[var(--brand-navy)] pl-3 text-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/60'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-canvas)]'
                "
                @click="closeDrawer"
              >
                <span>{{ link.label }}</span>
                <ChevronRight class="h-4 w-4 opacity-45" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div class="space-y-2.5 border-t border-[var(--border-hairline)] pt-5">
          <p class="text-xs text-[var(--ink-muted)]">
            {{ SCHOOL.hours.summary }} • {{ SCHOOL.hours.days }}
          </p>
          <a
            :href="SCHOOL.phoneHref"
            class="tactile flex w-full items-center justify-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-4 py-3 text-sm font-semibold text-white tabular-nums"
          >
            <Phone class="h-4 w-4 text-[#E5B84B]" aria-hidden="true" />
            <span>Call {{ SCHOOL.phoneDisplay }}</span>
          </a>
          <a
            href="/contact/"
            class="tactile flex w-full items-center justify-center rounded-[3px] border border-[var(--border-strong)] bg-white px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)]"
            @click="closeDrawer"
          >
            Schedule Driving Lessons
          </a>
        </div>
      </nav>
    </dialog>
  </div>
</template>

<style scoped>
.mobile-drawer[open] {
  animation: drawer-slide-in 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes drawer-slide-in {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .mobile-drawer[open] {
    animation: drawer-fade-in 150ms ease forwards;
  }
  @keyframes drawer-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
}
</style>
