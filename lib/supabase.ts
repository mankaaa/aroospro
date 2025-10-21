import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Event {
  id: string;
  event_name: string;
  event_type: string;
  venue: string;
  date: string;
  time: string;
  custom_message?: string;
  theme: string;
  created_at: string;
}

export interface QRCode {
  id: string;
  event_id: string;
  unique_id: string;
  check_in_url: string;
  is_used: boolean;
  guest_number: number;
  scanned_at?: string;
  created_at: string;
}
