export interface ScentWord {
  id: string;
  aiWord: string;
  category: 'Metaphor' | 'Verb' | 'Summary' | 'Adjective' | 'Dialogue';
  whyItSmells: string;
  humanReplacement: string;
  genreExample: string;
}

export interface ScentAuditSample {
  id: string;
  genre: 'Werewolf' | 'Mafia' | 'Romance';
  title: string;
  aiVersion: string;
  scentScore: number;
  flaggedWords: string[];
  humanVersion: string;
  editorVerdict: string;
}

export interface BonusItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  value: string;
  iconName: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  genre: string;
  earnings: string;
  avatar: string;
  quote: string;
  proofBadge: string;
  date: string;
}
