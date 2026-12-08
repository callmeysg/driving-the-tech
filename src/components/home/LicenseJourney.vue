<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { getGSAP } from '@/lib/gsap';

const container = ref<HTMLElement | null>(null);
let ctx: ReturnType<ReturnType<typeof getGSAP>['gsap']['context']> | undefined;

const steps = [
  {
    number: '01',
    title: 'Pass the Written Test',
    detail:
      'Study New Jersey traffic laws and practice with our 34-question NJMVC quiz (80% score required on the state knowledge test).',
    linkLabel: 'Practice Written Test →',
    href: '/written-test/',
  },
  {
    number: '02',
    title: 'Permit & 6-Hour Training',
    detail:
      'Complete your free vision check at our office and finish the state-mandated 6-hour behind-the-wheel course in our dual-control cars.',
    linkLabel: 'View 6-Hour Course →',
    href: '/services/',
  },
  {
    number: '03',
    title: 'Supervised Practice',
    detail:
      'Complete the NJMVC supervised driving period (6 months & 50 hours for under 21, or 3 months for age 21+) with a qualified NJ driver.',
    linkLabel: 'Read NJMVC GDL Rules →',
    href: '/nj-motor-vehicle/',
  },
  {
    number: '04',
    title: 'Pass Your Road Test',
    detail:
      'Reserve our Road Test Package ($160 Edison / $240 other MVCs) for a pre-test warm-up lesson and guaranteed compliant test vehicle.',
    linkLabel: 'Book Road Test Car →',
    href: '/contact/?service=Edison%20Road%20Test%20Package%20(%24160)',
  },
];

onMounted(() => {
  if (!container.value) return;
  const { gsap } = getGSAP();

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.step-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.45,
        ease: 'power2.out',
        stagger: 0.06,
        clearProps: 'transform',
        scrollTrigger: {
          trigger: container.value,
          start: 'top 88%',
          once: true,
        },
      });
    });
  }, container.value);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="container" class="border-y border-[var(--border-hairline)] bg-[var(--bg-subtle)] py-14 sm:py-18">
    <div class="mx-auto max-w-6xl px-4 sm:px-6">
      <div class="max-w-2xl space-y-2">
        <p class="type-eyebrow text-[var(--brand-gold-ink)]">New Jersey Licensing Process</p>
        <h2 class="type-h2 text-[var(--brand-navy)]">
          Four Steps from Learner’s Permit to Licensed NJ Driver
        </h2>
      </div>

      <div class="mt-8 grid gap-px bg-[var(--border-hairline)] border border-[var(--border-strong)] sm:grid-cols-2 lg:grid-cols-4 rounded-[4px] overflow-hidden shadow-[var(--shadow-sm)]">
        <article
          v-for="item in steps"
          :key="item.number"
          class="journey-step flex flex-col justify-between bg-white p-6"
        >
          <div>
            <div class="inline-block">
              <span class="block pb-1 text-xs font-bold tracking-widest text-[var(--brand-navy)] tabular-nums">
                STEP {{ item.number }}
              </span>
              <span class="step-rule block h-[2px] w-full bg-[var(--brand-gold)]" aria-hidden="true"></span>
            </div>
            <h3 class="mt-4 text-lg font-bold text-[var(--brand-navy)]">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{{ item.detail }}</p>
          </div>
          <a
            :href="item.href"
            class="mt-5 inline-flex text-sm font-semibold text-[var(--brand-blue)] hover:underline"
          >
            {{ item.linkLabel }}
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
