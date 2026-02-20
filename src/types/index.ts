export interface Player {
  id: string;
  name: string;
  position: 'PG' | 'SG' | 'SF' | 'PF' | 'C';
  teams: string[];
  yearsActive: string;
  era: '1960s' | '1970s' | '1980s' | '1990s' | '2000s';
  stats: {
    points: number;
    rebounds: number;
    assists: number;
    championships: number;
    mvps: number;
    allStars: number;
  };
  achievements: string[];
  bio: string;
  nickname: string;
  color: string;
}