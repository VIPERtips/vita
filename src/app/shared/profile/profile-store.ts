import { Injectable, inject } from '@angular/core';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { ClerkService } from 'ngx-clerk';
import { environment } from '../../../environments/environment';
import { type CareerProfile } from './career-profile';

interface ProfileRow {
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  situation: string;
  target_role: string;
  location: string;
  summary: string;
  avatar_url: string;
  onboarded: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProfileStore {
  private readonly clerk = inject(ClerkService, { optional: true });
  private supabase: SupabaseClient | null = null;

  readonly storage: 'supabase' | 'device' =
    environment.supabaseUrl && environment.supabaseAnonKey ? 'supabase' : 'device';

  async load(userId: string): Promise<CareerProfile | null> {
    const db = this.client();
    if (!db) {
      return this.readLocal(userId);
    }

    const { data, error } = await db
      .from('profiles')
      .select(
        'user_id, first_name, last_name, email, situation, target_role, location, summary, avatar_url, onboarded',
      )
      .eq('user_id', userId)
      .abortSignal(AbortSignal.timeout(15000))
      .maybeSingle();

    if (error) {
      throw new Error('Your profile could not be loaded. Check the Supabase connection and try again.');
    }
    if (!data) {
      return null;
    }
    return fromRow(data as ProfileRow);
  }

  async save(profile: CareerProfile): Promise<void> {
    const db = this.client();
    if (!db) {
      this.writeLocal(profile);
      return;
    }

    const { error } = await db.from('profiles').upsert(toRow(profile), { onConflict: 'user_id' });
    if (error) {
      throw new Error('Your profile could not be saved. Check the Supabase connection and try again.');
    }
  }

  private client(): SupabaseClient | null {
    if (!environment.supabaseUrl || !environment.supabaseAnonKey) {
      return null;
    }
    if (!this.supabase) {
      this.supabase = createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
        accessToken: async () => (await this.clerk?.getToken()) ?? null,
        auth: {
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
        },
      });
    }
    return this.supabase;
  }

  private readLocal(userId: string): CareerProfile | null {
    if (typeof localStorage === 'undefined') {
      return null;
    }
    const raw = localStorage.getItem(storageKey(userId));
    if (!raw) {
      return null;
    }
    try {
      const parsed = JSON.parse(raw) as CareerProfile;
      if (!parsed || parsed.userId !== userId) {
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  }

  private writeLocal(profile: CareerProfile): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    localStorage.setItem(storageKey(profile.userId), JSON.stringify(profile));
  }
}

function storageKey(userId: string): string {
  return `vita-career-profile:${userId}`;
}

function fromRow(row: ProfileRow): CareerProfile {
  return {
    userId: row.user_id,
    firstName: row.first_name ?? '',
    lastName: row.last_name ?? '',
    email: row.email ?? '',
    situation: row.situation ?? '',
    targetRole: row.target_role ?? '',
    location: row.location ?? '',
    summary: row.summary ?? '',
    avatarUrl: row.avatar_url ?? '',
    onboarded: Boolean(row.onboarded),
  };
}

function toRow(profile: CareerProfile): ProfileRow & { updated_at: string } {
  return {
    user_id: profile.userId,
    first_name: profile.firstName,
    last_name: profile.lastName,
    email: profile.email,
    situation: profile.situation,
    target_role: profile.targetRole,
    location: profile.location,
    summary: profile.summary,
    avatar_url: profile.avatarUrl,
    onboarded: profile.onboarded,
    updated_at: new Date().toISOString(),
  };
}
