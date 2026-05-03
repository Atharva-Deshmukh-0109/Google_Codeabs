export const RULING_PARTY = {
  name: 'National Democratic Alliance (NDA)',
  leadParty: 'Bharatiya Janata Party (BJP)',
  leadPartyShort: 'BJP',
  color: '#FF6B00',
  emoji: '🪷',
  pm: 'Narendra Modi',
  pmSince: 'May 26, 2014',
  termStart: 'June 9, 2024',
  seatsWon: 293,
  totalSeats: 543,
  majorityMark: 272,
  allianceParties: ['BJP (240)', 'TDP (16)', 'JDU (12)', 'Shiv Sena (7)', 'LJP(RV) (5)', 'Others (13)'],
  howCameToPower: [
    { year: '2014', icon: '🌊', title: 'Modi Wave', desc: 'BJP alone won 282 seats — first party since 1984 to win outright majority.' },
    { year: '2019', icon: '🚀', title: 'Strong Mandate', desc: 'BJP won 303 seats — its best performance. NDA total crossed 350 seats.' },
    { year: '2024', icon: '🤝', title: 'Coalition Gov', desc: 'BJP won 240 seats. Formed gov with NDA allies TDP and JDU.' },
  ],
};

export const ELECTION_RESULTS = [
  {
    year: 2024, turnout: 66.3,
    didYouKnow: 'The 2024 election was the world\'s largest democratic exercise with ~970 million eligible voters.',
    results: [
      { party: 'BJP', seats: 240, voteShare: 36.6, color: '#FF6B00', prevSeats: 303 },
      { party: 'INC', seats: 99,  voteShare: 21.2, color: '#1A75CF', prevSeats: 52 },
      { party: 'SP',  seats: 37,  voteShare: 8.0,  color: '#E31E24', prevSeats: 5 },
      { party: 'AITC',seats: 29, voteShare: 7.4,  color: '#229954', prevSeats: 22 },
      { party: 'DMK', seats: 22,  voteShare: 3.5,  color: '#8B0000', prevSeats: 23 },
      { party: 'Others',seats: 116,voteShare: 23.3, color: '#94a3b8', prevSeats: 138 },
    ]
  },
  {
    year: 2019, turnout: 67.4,
    didYouKnow: '2019 had the highest ever voter turnout in Indian history at 67.4%.',
    results: [
      { party: 'BJP', seats: 303, voteShare: 37.4, color: '#FF6B00', prevSeats: 282 },
      { party: 'INC', seats: 52,  voteShare: 19.5, color: '#1A75CF', prevSeats: 44 },
      { party: 'DMK', seats: 23,  voteShare: 3.4,  color: '#8B0000', prevSeats: 0 },
      { party: 'AITC',seats: 22,  voteShare: 4.1,  color: '#229954', prevSeats: 34 },
      { party: 'Others',seats: 143,voteShare: 35.6, color: '#94a3b8', prevSeats: 183 },
    ]
  }
];

export const HOUSE_COMPOSITION = {
  loksabha: {
    name: 'Lok Sabha (18th)',
    total: 543,
    majority: 272,
    parties: [
      { party: 'BJP',    seats: 240, color: '#FF6B00' },
      { party: 'INC',    seats: 99,  color: '#1A75CF' },
      { party: 'SP',     seats: 37,  color: '#E31E24' },
      { party: 'AITC',   seats: 29,  color: '#229954' },
      { party: 'DMK',    seats: 22,  color: '#8B0000' },
      { party: 'Others', seats: 116, color: '#94a3b8' },
    ]
  },
  rajyasabha: {
    name: 'Rajya Sabha',
    total: 245,
    majority: 123,
    parties: [
      { party: 'BJP',    seats: 94,  color: '#FF6B00' },
      { party: 'INC',    seats: 26,  color: '#1A75CF' },
      { party: 'AITC',   seats: 13,  color: '#229954' },
      { party: 'Others', seats: 112, color: '#94a3b8' },
    ]
  }
};

export const STATE_ASSEMBLIES = [
  { 
    state: 'Maharashtra', seats: 288, majority: 145, 
    power: 'Mahayuti (BJP+Shiv Sena+NCP)', lead: 'Eknath Shinde (CM)',
    story: 'Formed after splits in Shiv Sena and NCP. NDA holds majority since 2022.',
    prev: [ { year: 2019, seats: 161 }, { year: 2014, seats: 185 } ]
  },
  { 
    state: 'Uttar Pradesh', seats: 403, majority: 202, 
    power: 'BJP Alliance', lead: 'Yogi Adityanath (CM)',
    story: 'Won historic second consecutive term in 2022 with 273 seats.',
    prev: [ { year: 2022, seats: 273 }, { year: 2017, seats: 325 } ]
  },
  { 
    state: 'West Bengal', seats: 294, majority: 148, 
    power: 'All India Trinamool Congress', lead: 'Mamata Banerjee (CM)',
    story: 'Landslide victory in 2021 against a strong BJP challenge.',
    prev: [ { year: 2021, seats: 215 }, { year: 2016, seats: 211 } ]
  },
  { 
    state: 'Karnataka', seats: 224, majority: 113, 
    power: 'Indian National Congress', lead: 'Siddaramaiah (CM)',
    story: 'INC won clear majority in 2023, ousting the BJP government.',
    prev: [ { year: 2023, seats: 135 }, { year: 2018, seats: 80 } ]
  },
  { 
    state: 'Tamil Nadu', seats: 234, majority: 118, 
    power: 'DMK Alliance (MVA)', lead: 'M.K. Stalin (CM)',
    story: 'DMK-led alliance won convincingly in 2021 after a decade of AIADMK rule.',
    prev: [ { year: 2021, seats: 159 }, { year: 2016, seats: 89 } ]
  },
  { state: 'Bihar', seats: 243, majority: 122, power: 'NDA (JDU+BJP)', lead: 'Nitish Kumar (CM)' },
  { state: 'Delhi (NCT)', seats: 70, majority: 36, power: 'AAP', lead: 'Atishi (CM)' },
  { state: 'Gujarat', seats: 182, majority: 92, power: 'BJP', lead: 'Bhupendra Patel (CM)' },
];
