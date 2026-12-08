import { SCHOOL } from '@/data/school';

export type AdvisorTopic =
  | 'pricing'
  | 'teen16'
  | 'adult'
  | 'roadtest'
  | 'writtentest'
  | 'pickup'
  | 'hours_location'
  | 'languages'
  | 'insurance'
  | 'general';

export interface AdvisorAction {
  label: string;
  href: string;
  primary?: boolean;
}

export interface AdvisorResponse {
  topic: AdvisorTopic;
  thinkingSteps: string[];
  delayMs: number;
  answer: string;
  bullets?: string[];
  actions?: AdvisorAction[];
  suggestions: string[];
}

export const INITIAL_SUGGESTIONS: string[] = [
  'How much is the 6-hour teen course?',
  'Do you offer an Edison road test car?',
  'What are the rules for a 16-year-old permit?',
  'Do you pick up from my home?',
];

/**
 * Deterministic NJ Driving School & NJMVC Advisor Engine.
 * Simulates multi-step agent lookup without external LLM calls.
 */
export function resolveAdvisorQuery(
  rawQuery: string,
  lastTopic: AdvisorTopic | null = null,
): AdvisorResponse {
  const q = rawQuery.toLowerCase().trim();

  // 1. Specific NJ Written Test rule lookups (acts like instant NJ Driver Manual lookup)
  if (/hydrant/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Searching NJ Driver Manual rules…',
        'Verifying NJ parking distance statutes…',
      ],
      delayMs: 780,
      answer:
        'In New Jersey, you must never park within **10 feet of a fire hydrant**.',
      bullets: [
        'Fire hydrant: 10 feet',
        'Pedestrian crosswalk: 25 feet',
        'Stop sign: 50 feet',
      ],
      actions: [
        { label: 'Practice 34-Question Quiz', href: '/written-test/', primary: true },
      ],
      suggestions: [
        'How far from a stop sign?',
        'What is the NJ BAC legal limit?',
        'What score passes the written test?',
      ],
    };
  }

  if (/crosswalk|pedestrian/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Searching NJ Driver Manual rules…',
        'Checking intersection & crosswalk clearance…',
      ],
      delayMs: 750,
      answer:
        'Under New Jersey law, you must park at least **25 feet away from a pedestrian crosswalk** at an intersection.',
      actions: [{ label: 'Open Written Test Practice', href: '/written-test/', primary: true }],
      suggestions: [
        'How far from a fire hydrant?',
        'How far from a stop sign?',
        'How much is the 6-hour teen course?',
      ],
    };
  }

  if (/stop sign/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Searching NJ Driver Manual rules…',
        'Checking stop sign clearance statute…',
      ],
      delayMs: 750,
      answer:
        'In New Jersey, you must park at least **50 feet away from a stop sign** so approaching motorists have a clear view.',
      actions: [{ label: 'Open Written Test Practice', href: '/written-test/', primary: true }],
      suggestions: [
        'What is the residential speed limit?',
        'How much is the 6-hour teen course?',
      ],
    };
  }

  if (/bac|alcohol|drink|drunk|legal limit/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Checking current NJMVC safety laws…',
        'Verifying age 21+ vs under-21 BAC limits…',
      ],
      delayMs: 850,
      answer:
        'For drivers **age 21 and older** in New Jersey, the legal BAC limit is **0.08%**. For drivers **under 21**, New Jersey has a zero-tolerance limit of **0.01% or higher**.',
      bullets: ['Only time lowers BAC — coffee, cold showers, and food do not sober you up.'],
      actions: [{ label: 'Take Written Test Quiz', href: '/written-test/', primary: true }],
      suggestions: [
        'What score passes the written test?',
        'What are the rules for a 16-year-old permit?',
      ],
    };
  }

  if (/speed limit|residential/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Checking NJ statutory speed limits…',
        'Confirming residential & business zone rules…',
      ],
      delayMs: 720,
      answer:
        'Unless posted otherwise, the statutory speed limit in a New Jersey **residential or business district is 25 mph**.',
      actions: [{ label: 'Take Written Test Quiz', href: '/written-test/', primary: true }],
      suggestions: ['How much is the 6-hour teen course?', 'Do you offer an Edison road test car?'],
    };
  }

  // 2. Smart multi-item package / cost calculator
  const mentionsCost = /price|cost|how much|fee|rate|total|bundle|package|\$/.test(q);
  const mentions6hr = /6\s*-?\s*hour|six\s*-?\s*hour|390|teen course|state course/.test(q);
  const mentionsPermit = /permit|registration|vision|50/.test(q);
  const mentionsEdison = /edison|kilmer road|160/.test(q);
  const mentionsRegional = /eatontown|rahway|bakers basin|240/.test(q);

  if (
    (mentionsCost && (mentions6hr || mentionsPermit || mentionsEdison || mentionsRegional)) ||
    (mentions6hr && (mentionsEdison || mentionsPermit))
  ) {
    let total = 0;
    const breakdown: string[] = [];

    if (mentions6hr || (!mentionsEdison && !mentionsRegional && !mentionsPermit)) {
      total += 390;
      breakdown.push('State-Required 6-Hour Course: **$390** *(road test not included)*');
    }
    if (mentionsPermit) {
      total += 50;
      breakdown.push('Permit + Registration Processing: **$50** *(includes FREE office vision test)*');
    }
    if (mentionsEdison) {
      total += 160;
      breakdown.push('Edison DMV Road Test Package (Refresher + Car): **$160**');
    } else if (mentionsRegional) {
      total += 240;
      breakdown.push('Eatontown / Rahway / Bakers Basin Road Test Package: **$240**');
    }

    const serviceQuery = encodeURIComponent(`Advisor Estimate ($${total})`);

    return {
      topic: 'pricing',
      thinkingSteps: [
        'Reviewing Kilmer published rate sheet…',
        'Calculating itemized package estimate…',
      ],
      delayMs: 920,
      answer:
        breakdown.length > 1
          ? `Here is the itemized total based on Kilmer Driving School’s published rates: **$${total}**.`
          : `Here are the exact rates from Kilmer Driving School’s fee schedule:`,
      bullets: [
        ...breakdown,
        'Free door-to-door pick-up and drop-off is included for lessons.',
        'Completion certificate may qualify for up to a 10% auto insurance discount.',
      ],
      actions: [
        { label: `Request This Package ($${total})`, href: `/contact/?service=${serviceQuery}`, primary: true },
        { label: 'Open Full Fee Calculator', href: '/services/' },
      ],
      suggestions: [
        'What is included in the 6-hour lessons?',
        'What documents do I need for the road test?',
        'Do you offer Spanish or Arabic instructors?',
      ],
    };
  }

  // Follow-up context ("how much does it cost?" right after asking about Edison road test / 16yo)
  if (mentionsCost && lastTopic === 'roadtest') {
    return {
      topic: 'roadtest',
      thinkingSteps: [
        'Checking NJMVC road test car rates…',
        'Comparing Edison vs regional MVC centers…',
      ],
      delayMs: 820,
      answer:
        'Our Road Test Package includes a pre-test refresher lesson plus use of our dual-control school vehicle:',
      bullets: [
        '**Edison (Kilmer) DMV:** $160',
        '**Eatontown, Rahway & Bakers Basin DMV:** $240',
      ],
      actions: [
        { label: 'Book Edison Test Car ($160)', href: '/contact/?service=Edison%20Road%20Test%20Package%20(%24160)', primary: true },
      ],
      suggestions: [
        'Why do personal cars fail road test inspection?',
        'What documents do I need for the road test?',
      ],
    };
  }

  if (mentionsCost) {
    return {
      topic: 'pricing',
      thinkingSteps: [
        'Pulling Kilmer Driving School rate schedule…',
        'Checking package options & free services…',
      ],
      delayMs: 860,
      answer: 'Here are all of Kilmer Driving School’s published prices:',
      bullets: [
        '**State-Required 6-Hour Course:** $390 *(does not include driving test service)*',
        '**Permit + Registration Fees:** $50',
        '**Office Vision Test:** FREE at our East Brunswick office',
        '**Road Test Package (Refresher + Car):** $160 at Edison DMV | $240 at Eatontown, Rahway & Bakers Basin',
      ],
      actions: [
        { label: 'Use Cost Calculator', href: '/services/', primary: true },
        { label: 'Book a Lesson', href: '/contact/' },
      ],
      suggestions: [
        'What are the rules for a 16-year-old permit?',
        'Do you pick up from my home?',
        'Can I get an insurance discount?',
      ],
    };
  }

  // 3. 16-year-old Teen & GDL Rules
  if (/16|teen|high school|special learner|gdl|parent|blue card|50 hour|6 month/.test(q)) {
    return {
      topic: 'teen16',
      thinkingSteps: [
        'Reviewing NJMVC 16-year-old GDL regulations…',
        'Verifying permit & 6-hour validation steps…',
      ],
      delayMs: 980,
      answer:
        'In New Jersey, parents **cannot** obtain a 16-year-old’s Special Learner’s Permit directly at the MVC. A NJ-licensed driving school like Kilmer (#000293) must purchase the permit and complete the mandatory **6 hours behind the wheel ($390)** to validate it.',
      bullets: [
        '**Step 1:** Pass the written knowledge test (high school blue card or MVC) & vision test (FREE at our office).',
        '**Step 2:** Bring original Birth Certificate or US Passport, Social Security Card, and parental consent.',
        '**Step 3:** Practice supervised for **6 months & 50 hours** (10 at night) with red GDL decals before taking the road test at age **17**.',
      ],
      actions: [
        { label: 'Schedule 6-Hour Course ($390)', href: '/contact/?service=6-Hour%20State%20Course%20(%24390)', primary: true },
        { label: 'Full NJMVC GDL Guide', href: '/nj-motor-vehicle/' },
      ],
      suggestions: [
        'How much is 6-hour course + permit together?',
        'Practice the Written Test Quiz',
        'Do you pick up from my home?',
      ],
    };
  }

  // 4. Road Test, School Car, Brake Rule & MVC Locations
  if (/road test|brake|console|edison|kilmer rd|eatontown|rahway|bakers basin|dmv|mvc|checklist|6 point|document/.test(q)) {
    return {
      topic: 'roadtest',
      thinkingSteps: [
        'Checking NJMVC vehicle & brake rules…',
        'Loading Edison & regional road test packages…',
      ],
      delayMs: 940,
      answer:
        'Kilmer Driving School offers complete Road Test Packages that include a **pre-test refresher lesson** and our **NJMVC-compliant dual-control school vehicle**—so you never risk getting turned away for the NJ examiner brake rule.',
      bullets: [
        '**Edison (Kilmer) MVC (33 Kilmer Rd):** $160',
        '**Eatontown, Rahway & Bakers Basin MVC:** $240',
        '**Brake Rule:** NJMVC rejects personal cars where a center console blocks passenger-seat access to the emergency brake.',
        '**Bring:** Valid permit, 6 Points of ID (originals), Form BA-CSD (if under 21), and red GDL decals (if under 21).',
      ],
      actions: [
        { label: 'Book Road Test Package', href: '/contact/?service=Edison%20Road%20Test%20Package%20(%24160)', primary: true },
        { label: 'Open 6-Point ID Checklist', href: '/nj-motor-vehicle/' },
      ],
      suggestions: [
        'How do I prepare for the written test?',
        'Do you offer Spanish or Arabic instructors?',
        'Where is your office located?',
      ],
    };
  }

  // 5. Written Test & Practice Questions
  if (/written|knowledge|quiz|study|practice|test question|pass score|80%/.test(q)) {
    return {
      topic: 'writtentest',
      thinkingSteps: [
        'Loading NJMVC Written Test details…',
        'Checking practice question bank (34 items)…',
      ],
      delayMs: 820,
      answer:
        'To get your NJ permit, you must pass the NJMVC written knowledge exam with **80% or higher**. NJMVC offers the exam in English, Spanish, Arabic, Hindi, Chinese, and other languages.',
      bullets: [
        'You can practice all **34 sample NJ questions** right here on our site in Interactive Quiz mode or Printable Study Sheet mode.',
        'Includes updated NJ laws (0.08% BAC limit, 60-day new-resident rule, child seat stages).',
      ],
      actions: [
        { label: 'Start Written Test Quiz', href: '/written-test/', primary: true },
      ],
      suggestions: [
        'What happens after I pass the written test?',
        'How much is the 6-hour teen course?',
      ],
    };
  }

  // 6. Adults 17-20 / 21+ & Newly-Arrived Immigrants / Languages
  if (/adult|immigrant|newly|spanish|arabic|english|language|speak|17|18|19|20|21|beginner|nervous/.test(q)) {
    return {
      topic: 'languages',
      thinkingSteps: [
        'Checking adult & multilingual programs…',
        'Verifying instructor language availability…',
      ],
      delayMs: 860,
      answer:
        'Yes! We work with **adults of all ages (17–20 and 21+)** as well as **newly-arrived immigrants** getting a valid New Jersey license. Our patient instructors speak **English, Spanish, and Arabic**.',
      bullets: [
        '**Ages 21+:** Shorter 3-month supervised permit period (no GDL decals or 11:01 PM curfew once licensed).',
        '**Ages 17–20:** 6-month supervised period + 50 practice hours.',
        '**Curriculum:** Covers dashboard controls, parking (including parallel parking), K-turns, U-turns, intersections, and NJ highway merging.',
      ],
      actions: [
        { label: 'Request Multilingual Instructor', href: '/contact/?service=Adult%20or%20Immigrant%20Program', primary: true },
        { label: 'Compare GDL Rules by Age', href: '/nj-motor-vehicle/' },
      ],
      suggestions: [
        'Do you offer an Edison road test car?',
        'Do you pick up from my home?',
      ],
    };
  }

  // 7. Pick-up, Drop-off, Towns Covered, Curriculum
  if (/pick\s*-?\s*up|drop\s*-?\s*off|home|area|town|east brunswick|new brunswick|north brunswick|monroe|somerset|middlesex|include|learn|parallel|highway|curriculum/.test(q)) {
    return {
      topic: 'pickup',
      thinkingSteps: [
        'Checking Middlesex County & NJ coverage…',
        'Loading lesson curriculum & pick-up policy…',
      ],
      delayMs: 840,
      answer:
        'We offer **free door-to-door pick-up and drop-off** 7 days a week—even if you do not live right next to East Brunswick, we can drive out to give you lessons anywhere in our New Jersey coverage area.',
      bullets: [
        '**Primary Towns:** East Brunswick, New Brunswick, North Brunswick, Monroe Township, Somerset, Edison, South River, Old Bridge & Middlesex County.',
        '**9-Point Training:** Vehicle controls, road rules, signs, braking/acceleration, intersections, reverse driving, parallel/angle parking, U-turns/K-turns, and highway driving.',
      ],
      actions: [
        { label: 'Schedule Lesson Pick-Up', href: '/contact/', primary: true },
        { label: 'See Full Curriculum', href: '/services/' },
      ],
      suggestions: [
        'How much is the 6-hour teen course?',
        'What are your hours and address?',
      ],
    };
  }

  // 8. Insurance Discount & Cancellation Policy
  if (/insurance|discount|certificate|10%|cancel|reschedule|24\s*hour|policy/.test(q)) {
    return {
      topic: 'insurance',
      thinkingSteps: [
        'Checking Kilmer certificate & cancellation policies…',
      ],
      delayMs: 740,
      answer:
        'Upon completing your driving course with Kilmer Driving School, you receive a completion certificate you can provide to your auto insurance company for up to a **10% insurance discount**.',
      bullets: [
        '**Rescheduling / Cancellations:** We respectfully request at least **24 hours’ notice** for cancellations or rescheduling.',
      ],
      actions: [{ label: 'Contact Kilmer Desk', href: '/contact/', primary: true }],
      suggestions: [
        'How much is the 6-hour teen course?',
        'What are your hours and address?',
      ],
    };
  }

  // 9. Hours, Phone, Address, Directions
  if (/hour|open|sunday|weekend|when|time|address|where|located|direction|route 18|turnpike|us-1|us-9|phone|call|number|contact|appointment/.test(q)) {
    return {
      topic: 'hours_location',
      thinkingSteps: [
        'Looking up East Brunswick office details…',
        'Checking 7-day schedule & Route 18 access…',
      ],
      delayMs: 780,
      answer:
        `Kilmer Driving School is open **7 days a week from 9:00 AM to 5:00 PM** (office visits are by appointment only). Call us directly at **${SCHOOL.phoneDisplay}**.`,
      bullets: [
        `**Address:** ${SCHOOL.address.full}`,
        '**Directions available:** US-1 N/S, US-9 N/S, and NJ Turnpike Exit 9.',
        `**License:** NJ State Driving School License #${SCHOOL.licenseNumber}`,
      ],
      actions: [
        { label: `Call ${SCHOOL.phoneDisplay}`, href: SCHOOL.phoneHref, primary: true },
        { label: 'View Map & Directions', href: '/directions/' },
      ],
      suggestions: [
        'Do you pick up from my home?',
        'How much is the 6-hour teen course?',
      ],
    };
  }

  // 10. Friendly Greeting / Catch-all
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|thanks|thank you)/.test(q)) {
    return {
      topic: 'general',
      thinkingSteps: ['Connecting to Kilmer Student Advisor…'],
      delayMs: 550,
      answer:
        'Hello! I can help you with Kilmer Driving School’s rates ($390 6-Hour course, $160 Edison road test car), 16-year-old NJ permit rules, written test practice, or scheduling lessons.',
      suggestions: INITIAL_SUGGESTIONS,
    };
  }

  return {
    topic: 'general',
    thinkingSteps: [
      'Searching Kilmer Driving School knowledge base…',
      'Checking NJMVC permit & lesson guidelines…',
    ],
    delayMs: 880,
    answer:
      `I want to make sure you get an accurate answer! You can ask me about **rates ($390 / $50 / $160 / $240)**, **16-year-old NJ GDL rules**, **Edison road test cars**, **written test rules**, or **East Brunswick directions**—or call our team directly at **${SCHOOL.phoneDisplay}** (9 AM – 5 PM, 7 days a week).`,
    actions: [
      { label: `Call ${SCHOOL.phoneDisplay}`, href: SCHOOL.phoneHref, primary: true },
      { label: 'Send Online Inquiry', href: '/contact/' },
    ],
    suggestions: INITIAL_SUGGESTIONS,
  };
}
