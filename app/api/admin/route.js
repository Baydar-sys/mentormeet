import { ADMIN_EMAIL, girisYapan, supabaseYonetici } from '../../../lib/sunucu'

export async function POST(request) {
  const supabase = supabaseYonetici()

  // Rol bilgisi (user_metadata) kullanıcı tarafından değiştirilebildiği için
  // yetki yalnızca doğrulanmış e-posta adresine bakılarak verilir.
  const kullanici = await girisYapan(request, supabase)
  if (!kullanici) return Response.json({ error: 'Giriş yapmalısın.' }, { status: 401 })
  if (kullanici.email !== ADMIN_EMAIL || !kullanici.email_confirmed_at) {
    return Response.json({ error: 'Bu işlem için yetkin yok.' }, { status: 403 })
  }

  const { basvuruId } = await request.json().catch(() => ({}))
  if (!basvuruId) return Response.json({ error: 'Başvuru bulunamadı.' }, { status: 400 })

  const { data: basvuru } = await supabase
    .from('mentor_basvurulari')
    .select('email, isim, soyisim, unvan, firma, sektor, deneyim')
    .eq('id', basvuruId)
    .maybeSingle()
  if (!basvuru) return Response.json({ error: 'Başvuru bulunamadı.' }, { status: 404 })

  const { email, isim, soyisim, unvan, firma, sektor, deneyim } = basvuru

  const { data: userData, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(email, {
    data: { rol: 'mentor', isim, soyisim },
    redirectTo: 'https://mentormeet-phi.vercel.app/sifre-yenile'
  })
  if (inviteError) return Response.json({ error: inviteError.message }, { status: 500 })

  const { error: kayitHatasi } = await supabase.from('mentorlar').upsert({
    kullanici_id: userData.user.id,
    isim,
    soyisim,
    unvan,
    firma,
    sektor,
    deneyim,
  }, { onConflict: 'kullanici_id' })
  if (kayitHatasi) return Response.json({ error: kayitHatasi.message }, { status: 500 })

  return Response.json({ success: true })
}
