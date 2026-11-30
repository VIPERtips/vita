import { Injectable } from '@angular/core';
import { displayName, situationLabel, type CareerProfile } from '../profile/career-profile';
import type { CvPaperVariant } from '../ui/cv-paper';
import { cvTemplates } from '../cv-templates';

export type DraftKind = 'cv' | 'tailor' | 'cover-letter';

export interface DraftEntry {
  title: string;
  organisation: string;
  dates: string;
  detail: string;
}

export interface DraftProject {
  title: string;
  detail: string;
}

export interface CvDocument {
  name: string;
  role: string;
  contact: string;
  summary: string;
  experience: DraftEntry[];
  education: DraftEntry[];
  projects: DraftProject[];
  skills: string[];
}

export interface GeneratedDraft {
  templateId: string;
  variant: CvPaperVariant;
  document: CvDocument;
  letter: string[];
  note: string;
}

export interface GenerateRequest {
  kind: DraftKind;
  templateId: string;
  name: string;
  role: string;
  focus: string;
  contact: string;
  profile: string;
  job: string;
}

export function profileFacts(profile: CareerProfile): string {
  return [
    displayName(profile) ? `Name: ${displayName(profile)}` : '',
    profile.email.trim() ? `Email: ${profile.email.trim()}` : '',
    profile.location.trim() ? `Location: ${profile.location.trim()}` : '',
    profile.targetRole.trim() ? `Target role: ${profile.targetRole.trim()}` : '',
    profile.situation.trim() ? `Situation: ${situationLabel(profile.situation) || profile.situation.trim()}` : '',
    profile.summary.trim(),
  ]
    .filter(Boolean)
    .join('\n');
}

@Injectable({ providedIn: 'root' })
export class DraftApi {
  async generate(request: GenerateRequest): Promise<GeneratedDraft> {
    let response: Response;
    try {
      response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(request),
      });
    } catch {
      throw new Error('The draft server is not running. Start it with npm run dev, then try again.');
    }

    const payload = (await response.json().catch(() => null)) as { error?: string } | GeneratedDraft | null;
    if (!response.ok) {
      throw new Error(payload && 'error' in payload && payload.error ? payload.error : 'The draft could not be written.');
    }
    if (!payload || !('document' in payload)) {
      throw new Error('The draft came back in an unexpected shape.');
    }
    const template = cvTemplates.find((item) => item.id === payload.templateId);
    return { ...payload, variant: template?.variant ?? payload.variant };
  }
}
