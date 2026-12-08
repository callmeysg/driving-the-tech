export interface GdlPathway {
  id: 'age16' | 'age17to20' | 'age21plus';
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  steps: Array<{
    step: string;
    detail: string;
  }>;
  restrictions: string[];
  kilmerHelp: string;
}

export const GDL_PATHWAYS: GdlPathway[] = [
  {
    id: 'age16',
    tabLabel: 'Age 16 (Teen Permit)',
    badge: 'Special Learner’s Permit',
    title: 'Starting at Age 16 — Mandatory 6-Hour Driving School Track',
    summary:
      'Under New Jersey GDL law, parents cannot obtain a 16-year-old’s Special Learner’s Permit directly at the MVC counter. A state-licensed driving school like Kilmer Driving School must purchase the permit and complete your mandatory 6 hours of behind-the-wheel training.',
    steps: [
      {
        step: '1. Pass Knowledge & Vision Tests',
        detail:
          'Pass the NJMVC written knowledge test (often via your high school “blue card” or MVC) and complete a vision screening (FREE at our East Brunswick office).',
      },
      {
        step: '2. School Purchases Permit + 6-Hour Lessons ($390 + $50)',
        detail:
          'Provide parental consent (Form BA-412D), original birth certificate or US Passport, and Social Security card. Complete 6 hours behind the wheel in our dual-control car so we can validate your permit.',
      },
      {
        step: '3. Supervised Practice (6 Months & 50 Hours)',
        detail:
          'Practice for at least 6 months with a NJ-licensed driver (age 21+, 3+ years licensed), logging at least 50 total hours including 10 hours at night (Form BA-CSD).',
      },
      {
        step: '4. Pass Road Test at Age 17 → Probationary License',
        detail:
          'Once you turn 17 and finish 6 months of clean supervised driving, pass your NJMVC road test (use our Edison $160 package!) to earn your Probationary License.',
      },
    ],
    restrictions: [
      'Must display reflective red GDL decals on top-left corner of front & rear license plates.',
      'No driving between 11:01 PM and 5:00 AM.',
      'Passenger limit: Parent/guardian/dependents plus 1 additional passenger.',
      'Zero handheld or hands-free cell phone or electronic device use.',
    ],
    kilmerHelp: 'Kilmer handles your permit purchase, FREE vision test, mandatory 6-hour course ($390), and Edison road test car ($160).',
  },
  {
    id: 'age17to20',
    tabLabel: 'Ages 17–20 (Examination)',
    badge: 'Examination Permit (Under 21)',
    title: 'Ages 17 to 20 — Examination Permit GDL Track',
    summary:
      'Drivers aged 17–20 qualify for an Examination Permit after passing the NJMVC written knowledge test (80%+) and vision exam. A 6-month supervised driving period and 50 practice hours still apply before taking the road test.',
    steps: [
      {
        step: '1. Study & Pass the Written Test',
        detail:
          'Schedule an NJMVC knowledge test appointment, pass with 80% or higher, and bring 6 Points of ID (plus parent signature if age 17).',
      },
      {
        step: '2. Complete Professional Behind-the-Wheel Training',
        detail:
          'Schedule behind-the-wheel lessons with Kilmer Driving School (free pick-up & drop-off) to master parallel parking, K-turns, and NJ highway merging.',
      },
      {
        step: '3. Practice 6 Months + 50 Hours (10 at Night)',
        detail:
          'Drive supervised with an eligible NJ driver (21+, 3+ years licensed) and certify your 50 hours on Form BA-CSD before your road test.',
      },
      {
        step: '4. Take the Road Test → Probationary License',
        detail:
          'Pass the road test in an MVC-compliant vehicle (our Road Test Package guarantees examiner brake access) and upgrade after 1 year of clean driving.',
      },
    ],
    restrictions: [
      'Red GDL decals required on front and rear license plates.',
      'Curfew: No driving between 11:01 PM and 5:00 AM.',
      'Passenger limits and strict ban on all cell phone / electronic device use.',
      'All occupants must wear seat belts.',
    ],
    kilmerHelp: 'We coach 17–20-year-old drivers on every road-test maneuver and provide a dual-control vehicle at Edison, Rahway, Eatontown, or Bakers Basin.',
  },
  {
    id: 'age21plus',
    tabLabel: 'Age 21+ (Adult & Immigrant)',
    badge: 'Adult Examination Permit',
    title: 'Age 21 & Older — Fast-Track Adult & Immigrant Pathway',
    summary:
      'Adults 21+ enjoy shorter wait times (3 months supervised practice) and are exempt from GDL passenger, curfew, and decal restrictions once licensed. We also offer specialized multilingual instruction in English, Spanish, and Arabic.',
    steps: [
      {
        step: '1. Pass NJMVC Written Knowledge & Vision Exam',
        detail:
          'Take the 50-question multiple-choice test at NJMVC (available in English, Spanish, Arabic, Hindi, Chinese, and more). Pass with 80% or higher.',
      },
      {
        step: '2. 3-Month Supervised Practice Period',
        detail:
          'Hold your validated Examination Permit for at least 3 months while practicing with a licensed NJ supervising driver (21+, 3+ years experience).',
      },
      {
        step: '3. Behind-the-Wheel Coaching (7 Days a Week)',
        detail:
          'Learn NJ rules, K-turns, parallel parking, and local road test routes with calm English, Spanish, or Arabic-speaking instructors.',
      },
      {
        step: '4. Pass Your NJMVC Road Test',
        detail:
          'Arrive stress-free with our Road Test Package ($160 Edison / $240 regional MVCs) — includes a warm-up refresher and our dual-control test car.',
      },
    ],
    restrictions: [
      'During permit practice: must always be accompanied by a qualified NJ supervising driver (21+, 3+ years licensed).',
      'No GDL red decals or 11:01 PM curfew once you are 21+.',
      'No handheld cell phone use while driving.',
    ],
    kilmerHelp: 'Ideal for busy adults and newly-arrived immigrants: free pick-up & drop-off 7 days a week and multilingual coaching.',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const ROAD_TEST_CHECKLIST: ChecklistItem[] = [
  {
    id: 'permit',
    label: 'Valid NJ Special Learner’s or Examination Permit',
    detail: 'Must be signed, validated, and free of any active suspensions.',
  },
  {
    id: 'id-points',
    label: '6 Points of ID (Original Documents Only)',
    detail: 'E.g., US Passport or Original Birth Certificate + Social Security Card + Proof of NJ Address. No photocopies.',
  },
  {
    id: 'practice-log',
    label: 'Form BA-CSD (If Under Age 21)',
    detail: 'Signed parent/guardian certification verifying 50 supervised practice hours (including 10 hours at night).',
  },
  {
    id: 'supervising-driver',
    label: 'Qualified Supervising Driver',
    detail: 'Must be at least 21 years old with a valid NJ driver’s license held for at least 3 years (included if using Kilmer’s Road Test Package).',
  },
  {
    id: 'vehicle-docs',
    label: 'Current Vehicle Registration & Insurance Card',
    detail: 'Must be active and non-expired; vehicle must also display a valid NJ inspection sticker.',
  },
  {
    id: 'brake-access',
    label: 'Examiner-Accessible Emergency / Parking Brake',
    detail: 'Crucial NJMVC rule: center console cannot block the examiner from reaching the emergency brake. Kilmer test cars are 100% compliant.',
  },
  {
    id: 'gdl-decals',
    label: 'Red Reflective GDL Decals (If Under Age 21)',
    detail: 'Affixed to the top-left corner of both front and rear license plates before entering the test lane.',
  },
];

export const MVC_TEST_CENTERS = [
  {
    name: 'Edison (Kilmer) NJMVC Road Test Center',
    address: '33 Kilmer Rd, Edison, NJ 08817',
    packagePrice: '$160',
    badge: 'Closest to East Brunswick',
    notes: 'Includes quick pre-test refresher lesson + dual-control school vehicle for your road test.',
  },
  {
    name: 'Eatontown NJMVC Road Test Center',
    address: '109 NJ-36, Eatontown, NJ 07724',
    packagePrice: '$240',
    badge: 'Monmouth County',
    notes: 'Includes refresher lesson + school vehicle transportation and test use.',
  },
  {
    name: 'Rahway NJMVC Road Test Center',
    address: '1140 US-1, Rahway, NJ 07065',
    packagePrice: '$240',
    badge: 'Union County',
    notes: 'Includes refresher lesson + school vehicle transportation and test use.',
  },
  {
    name: 'Bakers Basin (Lawrenceville) NJMVC',
    address: '3200 Brunswick Pike (US-1), Lawrenceville, NJ 08648',
    packagePrice: '$240',
    badge: 'Mercer County',
    notes: 'Includes refresher lesson + school vehicle transportation and test use.',
  },
];

export const OFFICIAL_NJMVC_LINKS = [
  {
    title: 'Official NJMVC Website',
    description: 'Main New Jersey Motor Vehicle Commission portal for licensing, permits, and vehicle services.',
    href: 'https://www.nj.gov/mvc/',
  },
  {
    title: 'Schedule Knowledge or Road Test',
    description: 'Official NJMVC appointment portal for written tests, permit upgrades, and road tests.',
    href: 'https://www.nj.gov/mvc/about/appointments.htm',
  },
  {
    title: 'New Jersey Driver Manual',
    description: 'Read the official NJMVC Driver Manual in English and additional languages.',
    href: 'https://www.nj.gov/mvc/about/manuals.htm',
  },
  {
    title: '6 Points of ID Verification Guide',
    description: 'Verify accepted primary, secondary, and address documents before visiting an MVC agency.',
    href: 'https://www.nj.gov/mvc/license/6pointid.htm',
  },
];
