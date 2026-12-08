<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { getGSAP } from '@/lib/gsap';

interface Props {
  selector?: string;
  stagger?: number;
  y?: number;
  duration?: number;
  start?: string;
  class?: string;
}

const props = withDefaults(defineProps<Props>(), {
  selector: '.reveal-item',
  stagger: 0.04,
  y: 8,
  duration: 0.36,
  start: 'top 90%',
  class: '',
});

const container = ref<HTMLElement | null>(null);
let ctx: ReturnType<ReturnType<typeof getGSAP>['gsap']['context']> | undefined;

onMounted(() => {
  if (!container.value) return;
  const { gsap } = getGSAP();

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const targets = container.value?.querySelectorAll(props.selector);
      if (!targets || targets.length === 0) return;

      gsap.from(targets, {
        opacity: 0.85,
        y: props.y,
        duration: props.duration,
        ease: 'power2.out',
        stagger: props.stagger,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container.value,
          start: props.start,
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
  <div ref="container" :class="props.class">
    <slot />
  </div>
</template>
