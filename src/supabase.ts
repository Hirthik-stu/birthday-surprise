import { createClient, type User } from '@supabase/supabase-js';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      birthday_site_content: {
        Row: {
          id: string;
          content: Json;
        };
        Insert: {
          id?: string;
          content: Json;
        };
        Update: {
          id?: string;
          content?: Json;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY.');
}

export const ADMIN_UID = '9b396263-cc11-428a-86d6-112443fe3b7e';
export const IMAGE_BUCKET = 'birthday-images';

export const supabase = createClient<Database>(supabaseUrl, supabasePublishableKey);

export function isAdminUser(user: User | null | undefined): user is User {
  return user?.id === ADMIN_UID;
}

export async function requireAdminUser(): Promise<User> {
  const { data, error } = await supabase.auth.getUser();
  if (error) throw error;
  if (!isAdminUser(data.user)) {
    throw new Error('Sign in with the authorized admin account to make changes.');
  }
  return data.user;
}
