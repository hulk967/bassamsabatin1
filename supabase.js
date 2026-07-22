import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

export const SUPABASE_URL = 'https://nqppadqzfkkzzhbcizzl.supabase.com';
export const SUPABASE_ANON_KEY = 'sb_publishable_CvfTWT8TkZU3O-UOhHj1bw_gqDSjTki';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
