// Election data for India (Parliamentary, Local, Generic)
export const ELECTION_TYPES = {
  parliamentary: {
    id: 'parliamentary',
    name: 'Parliamentary (Lok Sabha)',
    icon: '🏛️',
    color: '#1A3C6E',
    description: 'India\'s general election electing 543 members to the lower house of Parliament.',
    authority: 'Election Commission of India (ECI)',
    frequency: 'Every 5 years',
    lastHeld: '2024 (April 19 – June 1)',
    nextExpected: '2029',
    phases: 7,
    seats: 543,
    timeline: [
      {
        id: 1,
        phase: 'Pre-Election',
        title: 'Electoral Roll & Voter Registration',
        icon: '📋',
        color: '#1A3C6E',
        duration: '3–6 months before',
        deadline: 'Typically Jan 1 qualifying date',
        urgency: 'critical',
        summary: 'Ensure your name is on the electoral roll before the deadline. This is your gateway to voting.',
        details: [
          { step: '1', title: 'Check your name', desc: 'Visit voters.eci.gov.in or use the Voter Helpline App to verify if you are already registered.' },
          { step: '2', title: 'Fill Form 6 (new voters)', desc: 'Indian citizens aged 18+ fill Form 6 online or obtain it from the local Booth Level Officer (BLO).' },
          { step: '3', title: 'Submit documents', desc: 'Attach proof of age (birth certificate/Aadhaar) and proof of address. Submit to your Electoral Registration Officer (ERO).' },
          { step: '4', title: 'Receive EPIC', desc: 'Your Electors\' Photo Identity Card (Voter ID) is issued. Aadhaar, Passport, PAN, or Driving License are also accepted on voting day.' },
        ],
        resources: [
          { label: 'Voters\' Service Portal', url: 'https://voters.eci.gov.in' },
          { label: 'Form 6 Download', url: 'https://eci.gov.in' },
        ],
        quiz: {
          question: 'At what age can an Indian citizen register to vote?',
          options: ['16', '18', '21', '25'],
          answer: '18',
          explanation: 'Indian citizens aged 18 or above, as of January 1 of the qualifying year, are eligible to register.'
        }
      },
      {
        id: 2,
        phase: 'Pre-Election',
        title: 'Election Announcement & Model Code',
        icon: '📢',
        color: '#2556a0',
        duration: '6–8 weeks before polling',
        deadline: 'ECI Notification Date',
        urgency: 'high',
        summary: 'ECI announces election schedule. The Model Code of Conduct (MCC) comes into effect immediately, restricting government freebies and political actions.',
        details: [
          { step: '1', title: 'ECI Press Conference', desc: 'Chief Election Commissioner announces the schedule — number of phases, key dates.' },
          { step: '2', title: 'Model Code of Conduct (MCC)', desc: 'Immediately active. Governs conduct of political parties, candidates, and sitting governments. No new policy announcements.' },
          { step: '3', title: 'Candidate Nominations', desc: 'Candidates file nomination papers with their Returning Officer (RO). Must include affidavit of assets, liabilities, and criminal records (if any).' },
          { step: '4', title: 'Scrutiny & Withdrawal', desc: 'Nomination papers are examined. Candidates have a window to withdraw.' },
        ],
        resources: [
          { label: 'ECI Official Site', url: 'https://eci.gov.in' },
          { label: 'MCC Guidelines', url: 'https://eci.gov.in' },
        ],
        quiz: {
          question: 'What is the purpose of the Model Code of Conduct?',
          options: ['Fix voting machine errors', 'Govern party/candidate conduct during elections', 'Count votes', 'Issue Voter IDs'],
          answer: 'Govern party/candidate conduct during elections',
          explanation: 'The MCC ensures a level playing field by restricting government announcements, freebies, and unethical campaigning during the election period.'
        }
      },
      {
        id: 3,
        phase: 'Campaign',
        title: 'Election Campaigning',
        icon: '🎙️',
        color: '#D4A017',
        duration: '4–5 weeks before polling',
        deadline: '48 hrs before polling day (campaign silence)',
        urgency: 'medium',
        summary: 'Political parties and candidates hold rallies, door-to-door campaigns, and media outreach. Strict expenditure limits apply.',
        details: [
          { step: '1', title: 'Campaign Activities', desc: 'Rallies, public meetings, door-to-door canvassing, social media campaigns.' },
          { step: '2', title: 'Expenditure Limits', desc: 'Candidates must stay within ECI-mandated expenditure limits (e.g., ₹95 lakh for Lok Sabha 2024).' },
          { step: '3', title: 'Media Certification (MCMC)', desc: 'All political ads on TV/radio must be pre-certified by Media Certification & Monitoring Committees.' },
          { step: '4', title: 'Campaign Silence', desc: '48 hours before polling day, all campaigning stops to allow voters to make calm decisions.' },
        ],
        resources: [
          { label: 'Know Your Candidate', url: 'https://affidavit.eci.gov.in' },
        ],
        quiz: {
          question: 'How many hours before polling must campaign silence begin?',
          options: ['12 hours', '24 hours', '48 hours', '72 hours'],
          answer: '48 hours',
          explanation: 'ECI mandates a 48-hour campaign silence period before polling begins to prevent last-minute undue influence.'
        }
      },
      {
        id: 4,
        phase: 'Voting Day',
        title: 'Polling Day',
        icon: '🗳️',
        color: '#C0392B',
        duration: 'Election Day (7 AM – 6 PM)',
        deadline: 'Varies by phase',
        urgency: 'critical',
        summary: 'Cast your vote at your designated polling booth using the Electronic Voting Machine (EVM). Carry valid ID.',
        details: [
          { step: '1', title: 'Arrive at your polling booth', desc: 'Your booth is printed on your Voter Slip (distributed by BLO) or found on the Voter Portal.' },
          { step: '2', title: 'Identity verification', desc: 'Officials verify your name in the electoral roll and check your ID (Voter ID, Aadhaar, Passport, PAN, Driving License, etc.).' },
          { step: '3', title: 'Inking', desc: 'Indelible ink is applied to your left index finger to prevent double voting.' },
          { step: '4', title: 'Cast your vote on EVM', desc: 'Press the button next to your chosen candidate\'s name and symbol on the Electronic Voting Machine.' },
          { step: '5', title: 'VVPAT Verification', desc: 'The Voter-Verified Paper Audit Trail (VVPAT) shows a slip for 7 seconds confirming your vote before it drops into the sealed box.' },
        ],
        resources: [
          { label: 'Find Your Polling Booth', url: 'https://voters.eci.gov.in' },
          { label: 'Voter Helpline', url: 'tel:1950' },
        ],
        quiz: {
          question: 'What does VVPAT stand for?',
          options: ['Voter-Verified Paper Audit Trail', 'Vote Validation Processing & Tracking', 'Verified Voter Paper Access Terminal', 'Voter Verified Public Audit Trail'],
          answer: 'Voter-Verified Paper Audit Trail',
          explanation: 'VVPAT is a transparency mechanism that shows voters a paper slip of their vote for 7 seconds before sealing, allowing verification.'
        }
      },
      {
        id: 5,
        phase: 'Post-Election',
        title: 'Counting & Certification',
        icon: '📊',
        color: '#27ae60',
        duration: 'Results day (typically 8 AM onwards)',
        deadline: 'June 4, 2024 (Last General Election)',
        urgency: 'low',
        summary: 'Votes are counted at designated counting centres under ECI supervision. The winning candidate is officially certified by the Returning Officer.',
        details: [
          { step: '1', title: 'EVM transport', desc: 'EVMs stored in strong-rooms under security and CCTV surveillance between polling and counting.' },
          { step: '2', title: 'Counting begins', desc: 'Postal ballots (for armed forces, etc.) are counted first. EVM results follow, round by round.' },
          { step: '3', title: 'Official declaration', desc: 'The Returning Officer declares the result for each constituency.' },
          { step: '4', title: 'Government formation', desc: 'The party/coalition with a majority (272+ seats) is invited by the President to form the government.' },
          { step: '5', title: 'Swearing in', desc: 'The new Prime Minister and Cabinet are sworn in by the President at Rashtrapati Bhavan.' },
        ],
        resources: [
          { label: 'ECI Results Portal', url: 'https://results.eci.gov.in' },
        ],
        quiz: {
          question: 'How many seats are needed for a majority in India\'s Lok Sabha?',
          options: ['200', '250', '272', '300'],
          answer: '272',
          explanation: 'Lok Sabha has 543 elected seats. A party or coalition needs 272 (simple majority) to form the government.'
        }
      }
    ]
  },
  local: {
    id: 'local',
    name: 'Local Body Elections',
    icon: '🏘️',
    color: '#8e44ad',
    description: 'Elections for Panchayati Raj Institutions (rural) and Urban Local Bodies — Nagar Panchayats, Municipal Councils, and Municipal Corporations.',
    authority: 'State Election Commission (SEC)',
    frequency: 'Every 5 years (constitutionally mandated)',
    lastHeld: 'Varies by state',
    nextExpected: 'Varies by state',
    phases: 1,
    seats: 'Varies by ward',
    timeline: [
      {
        id: 1,
        phase: 'Pre-Election',
        title: 'Delimitation & Reservation',
        icon: '🗺️',
        color: '#8e44ad',
        duration: '2–3 months before',
        deadline: 'Pre-notification',
        urgency: 'high',
        summary: 'Wards are drawn based on population. Seats are reserved for SC, ST, Women (min 1/3rd), and OBC as per state laws.',
        details: [
          { step: '1', title: 'Ward delimitation', desc: 'The State Election Commission divides the area into wards based on the latest census population data.' },
          { step: '2', title: 'Seat reservation', desc: 'Seats are reserved for Scheduled Castes (SC), Scheduled Tribes (ST), Women (minimum 33%), and OBC (varies by state).' },
          { step: '3', title: 'Electoral roll preparation', desc: 'A local electoral roll is prepared separately from the Lok Sabha roll, specific to each ward.' },
          { step: '4', title: 'Check your ward', desc: 'Verify your ward number and reserved category through your state\'s SEC website or local municipality.' },
        ],
        resources: [{ label: 'Find your State SEC', url: 'https://eci.gov.in' }],
        quiz: {
          question: 'Which authority conducts local body elections in India?',
          options: ['Election Commission of India', 'State Election Commission', 'District Collector', 'Ministry of Home Affairs'],
          answer: 'State Election Commission',
          explanation: 'Under the 73rd and 74th Amendment Acts, State Election Commissions (SECs) are constitutionally mandated to conduct local body elections.'
        }
      },
      {
        id: 2,
        phase: 'Pre-Election',
        title: 'Official Notification & Nominations',
        icon: '📝',
        color: '#2980b9',
        duration: '3–4 weeks before polling',
        deadline: 'SEC Notification Date',
        urgency: 'critical',
        summary: 'SEC issues official election notification. Candidates file nominations disclosing assets, liabilities, and criminal records.',
        details: [
          { step: '1', title: 'SEC Notification', desc: 'State Election Commission issues the official election notification with schedule, ward lists, and rules.' },
          { step: '2', title: 'Candidate nominations', desc: 'Candidates file nomination papers with the Returning Officer (RO) within the specified window.' },
          { step: '3', title: 'Affidavit disclosure', desc: 'All candidates must file an affidavit detailing assets, liabilities, and any criminal cases.' },
          { step: '4', title: 'Scrutiny & withdrawal', desc: 'Nominations are scrutinized for eligibility. A window is given for withdrawal.' },
        ],
        resources: [{ label: 'SEC Portals', url: 'https://eci.gov.in' }],
        quiz: {
          question: 'What must candidates disclose in their nomination affidavit?',
          options: ['Only assets', 'Assets, liabilities, and criminal records', 'Only education qualifications', 'Only income tax returns'],
          answer: 'Assets, liabilities, and criminal records',
          explanation: 'Candidates are required to publicly disclose their financial standing (assets/liabilities) and any criminal cases in a sworn affidavit.'
        }
      },
      {
        id: 3,
        phase: 'Campaign',
        title: 'Campaigning Period',
        icon: '📣',
        color: '#D4A017',
        duration: '2–3 weeks',
        deadline: '48 hrs before polling',
        urgency: 'medium',
        summary: 'Candidates campaign within their wards. Spending limits and Model Code of Conduct apply at the local level too.',
        details: [
          { step: '1', title: 'Door-to-door campaign', desc: 'Local candidates visit homes, markets, and community spaces within their ward.' },
          { step: '2', title: 'Ward meetings', desc: 'Public meetings, street plays (nukkad nataks), and local rallies are common.' },
          { step: '3', title: 'Campaign finance', desc: 'All expenditure must be recorded and submitted to the SEC after the election.' },
          { step: '4', title: 'Campaign silence', desc: '48 hours before polling, all campaign activities must cease.' },
        ],
        resources: [],
        quiz: {
          question: 'What is a "Nukkad Natak" in the context of local elections?',
          options: ['An online campaign', 'A street play used for voter outreach', 'A type of nomination form', 'A counting procedure'],
          answer: 'A street play used for voter outreach',
          explanation: 'Nukkad Nataks (street plays) are a traditional and effective way to reach voters at the local community level, especially in rural areas.'
        }
      },
      {
        id: 4,
        phase: 'Voting Day',
        title: 'Polling Day',
        icon: '🗳️',
        color: '#C0392B',
        duration: 'Designated polling hours',
        deadline: 'Local SEC schedule',
        urgency: 'critical',
        summary: 'Vote at your ward\'s polling booth. The process uses EVMs in urban areas; some rural areas may still use ballot papers.',
        details: [
          { step: '1', title: 'Find your booth', desc: 'Check your local SEC website or the ECI Voter Portal for your polling booth address.' },
          { step: '2', title: 'Carry valid ID', desc: 'Voter ID, Aadhaar, or any other photo identity proof accepted by the SEC.' },
          { step: '3', title: 'Verification & inking', desc: 'Name is verified in the local roll and indelible ink is applied.' },
          { step: '4', title: 'Cast vote', desc: 'Vote on the EVM or ballot paper depending on the area. You may vote for ward member, Sarpanch/Mayor, etc. simultaneously.' },
        ],
        resources: [{ label: 'Voter Helpline', url: 'tel:1950' }],
        quiz: {
          question: 'For local body elections, which electoral roll is used?',
          options: ['Lok Sabha electoral roll', 'Rajya Sabha roll', 'Local ward-specific electoral roll', 'State Assembly roll'],
          answer: 'Local ward-specific electoral roll',
          explanation: 'A separate local electoral roll is prepared for each ward/Panchayat, independent of the Parliamentary or Legislative Assembly rolls.'
        }
      },
      {
        id: 5,
        phase: 'Post-Election',
        title: 'Counting & New Body',
        icon: '🏆',
        color: '#27ae60',
        duration: 'Counting day',
        deadline: 'Per SEC schedule',
        urgency: 'low',
        summary: 'Votes are counted and winners declared. The new Panchayat/Municipal body is constituted and its first meeting is held.',
        details: [
          { step: '1', title: 'Counting at taluka/district HQ', desc: 'Votes from multiple wards are often counted at a common centre under SEC supervision.' },
          { step: '2', title: 'Ward winners declared', desc: 'RO announces the winner for each ward, who becomes a Councillor or Panchayat Member.' },
          { step: '3', title: 'Mayor/Sarpanch election', desc: 'The newly elected members then vote among themselves (or indirectly) to elect the Mayor, Chairperson, or Sarpanch.' },
          { step: '4', title: 'First body meeting', desc: 'The new local body holds its inaugural meeting, the new council is sworn in, and work begins.' },
        ],
        resources: [],
        quiz: {
          question: 'How is the Mayor of a Municipal Corporation typically chosen?',
          options: ['Directly by voters', 'Appointed by the State Government', 'Elected by the newly elected council members', 'Selected by the State Election Commission'],
          answer: 'Elected by the newly elected council members',
          explanation: 'In most states, the Mayor is elected indirectly — the councillors who win their wards then vote among themselves to choose the Mayor.'
        }
      }
    ]
  }
};

