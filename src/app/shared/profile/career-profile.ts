export interface CareerProfile {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  situation: string;
  targetRole: string;
  location: string;
  summary: string;
  avatarUrl: string;
  onboarded: boolean;
}

export interface SituationOption {
  id: string;
  label: string;
  hint: string;
}

export const situations: readonly SituationOption[] = [
  {
    id: 'student',
    label: 'Student or attachment',
    hint: 'School, projects, and learning come first. A job is not required.',
  },
  {
    id: 'graduate',
    label: 'Recent graduate',
    hint: 'Your qualification comes first, plus any work you can describe honestly.',
  },
  {
    id: 'professional',
    label: 'Working professional',
    hint: 'The jobs you have actually held come first.',
  },
  {
    id: 'change',
    label: 'Changing careers',
    hint: 'Skills that carry over come first. Do not invent a history you do not have.',
  },
];

export function situationLabel(id: string): string {
  return situations.find((option) => option.id === id)?.label ?? '';
}

export function profileProgress(profile: Pick<
  CareerProfile,
  'firstName' | 'lastName' | 'situation' | 'targetRole' | 'location' | 'summary'
>): number {
  let score = 0;
  if (profile.firstName.trim()) {
    score += 15;
  }
  if (profile.lastName.trim()) {
    score += 15;
  }
  if (profile.situation.trim()) {
    score += 20;
  }
  if (profile.targetRole.trim()) {
    score += 20;
  }
  if (profile.location.trim()) {
    score += 15;
  }
  if (profile.summary.trim()) {
    score += 15;
  }
  return score;
}

export function profileNudge(progress: number): string {
  if (progress >= 100) {
    return 'Your starting profile is filled in. Change any line if it is wrong.';
  }
  if (progress >= 60) {
    return `You are ${progress}% there. Add a location or a short summary, or leave them for later.`;
  }
  if (progress >= 30) {
    return `You are ${progress}% there. Add the role you want and this profile starts to be useful.`;
  }
  return 'Add your name. A first and last name is about 30% of this profile.';
}

export function displayName(profile: Pick<CareerProfile, 'firstName' | 'lastName'>): string {
  return [profile.firstName.trim(), profile.lastName.trim()].filter(Boolean).join(' ');
}
