export interface HighwayRoute {
  id: string;
  label: string;
  title: string;
  highwayTag: string;
  estimatedNote: string;
  steps: string[];
}

export const HIGHWAY_ROUTES: HighwayRoute[] = [
  {
    id: 'us1-north',
    label: 'US-1 North',
    title: 'Directions from US-1 North',
    highwayTag: 'Via NJ-18 S → Racetrack Rd → NJ-18 N',
    estimatedNote: 'Look for our office building on the right after turning onto NJ-18 North.',
    steps: [
      'Merge onto NJ-18 South via the ramp toward E Brunswick / S River / Old Bridge.',
      'Continue driving on NJ-18 South.',
      'Take the slight right toward Racetrack Rd.',
      'Turn left onto Racetrack Rd.',
      'Turn left onto NJ-18 North.',
      'Drive approximately 0.4 miles — the office building with Kilmer Driving School will be on your right.',
    ],
  },
  {
    id: 'us1-south',
    label: 'US-1 South',
    title: 'Directions from US-1 South',
    highwayTag: 'Via Route 18 Exit → Racetrack Rd → NJ-18 N',
    estimatedNote: 'Easy turnaround via Racetrack Rd to reach Suite 117A on NJ-18 Northbound.',
    steps: [
      'Take the exit for Route 18 / New Brunswick / East Brunswick.',
      'Merge onto NJ-18 South.',
      'Take the slight right toward Racetrack Rd.',
      'Turn left onto Racetrack Rd.',
      'Turn left onto NJ-18 North.',
      'Drive approximately 0.4 miles — the office building with Kilmer Driving School will be on your right.',
    ],
  },
  {
    id: 'us9-north',
    label: 'US-9 North',
    title: 'Directions from US-9 North',
    highwayTag: 'Direct via NJ-18 North (~6.4 miles)',
    estimatedNote: 'Direct northbound route — no U-turn required.',
    steps: [
      'Use the left lane to merge onto NJ-18 North via the ramp toward New Brunswick.',
      'Drive approximately 6.4 miles straight on NJ-18 North.',
      'The office building with Kilmer Driving School will be on your right.',
    ],
  },
  {
    id: 'us9-south',
    label: 'US-9 South',
    title: 'Directions from US-9 South',
    highwayTag: 'Via Spring Valley Rd → NJ-18 North (~5.5 miles)',
    estimatedNote: 'Direct northbound approach onto NJ-18 North.',
    steps: [
      'Bear right toward Spring Valley Rd (follow signs for NJ-18 N / Spring Valley Rd).',
      'Turn right onto Spring Valley Rd (signs for NJ-18 N).',
      'Turn right onto NJ-18 North.',
      'Drive approximately 5.5 miles — the office building with Kilmer Driving School will be on your right.',
    ],
  },
  {
    id: 'turnpike-north',
    label: 'NJ Turnpike North',
    title: 'Directions from New Jersey Turnpike North',
    highwayTag: 'Exit 9 → NJ-18 South → Racetrack Rd → NJ-18 N',
    estimatedNote: 'Exit 9 connects directly onto NJ-18 Southbound.',
    steps: [
      'Take Exit 9 for NJ-18 toward U.S. 1 / New Brunswick / East Brunswick.',
      'Keep left at the fork, and follow signs for NJ-18 South.',
      'Keep left and merge onto NJ-18 South.',
      'Drive on NJ-18 South and take the slight right toward Racetrack Rd.',
      'Turn left onto Racetrack Rd.',
      'Turn left onto NJ-18 North.',
      'Drive approximately 0.4 miles — the office building with Kilmer Driving School will be on your right.',
    ],
  },
  {
    id: 'turnpike-south',
    label: 'NJ Turnpike South',
    title: 'Directions from New Jersey Turnpike South',
    highwayTag: 'Exit 9 → NJ-18 South → Racetrack Rd → NJ-18 N',
    estimatedNote: 'Same Exit 9 connection from southbound Turnpike lanes.',
    steps: [
      'Take Exit 9 for NJ-18 toward U.S. 1 / New Brunswick / East Brunswick.',
      'Keep left at the fork, and follow signs for NJ-18 South.',
      'Keep left and merge onto NJ-18 South.',
      'Drive on NJ-18 South and take the slight right toward Racetrack Rd.',
      'Turn left onto Racetrack Rd.',
      'Turn left onto NJ-18 North.',
      'Drive approximately 0.4 miles — the office building with Kilmer Driving School will be on your right.',
    ],
  },
];