export const FAQ_DATA = [
  {
    q: 'Who can vote in Indian elections?',
    a: 'Any Indian citizen aged 18 or above, enrolled in the electoral roll of a constituency, can vote. NRI citizens can register under Form 6A but must be physically present to vote.',
    tag: 'Eligibility'
  },
  {
    q: 'What IDs are accepted at the polling booth?',
    a: 'Voter ID (EPIC) is primary, but alternatives include: Aadhaar Card, Passport, Driving License, PAN Card, MNREGA Job Card, Smart Card issued by RGI, Pension Document with photo, and Service Photo ID issued by Central/State Govt.',
    tag: 'Voting'
  },
  {
    q: 'What is NOTA?',
    a: '"None of the Above" (NOTA) allows voters to officially reject all candidates. Introduced in 2013 after a Supreme Court order. It appears last on the EVM. NOTA votes are counted but do not affect who wins.',
    tag: 'Voting'
  },
  {
    q: 'Can I vote from anywhere in India?',
    a: 'No. You can only vote in the constituency where you are registered. Postal ballots are allowed for specific groups like armed forces personnel, government employees on election duty, and people with disabilities (in select states).',
    tag: 'Voting'
  },
  {
    q: 'What is the difference between Lok Sabha and Rajya Sabha?',
    a: 'Lok Sabha (House of the People) is directly elected by citizens every 5 years — this is what we call a General Election. Rajya Sabha (Council of States) is indirectly elected by State Legislative Assembly members and is a permanent body (never fully dissolved).',
    tag: 'Structure'
  },
  {
    q: 'What happens if I move to a new city?',
    a: 'You must update your voter registration by submitting Form 8 (change of address) online at voters.eci.gov.in or to your local ERO. Until updated, you must return to your original constituency to vote.',
    tag: 'Registration'
  },
  {
    q: 'What is the Election Commission of India?',
    a: 'ECI is an autonomous constitutional body (Article 324) responsible for superintendence, direction, and control of elections to Parliament and State Legislatures. It is headed by the Chief Election Commissioner.',
    tag: 'Structure'
  },
  {
    q: 'What are EVMs and are they secure?',
    a: 'Electronic Voting Machines (EVMs) are standalone devices with no wireless/internet connectivity. They are programmed once and sealed. The VVPAT (paper audit trail) adds an additional layer of transparency. They have been upheld by the Supreme Court of India.',
    tag: 'Technology'
  }
];

