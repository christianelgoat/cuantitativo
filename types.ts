
export interface InfographicItem {
  title: string;
  observedInteractions: string[];
  errors: string[];
  positives: string[];
  suggestions: string[];
}

export type InfographicData = InfographicItem[];
