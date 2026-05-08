import 'dotenv/config';
import { config } from 'dotenv';
import { resolve } from 'path';

const rootPath = resolve(process.cwd(), '../.env');
config({ path: rootPath });

// ====================== SUPABASE CLIENTS ======================
import { createClient } from '@supabase/supabase-js';
import type { Database } from '../../../src/types/supabase';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables in .env file');
}

// Admin client (used by backend - full access)
export const supabaseAdmin = createClient<Database>(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

// Public client (if needed)
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export { Database };