export const QUIZ_ACHIEVEMENTS = [
  { score: 1,  badge: '🌱', title: 'Civic Seedling',   desc: 'You\'ve taken your first step!' },
  { score: 3,  badge: '🗳️', title: 'Ballot Beginner',  desc: 'You know the basics!' },
  { score: 5,  badge: '📖', title: 'Democracy Scholar', desc: 'Impressive knowledge!' },
  { score: 8,  badge: '🏛️', title: 'Civic Champion',   desc: 'You truly understand democracy!' },
  { score: 10, badge: '⭐', title: 'ElectIQ Master',   desc: 'Perfect score! Democracy is safe with you.' },
];

export const GLOSSARY_TERMS = [
  { term: 'Affidavit', definition: 'A sworn statement filed by candidates disclosing assets, liabilities, criminal cases, and educational qualifications before an election.', category: 'Legal' },
  { term: 'Anti-Defection Law', definition: 'Part of the Tenth Schedule (added 1985). Disqualifies legislators who voluntarily give up party membership or vote against party whip.', category: 'Constitutional' },
  { term: 'Article 324', definition: 'The constitutional provision establishing the Election Commission of India and granting it superintendence over all elections to Parliament and State Legislatures.', category: 'Constitutional' },
  { term: 'Booth Level Officer (BLO)', definition: 'A government official assigned to one or more polling booths to maintain the electoral roll, distribute voter slips, and assist voters.', category: 'Administration' },
  { term: 'By-election', definition: 'An election held outside the regular schedule to fill a vacant seat caused by death, resignation, or disqualification of a sitting member.', category: 'Elections' },
  { term: 'Constituency', definition: 'A defined geographical area whose eligible voters elect one representative to a legislative body (Lok Sabha seat, Vidhan Sabha seat, etc.).', category: 'Elections' },
  { term: 'Delimitation', definition: 'The process of redrawing electoral constituency boundaries based on updated census data, carried out by a Delimitation Commission.', category: 'Administration' },
  { term: 'Electoral Roll', definition: 'The official list of all eligible voters registered in a constituency. Also called the voter list. Must be updated regularly.', category: 'Registration' },
  { term: 'EPIC', definition: 'Electors\' Photo Identity Card — the official Voter ID card issued by the Election Commission of India to registered voters.', category: 'Registration' },
  { term: 'EVM', definition: 'Electronic Voting Machine — a standalone electronic device used for casting votes. Has no internet or wireless connectivity.', category: 'Technology' },
  { term: 'Form 6', definition: 'The application form used by new voters (18+) to register on the electoral roll for the first time.', category: 'Registration' },
  { term: 'Form 7', definition: 'The form used to object to or request deletion of an entry from the electoral roll.', category: 'Registration' },
  { term: 'Form 8', definition: 'The form used to make corrections or update details (such as change of address) in an existing voter registration.', category: 'Registration' },
  { term: 'Hung Parliament', definition: 'A situation where no single party or pre-election alliance wins a clear majority in the legislature. Requires post-election coalition building.', category: 'Political' },
  { term: 'Lok Sabha', definition: 'The lower house of India\'s Parliament, directly elected by citizens every 5 years. Has 543 elected seats. The government is formed by the majority party/coalition here.', category: 'Parliament' },
  { term: 'MCC', definition: 'Model Code of Conduct — a set of guidelines issued by ECI that governs the conduct of political parties and candidates from election announcement until results.', category: 'Elections' },
  { term: 'NOTA', definition: '"None of the Above" — an option on the EVM allowing voters to officially reject all candidates. Introduced in 2013 by Supreme Court order. Does not affect the outcome.', category: 'Voting' },
  { term: 'Panchayat', definition: 'The grassroots local self-governance body in rural India established under the 73rd Amendment. Comprises Gram Panchayat, Panchayat Samiti, and Zila Parishad tiers.', category: 'Local Bodies' },
  { term: 'Postal Ballot', definition: 'A facility allowing certain voters (armed forces, election duty officials, people with disabilities in some states) to vote by post without visiting a booth.', category: 'Voting' },
  { term: 'Rajya Sabha', definition: 'The upper house of India\'s Parliament (Council of States). A permanent body of 245 members — 233 elected by State Assemblies, 12 nominated by the President.', category: 'Parliament' },
  { term: 'Returning Officer (RO)', definition: 'The government official responsible for overseeing the election in a specific constituency — from receiving nominations to declaring the result.', category: 'Administration' },
  { term: 'Scheduled Tribes (ST)', definition: 'Communities notified under Article 342 of the Constitution, entitled to specific reservations in Parliament, State Assemblies, and local bodies.', category: 'Constitutional' },
  { term: 'Strong Room', definition: 'A secure, sealed facility where EVMs are stored between polling day and counting day, under CCTV surveillance and security personnel.', category: 'Technology' },
  { term: 'Swing', definition: 'The shift in vote share between two elections. A positive swing means more votes compared to the last election; negative means fewer.', category: 'Analysis' },
  { term: 'Tenth Schedule', definition: 'Also called the Anti-Defection Law, added by the 52nd Amendment in 1985. Prevents elected representatives from switching parties after winning elections.', category: 'Constitutional' },
  { term: 'Vidhan Parishad', definition: 'The upper house (Legislative Council) of a State Legislature. Only 6 states have it: UP, Bihar, Maharashtra, Karnataka, Andhra Pradesh, and Telangana.', category: 'Legislature' },
  { term: 'Vidhan Sabha', definition: 'The lower house (Legislative Assembly) of a State Legislature, directly elected by voters. The state government is formed by the majority party/coalition here.', category: 'Legislature' },
  { term: 'Voter Slip', definition: 'A document distributed by BLOs before elections, containing the voter\'s name, serial number, booth details, and polling day information.', category: 'Voting' },
  { term: 'VVPAT', definition: 'Voter Verified Paper Audit Trail — a printer attached to EVM that shows a paper slip of your vote for 7 seconds before sealing it, allowing verification.', category: 'Technology' },
  { term: 'Whip', definition: 'An official of a political party in the legislature who ensures that party members vote according to the party\'s direction on key issues. Violating a whip can invoke anti-defection.', category: 'Political' },
];

