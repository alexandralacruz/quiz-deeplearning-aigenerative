// ⚠️ Reemplaza estos valores con los de tu proyecto Supabase
const SUPABASE_URL = "https://nezaksouqacefabwjwfm.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_s1bfwEK3K7zgmJkwH1Nt_Q_kZyVkBVb";

// El script CDN de Supabase (cargado en index.html) expone window.supabase
function getSupabaseClient() {
  const lib = (window as any).supabase;
  if (!lib || !lib.createClient) {
    throw new Error(
      "Supabase CDN no se ha cargado. Verifica tu conexión a internet y que jsdelivr.net no esté bloqueado."
    );
  }
  return lib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

export const supabase = getSupabaseClient();
