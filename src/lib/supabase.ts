/** Re-export do cliente Supabase (projeto próprio `enoflow`, configurado no .env). */
export { supabase } from "@/integrations/supabase/client";

export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
