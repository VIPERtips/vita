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
    summary: 'A clear single column when you already have jobs to show. Easy for a recruiter to scan.',
    variant: 0,
  },
  {
    id: 'modern',
    name: 'The Modern',
    category: 'Modern',
    summary: 'Contact details, skills, and education sit in a sidebar. A strong fit for technical roles.',
    variant: 1,
  },
  {
    id: 'graduate',
    name: 'The Graduate',
    category: 'Graduate',
    summary: 'Education and projects come first. A good fit for a first job, internship, or attachment.',
    variant: 2,
  },
  {
    id: 'compact',
    name: 'The Compact',
    category: 'Compact',
    summary: 'More of your story on one page. Useful when an employer asks for a short CV.',
    variant: 3,
  },
  {
    id: 'editorial',
    name: 'The Editorial',
    category: 'Editorial',
    summary: 'Your name and a short introduction lead the page. Useful when you want the writing to stand out.',
    variant: 4,
  },
];
