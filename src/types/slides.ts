export interface Hotspot {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  label: string;
  description: string;
}

export interface CodeSnippet {
  id: string;
  title: string;
  code: string;
  language: string;
  explanation: {
    line: string;
    meaning: string;
  }[];
}

export interface SlideStep {
  stepNumber: number;
  instruction: string;
  imagePlaceholder?: string;
  imageSrc?: string;
  hotspots?: Hotspot[];
}

export interface Slide {
  id: string;
  exerciseNumber?: number;
  title: string;
  subtitle?: string;
  videoPlaceholder?: boolean;
  steps: SlideStep[];
  codeSnippets?: CodeSnippet[];
  notes?: string;
  downloadLinks?: { label: string; href: string }[];
}

export interface SlideDeck {
  id: string;
  title: string;
  description: string;
  slides: Slide[];
}

export type DeckType = 'overview' | 'hands-on';
