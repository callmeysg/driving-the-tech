<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue';
import { CheckCircle2, Phone, ShieldCheck, AlertCircle, X, ExternalLink } from 'lucide-vue-next';
import { DEVELOPER, SCHOOL } from '@/data/school';

const formRef = ref<HTMLFormElement | null>(null);
const modalRef = ref<HTMLDialogElement | null>(null);
const modalBoxRef = ref<HTMLElement | null>(null);

const fullName = ref('');
const phone = ref('');
const email = ref('');
const selectedService = ref('6-Hour State Course ($390)');
const ageGroup = ref('16-Year-Old Teen');
const preferredLanguage = ref('English');
const pickupTown = ref('');
const preferredDays = ref('Flexible (Any Day)');
const notes = ref('');
const botField = ref('');

const serviceOptions = [
  '6-Hour State Course ($390)',
  'Permit + Registration ($50) + Free Vision Test',
  'Edison Road Test Package ($160)',
  'Regional MVC Road Test Package ($240)',
  'Adult or Immigrant Program',
  'General Question / Custom Schedule',
];

const submitted = ref(false);
const liveAnnouncement = ref('');
const fieldErrors = ref<Record<string, string>>({});

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  if (serviceParam) {
    if (!serviceOptions.includes(serviceParam)) {
      serviceOptions.unshift(serviceParam);
    }
    selectedService.value = serviceParam;
  }
});

function validateField(name: string, el?: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
  let msg = '';
  if (name === 'fullName' && fullName.value.trim().length < 2) {
    msg = 'Please enter your full name (at least 2 characters).';
  } else if (name === 'phone') {
    const digits = phone.value.replace(/\D/g, '');
    if (digits.length < 10) {
      msg = 'Please enter a valid 10-digit US phone number (e.g., 732-555-0199).';
    }
  } else if (name === 'email') {
    const val = email.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      msg = 'Enter an email address in the format you@example.com.';
    }
  }

  if (el && 'setCustomValidity' in el) {
    el.setCustomValidity(msg);
  }

  if (msg) {
    fieldErrors.value = { ...fieldErrors.value, [name]: msg };
    el?.setAttribute('aria-invalid', 'true');
    el?.classList.add('user-invalid-fallback');
  } else {
    const next = { ...fieldErrors.value };
    delete next[name];
    fieldErrors.value = next;
    el?.setAttribute('aria-invalid', 'false');
    el?.classList.remove('user-invalid-fallback');
  }
  return !msg;
}

function handleBlur(name: string, event: FocusEvent) {
  const target = event.target as HTMLInputElement;
  validateField(name, target);
}

function handleInput(name: string, event: Event) {
  const target = event.target as HTMLInputElement;
  if (fieldErrors.value[name]) {
    validateField(name, target);
  }
}

async function openDemoModal() {
  await nextTick();
  if (modalRef.value && !modalRef.value.open) {
    modalRef.value.showModal();
  }
}

function closeDemoModal() {
  if (modalRef.value?.open) {
    modalRef.value.close();
  }
}

function handleModalBackdropClick(event: MouseEvent) {
  if (modalBoxRef.value && !modalBoxRef.value.contains(event.target as Node)) {
    closeDemoModal();
  }
}

function handleSubmit() {
  if (botField.value) return;

  const form = formRef.value;
  if (!form) return;

  const nameEl = form.querySelector('#contact-name') as HTMLInputElement | null;
  const phoneEl = form.querySelector('#contact-phone') as HTMLInputElement | null;
  const emailEl = form.querySelector('#contact-email') as HTMLInputElement | null;

  const okName = validateField('fullName', nameEl ?? undefined);
  const okPhone = validateField('phone', phoneEl ?? undefined);
  const okEmail = validateField('email', emailEl ?? undefined);

  if (!okName || !okPhone || !okEmail) {
    const firstInvalid = !okName ? nameEl : !okPhone ? phoneEl : emailEl;
    firstInvalid?.focus();
    liveAnnouncement.value = 'Please fix the highlighted fields before submitting.';
    return;
  }

  submitted.value = true;
  liveAnnouncement.value = 'Demo preview confirmation opened.';
  if (DEVELOPER.showDemoAttribution) {
    openDemoModal();
  }
}

function resetForm() {
  closeDemoModal();
  submitted.value = false;
  fieldErrors.value = {};
  liveAnnouncement.value = '';
}
</script>

