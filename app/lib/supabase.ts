import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// إنشاء نسخة الاتصال بـ Supabase وتصديرها للمشروع بالكامل
export const supabase = createClient(supabaseUrl, supabaseAnonKey);