// Yalnızca sunucudaki API dosyalarında kullanılır, sayfalara import etme.
import { createClient } from '@supabase/supabase-js'

export const ADMIN_EMAIL = 'mehmetbaydar183@gmail.com'

export function supabaseYonetici() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_KEY,
    { auth: { persistSession: false, autoRefreshToken: false } }
  )
}

// İsteği gönderen kişiyi giriş anahtarından doğrular. Giriş yoksa null döner.
export async function girisYapan(request, supabase) {
  const baslik = request.headers.get('authorization') || ''
  const token = baslik.startsWith('Bearer ') ? baslik.slice(7).trim() : ''
  if (!token) return null
  const { data, error } = await supabase.auth.getUser(token)
  return error ? null : data.user
}
