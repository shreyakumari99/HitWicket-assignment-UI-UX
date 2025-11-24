export interface Ability {
  name: string;
  description: string;
  type: 'Passive' | 'Active' | 'Ultimate';
  icon: string;
  cooldown?: string;
}

export interface Stat {
  label: string;
  value: string | number;
  rank?: string; // e.g., "Top 5%"
  trend?: 'up' | 'down' | 'neutral';
}

export interface Match {
  id: string;
  opponent: string;
  date: string;
  result: 'W' | 'L' | 'D';
  score: string;
  playerPerformance: string; // e.g. "34(12) & 2/24"
  mvp?: boolean;
}

export interface PlayerProfile {
  id: string;
  name: string;
  nickname: string;
  role: string;
  team: string;
  level: number; // Age or Experience
  xp: number; // Matches played
  xpMax: number;
  overallRating: number;
  image: string;
  attributes: {
    batting: number;
    bowling: number;
    fielding: number;
    power: number;
    speed: number;
    consistency: number;
  }[];
  abilities: Ability[];
  recentMatches: Match[];
  careerStats: {
    matches: number;
    runs: number;
    wickets: number;
    average: number;
    strikeRate: number;
  };
}