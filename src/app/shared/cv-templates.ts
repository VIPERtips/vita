import type { CvPaperVariant } from './ui/cv-paper';

export interface CvTemplate {
  id: string;
  name: string;
  category: string;
  summary: string;
  variant: CvPaperVariant;
}

export const cvTemplates: readonly CvTemplate[] = [
  {
    id: 'professional',
    name: 'The Professional',
    category: 'Professional',
    summary: 'A calm single column when you already have roles to show.',
    variant: 0,
  },
  {
    id: 'modern',
    name: 'The Modern',
    category: 'Modern',
    summary: 'A navy sidebar for contact, skills, and education.',
    variant: 1,
  },
  {
    id: 'graduate',
    name: 'The Graduate',
    category: 'Graduate',
    summary: 'Education and projects first, for early careers.',
    variant: 2,
  },
  {
    id: 'compact',
    name: 'The Compact',
    category: 'Compact',
    summary: 'A tighter sheet when you want more on one page.',
    variant: 3,
  },
  {
    id: 'editorial',
    name: 'The Editorial',
    category: 'Editorial',
    summary: 'A quieter page led by your name and a short profile.',
    variant: 4,
  },
];
