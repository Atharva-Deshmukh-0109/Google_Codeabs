export interface Candidate {
  id: string;
  name: string;
  party: string;
  constituency: string;
  state: string;
  image: string;
  education?: string;
  assets?: string;
  criminalCases?: number;
  role?: string;
  bio?: string;
}

export type ElectionStatus = 'UPCOMING' | 'ONGOING' | 'COUNTING' | 'DECLARED';

export interface ElectionTimeline {
  id: string;
  title: string;
  date: string;
  status: ElectionStatus;
  description: string;
}

export interface ConstituencyStats {
  id: string;
  name: string;
  totalVoters: number;
  turnoutPercentage: number;
  leadingCandidate: string;
  margin: number;
  status: ElectionStatus;
}
