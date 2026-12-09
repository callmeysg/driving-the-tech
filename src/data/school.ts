export const IS_DEMO = false;

export const DEVELOPER = {
  name: 'Aryan',
  alias: 'singhtwenty2',
  portfolioUrl: 'https://singhtwenty2.app/',
  showDemoAttribution: true,
} as const;

export const SCHOOL = {
  name: 'Kilmer Driving School',
  tagline: 'East Brunswick, NJ Driving Lessons',
  licenseNumber: '000293',
  phoneDisplay: '(732) 955-6552',
  phoneHref: 'tel:+17329556552',
  address: {
    street: '646 State Route 18, Suite 117A',
    city: 'East Brunswick',
    state: 'NJ',
    zip: '08816',
    full: '646 State Route 18, Suite 117A, East Brunswick, NJ 08816',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=646+State+Route+18+Suite+117A+East+Brunswick+NJ+08816',
    appleMapsUrl:
      'https://maps.apple.com/?q=646+State+Route+18+Suite+117A+East+Brunswick+NJ+08816',
    embedUrl:
      'https://maps.google.com/maps?q=646+NJ-18,+East+Brunswick,+NJ+08816&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  hours: {
    summary: '9:00 AM – 5:00 PM',
    days: '7 Days a Week',
    officeNote: 'Office visits are by appointment only.',
    availabilityNote: 'Available year-round in all weather conditions.',
  },
  policies: {
    cancellation:
      'We respectfully request at least 24 hours’ notice for cancellations or rescheduling of appointments.',
    pickup: 'Free door-to-door pick-up and drop-off for driving lessons across New Jersey.',
    insuranceDiscount:
      'Upon completing your driving course with Kilmer Driving School, you receive a certificate you can provide to your auto insurance company for up to a 10% insurance discount.',
  },
  languages: ['English', 'Spanish', 'Arabic'],
  serviceAreas: [
    'East Brunswick',
    'New Brunswick',
    'North Brunswick',
    'Monroe Township',
    'Somerset',
    'Edison',
    'South River',
    'Old Bridge',
    'Middlesex County & All of New Jersey',
  ],
  pricing: {
    sixHourCourse: {
      id: '6-hour-course',
      name: 'NJ State-Required 6-Hour Behind-the-Wheel Course',
      shortName: '6-Hour State Course',
      price: 390,
      note: 'Does not include road test service. Mandatory for 16-year-old NJ Special Learner’s Permit validation.',
    },
    permitRegistration: {
      id: 'permit-registration',
      name: 'Permit & Registration Processing',
      shortName: 'Permit + Registration',
      price: 50,
      note: 'Includes permit paperwork handling plus a FREE vision test at our East Brunswick office.',
    },
    visionTest: {
      name: 'Office Vision Screening',
      price: 0,
      label: 'FREE',
      note: 'Provided free of charge at our East Brunswick office (by appointment).',
    },
    roadTestEdison: {
      id: 'road-test-edison',
      name: 'Road Test Package — Edison (Kilmer) DMV',
      shortName: 'Edison Road Test Package',
      price: 160,
      note: 'Includes a quick pre-test refresher lesson plus use of our dual-control school car for the exam.',
    },
    roadTestOther: {
      id: 'road-test-other',
      name: 'Road Test Package — Eatontown, Rahway & Bakers Basin DMV',
      shortName: 'Regional MVC Road Test Package',
      price: 240,
      note: 'Includes a quick pre-test refresher lesson plus use of our dual-control school car for the exam.',
    },
  },
  curriculum: [
    {
      title: 'Vehicle Controls & Safety',
      detail: 'Explanation of dashboard instrumentation, controls, and driver safety features inside the car.',
    },
    {
      title: 'Rules of the Road',
      detail: 'Comprehensive teaching of New Jersey traffic laws, right-of-way, and defensive habits.',
    },
    {
      title: 'Street Signs & Signals',
      detail: 'Clear recognition of regulatory signs, warning markings, and traffic light signals.',
    },
    {
      title: 'Starting, Braking & Control',
      detail: 'Smooth starting, stopping, controlled braking, and confident acceleration.',
    },
    {
      title: 'Intersections & Pedestrians',
      detail: 'Navigating busy intersections, right-of-way judgment, and pedestrian safety.',
    },
    {
      title: 'Reverse Driving',
      detail: 'Controlled backing, mirror/over-the-shoulder scanning, and straight-line reversing.',
    },
    {
      title: 'All Types of Parking',
      detail: 'Step-by-step mastery of parallel parking, angle parking, and perpendicular stalls.',
    },
    {
      title: 'Turns, U-Turns & K-Turns',
      detail: 'Fundamentals of right turns, left turns, U-turns, and 3-point K-turns for the road test.',
    },
    {
      title: 'Highway Driving',
      detail: 'Confident highway entering, merging, lane changing, following distance, and exiting.',
    },
  ],
  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services/' },
    { label: 'Written Test', href: '/written-test/' },
    { label: 'NJ Motor Vehicle', href: '/nj-motor-vehicle/' },
    { label: 'Directions', href: '/directions/' },
    { label: 'Contact Us', href: '/contact/' },
  ],
} as const;