<template>
  <div class="rounded-[4px] border border-[var(--border-strong)] border-t-[3px] border-t-[var(--brand-navy)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-8">
    <div aria-live="polite" class="visually-hidden">{{ liveAnnouncement }}</div>

    <!-- Native Modal Popup on Form Submit -->
    <dialog
      ref="modalRef"
      aria-labelledby="demo-modal-title"
      class="m-auto w-[calc(100%-2rem)] max-w-lg rounded-[4px] border border-[var(--border-strong)] bg-white p-0 shadow-2xl backdrop:bg-black/60"
      @click="handleModalBackdropClick"
    >
      <div ref="modalBoxRef" class="overflow-hidden">
        <div class="flex items-center justify-between border-b border-white/10 bg-[var(--brand-navy)] px-5 py-4 text-white">
          <div class="flex items-center gap-2">
            <ShieldCheck class="h-5 w-5 text-[#E5B84B]" aria-hidden="true" />
            <h2 id="demo-modal-title" class="text-base font-bold tracking-tight">
              Demo Preview — Want the Full Website?
            </h2>
          </div>
          <button
            type="button"
            autofocus
            aria-label="Close popup"
            class="tactile inline-flex h-8 w-8 items-center justify-center rounded-[2px] text-white/75 hover:bg-white/10 hover:text-white"
            @click="closeDemoModal"
          >
            <X class="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div class="space-y-4 p-6 text-sm">
          <p class="leading-relaxed text-[var(--ink-secondary)]">
            This is an <strong class="text-[var(--ink-primary)]">unofficial demo website</strong> created for preview purposes only—no message was sent to {{ SCHOOL.name }}.
          </p>

          <div class="rounded-[3px] border border-[var(--border-strong)] border-l-4 border-l-[var(--brand-gold)] bg-[var(--bg-canvas)] p-4">
            <p class="text-xs font-bold uppercase tracking-wider text-[var(--brand-gold-ink)]">
              Want the Full Live Website?
            </p>
            <p class="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              Contact <strong>{{ DEVELOPER.name }} ({{ DEVELOPER.alias }})</strong> to connect this site to your custom domain with live contact-form email/SMS notifications and full SSL security.
            </p>
            <a
              :href="DEVELOPER.portfolioUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="tactile mt-3 inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--brand-blue)]"
            >
              <span>Contact {{ DEVELOPER.alias }} • {{ DEVELOPER.portfolioUrl }}</span>
              <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div class="border-t border-[var(--border-hairline)] pt-3 text-xs text-[var(--ink-muted)]">
            Looking to book driving lessons with {{ SCHOOL.name }}? Call their official number:
            <a :href="SCHOOL.phoneHref" class="font-bold text-[var(--brand-blue)] underline tabular-nums">
              {{ SCHOOL.phoneDisplay }}
            </a>.
          </div>

          <div class="flex justify-end pt-1">
            <button
              type="button"
              class="tactile rounded-[3px] border border-[var(--border-strong)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              @click="closeDemoModal"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </dialog>

    <!-- Confirmation State -->
    <div v-if="submitted" role="status" class="space-y-5 py-2">
      <div class="inline-flex h-10 w-10 items-center justify-center rounded-[3px] bg-[var(--status-success-bg)] text-[var(--status-success)]">
        <CheckCircle2 class="h-5 w-5" aria-hidden="true" />
      </div>

      <div class="space-y-1.5">
        <h2 class="type-h3 text-[var(--brand-navy)]">Lesson Inquiry Preview Recorded</h2>
        <p class="text-sm leading-relaxed text-[var(--ink-secondary)]">
          Thank you, <strong class="text-[var(--ink-primary)]">{{ fullName }}</strong>. Summary of your request for
          <strong class="text-[var(--ink-primary)]">{{ selectedService }}</strong>:
        </p>
      </div>

      <dl class="grid gap-3 rounded-[3px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-xs text-[var(--ink-muted)]">Phone</dt>
          <dd class="font-semibold text-[var(--ink-primary)] tabular-nums">{{ phone }}</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--ink-muted)]">Email</dt>
          <dd class="font-semibold text-[var(--ink-primary)]">{{ email }}</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--ink-muted)]">Age Group &amp; Language</dt>
          <dd class="font-semibold text-[var(--ink-primary)]">{{ ageGroup }} • {{ preferredLanguage }}</dd>
        </div>
        <div>
          <dt class="text-xs text-[var(--ink-muted)]">Pick-Up Town / Schedule</dt>
          <dd class="font-semibold text-[var(--ink-primary)]">
            {{ pickupTown || 'Not specified' }} • {{ preferredDays }}
          </dd>
        </div>
      </dl>

      <div
        v-if="DEVELOPER.showDemoAttribution"
        class="rounded-[3px] border-l-4 border-l-[var(--brand-gold)] bg-[var(--brand-gold-tint)] p-4 text-sm text-[var(--ink-secondary)]"
      >
        <p class="flex items-start gap-2 font-bold text-[var(--brand-gold-ink)]">
          <ShieldCheck class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Demo Website — Want the Full Website?</span>
        </p>
        <p class="mt-1 text-xs leading-relaxed">
          No message was sent because this is an unofficial preview. Want this full website launched for your driving school? Contact
          <strong>{{ DEVELOPER.name }} ({{ DEVELOPER.alias }})</strong> at
          <a
            :href="DEVELOPER.portfolioUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="font-bold text-[var(--brand-navy)] underline"
          >
            {{ DEVELOPER.portfolioUrl }}
          </a>.
        </p>
      </div>

      <div class="flex flex-wrap gap-3 pt-1">
        <a
          :href="DEVELOPER.portfolioUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="tactile inline-flex items-center gap-2 rounded-[3px] bg-[var(--brand-navy)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-blue)]"
        >
          <span>Contact {{ DEVELOPER.alias }}</span>
          <ExternalLink class="h-4 w-4 text-[#E5B84B]" aria-hidden="true" />
        </a>
        <a
          :href="SCHOOL.phoneHref"
          class="tactile inline-flex items-center gap-2 rounded-[3px] border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--brand-navy)] hover:bg-[var(--bg-subtle)] tabular-nums"
        >
          <Phone class="h-4 w-4" aria-hidden="true" />
          <span>Call {{ SCHOOL.phoneDisplay }}</span>
        </a>
        <button
          type="button"
          class="tactile rounded-[3px] border border-[var(--border-strong)] px-4 py-3 text-sm font-semibold text-[var(--ink-primary)]"
          @click="resetForm"
        >
          New Inquiry
        </button>
      </div>
    </div>

    <!-- Form State -->
    <form
      v-else
      ref="formRef"
      method="POST"
      novalidate
      aria-labelledby="contact-form-heading"
      class="space-y-5"
      @submit.prevent="handleSubmit"
    >
      <div class="border-b border-[var(--border-hairline)] pb-4">
        <h2 id="contact-form-heading" class="type-h3 text-[var(--brand-navy)]">
          Request Driving Lessons or Ask a Question
        </h2>
        <p class="mt-1 text-sm text-[var(--ink-secondary)]">
          Complete the form below to request a lesson schedule or road test car reservation.
        </p>
      </div>

      <!-- Honeypot -->
      <div class="visually-hidden" aria-hidden="true">
        <label for="company-website">Leave this blank</label>
        <input id="company-website" v-model="botField" type="text" name="website" tabindex="-1" autocomplete="off" />
      </div>

      <div class="grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2">
          <label for="contact-name" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Full Name <span class="text-[var(--status-error)]" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            v-model="fullName"
            name="fullName"
            type="text"
            required
            autocomplete="name"
            enterkeyhint="next"
            aria-invalid="false"
            :aria-describedby="fieldErrors.fullName ? 'err-name' : undefined"
            class="field-control mt-1"
            placeholder="Jordan Patel"
            @blur="handleBlur('fullName', $event)"
            @input="handleInput('fullName', $event)"
          />
          <p v-if="fieldErrors.fullName" id="err-name" class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--status-error)]">
            <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{{ fieldErrors.fullName }}</span>
          </p>
        </div>

        <div>
          <label for="contact-phone" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Phone Number <span class="text-[var(--status-error)]" aria-hidden="true">*</span>
          </label>
          <span id="hint-phone" class="mt-0.5 block text-xs text-[var(--ink-muted)]">10-digit US phone number</span>
          <input
            id="contact-phone"
            v-model="phone"
            name="phone"
            type="tel"
            inputmode="tel"
            required
            autocomplete="tel"
            enterkeyhint="next"
            aria-invalid="false"
            :aria-describedby="fieldErrors.phone ? 'hint-phone err-phone' : 'hint-phone'"
            class="field-control mt-1"
            placeholder="(732) 555-0199"
            @blur="handleBlur('phone', $event)"
            @input="handleInput('phone', $event)"
          />
          <p v-if="fieldErrors.phone" id="err-phone" class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--status-error)]">
            <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{{ fieldErrors.phone }}</span>
          </p>
        </div>

        <div>
          <label for="contact-email" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Email Address <span class="text-[var(--status-error)]" aria-hidden="true">*</span>
          </label>
          <span id="hint-email" class="mt-0.5 block text-xs text-[var(--ink-muted)]">Format: you@example.com</span>
          <input
            id="contact-email"
            v-model="email"
            name="email"
            type="email"
            required
            autocomplete="email"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            enterkeyhint="next"
            aria-invalid="false"
            :aria-describedby="fieldErrors.email ? 'hint-email err-email' : 'hint-email'"
            class="field-control mt-1"
            placeholder="you@example.com"
            @blur="handleBlur('email', $event)"
            @input="handleInput('email', $event)"
          />
          <p v-if="fieldErrors.email" id="err-email" class="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--status-error)]">
            <AlertCircle class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{{ fieldErrors.email }}</span>
          </p>
        </div>

        <div class="sm:col-span-2">
          <label for="contact-service" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Program / Service Interested In
          </label>
          <select
            id="contact-service"
            v-model="selectedService"
            name="service"
            class="field-control mt-1"
          >
            <option v-for="opt in serviceOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>

        <fieldset class="sm:col-span-2 space-y-2">
          <legend class="text-sm font-semibold text-[var(--ink-primary)]">Student Age Group</legend>
          <div class="grid gap-2 sm:grid-cols-2">
            <label
              v-for="group in ['16-Year-Old Teen', 'Ages 17–20', 'Adult (21+)', 'Newly-Arrived Immigrant']"
              :key="group"
              class="tactile flex cursor-pointer items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-sm"
              :class="
                ageGroup === group
                  ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold text-[var(--brand-navy)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
              "
            >
              <input v-model="ageGroup" type="radio" name="ageGroup" :value="group" class="accent-[var(--brand-navy)]" />
              <span>{{ group }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="space-y-2">
          <legend class="text-sm font-semibold text-[var(--ink-primary)]">Instructor Language</legend>
          <div class="flex flex-wrap gap-2">
            <label
              v-for="lang in SCHOOL.languages"
              :key="lang"
              class="tactile flex cursor-pointer items-center gap-2 rounded-[3px] border px-3 py-2 text-sm"
              :class="
                preferredLanguage === lang
                  ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
              "
            >
              <input v-model="preferredLanguage" type="radio" name="language" :value="lang" class="accent-[var(--brand-navy)]" />
              <span>{{ lang }}</span>
            </label>
          </div>
        </fieldset>

        <div>
          <label for="contact-town" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Pick-Up Town / ZIP (Optional)
          </label>
          <input
            id="contact-town"
            v-model="pickupTown"
            name="pickupTown"
            type="text"
            autocomplete="address-level2"
            enterkeyhint="next"
            class="field-control mt-1"
            placeholder="East Brunswick, 08816"
          />
        </div>

        <fieldset class="sm:col-span-2 space-y-2">
          <legend class="text-sm font-semibold text-[var(--ink-primary)]">Preferred Schedule (Open 7 Days)</legend>
          <div class="flex flex-wrap gap-2">
            <label
              v-for="day in ['Weekdays (Mon–Fri)', 'Weekends (Sat–Sun)', 'Flexible (Any Day)']"
              :key="day"
              class="tactile flex cursor-pointer items-center gap-2 rounded-[3px] border px-3 py-2 text-sm"
              :class="
                preferredDays === day
                  ? 'border-[var(--brand-navy)] bg-[var(--brand-blue-tint)]/55 font-semibold'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
              "
            >
              <input v-model="preferredDays" type="radio" name="preferredDays" :value="day" class="accent-[var(--brand-navy)]" />
              <span>{{ day }}</span>
            </label>
          </div>
        </fieldset>

        <div class="sm:col-span-2">
          <label for="contact-notes" class="block text-sm font-semibold text-[var(--ink-primary)]">
            Questions or Road Test Date (Optional)
          </label>
          <textarea
            id="contact-notes"
            v-model="notes"
            name="notes"
            rows="3"
            class="field-control mt-1 min-h-[100px]"
            placeholder="Share your target road test MVC center, permit status, or preferred start dates..."
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        class="tactile inline-flex w-full items-center justify-center rounded-[3px] bg-[var(--brand-navy)] px-6 py-3.5 text-base font-semibold text-white hover:bg-[var(--brand-blue)]"
      >
        Submit Lesson Request
      </button>

      <p class="text-xs text-[var(--ink-muted)]">
        {{ SCHOOL.policies.cancellation }}
      </p>
    </form>
  </div>
</template>