export const INDIA_MAP_ELECTIONS = [
  { id: 1, name: 'Lok Sabha General Election', type: 'General', status: 'completed', year: 2024, x: 250, y: 310, state: 'National', seats: 543, winner: 'NDA (BJP+)', winnerSeats: 293, color: '#FF6B00' },
  { id: 2, name: 'Maharashtra Vidhan Sabha', type: 'State Assembly', status: 'completed', year: 2024, x: 155, y: 375, state: 'Maharashtra', seats: 288, winner: 'Mahayuti (BJP+)', winnerSeats: 230, color: '#FF6B00' },
  { id: 3, name: 'Jharkhand Vidhan Sabha', type: 'State Assembly', status: 'completed', year: 2024, x: 325, y: 290, state: 'Jharkhand', seats: 81, winner: 'INDIA Alliance (JMM+)', winnerSeats: 56, color: '#1A75CF' },
  { id: 4, name: 'Delhi Vidhan Sabha', type: 'State Assembly', status: 'completed', year: 2025, x: 188, y: 195, state: 'Delhi', seats: 70, winner: 'BJP', winnerSeats: 48, color: '#FF6B00' },
  { id: 5, name: 'Bihar Vidhan Sabha', type: 'State Assembly', status: 'upcoming', year: 2025, x: 315, y: 230, state: 'Bihar', seats: 243, winner: 'TBD', winnerSeats: null, color: '#D4A017' },
  { id: 6, name: 'West Bengal Local Body', type: 'Local Body', status: 'upcoming', year: 2025, x: 398, y: 268, state: 'West Bengal', seats: null, winner: 'TBD', winnerSeats: null, color: '#D4A017' },
  { id: 7, name: 'Karnataka Municipal Elections', type: 'Municipal', status: 'upcoming', year: 2025, x: 175, y: 450, state: 'Karnataka', seats: null, winner: 'TBD', winnerSeats: null, color: '#D4A017' },
  { id: 8, name: 'UP Panchayat Elections', type: 'Panchayat', status: 'upcoming', year: 2025, x: 238, y: 235, state: 'Uttar Pradesh', seats: null, winner: 'TBD', winnerSeats: null, color: '#D4A017' },
];
