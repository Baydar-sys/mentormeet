import { Resend } from 'resend'
import { girisYapan, supabaseYonetici } from '../../../lib/sunucu'

const SITE = 'https://mentormeet-phi.vercel.app'

function guvenli(metin) {
  return String(metin || '').replace(/[&<>"']/g, (k) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[k]
  ))
}

// Mentor bir talebi onaylayınca veya reddedince öğrenciye haber verir.
// Alıcı ve metin istekten değil veritabanından gelir.
export async function POST(request) {
  const supabase = supabaseYonetici()

  const kullanici = await girisYapan(request, supabase)
  if (!kullanici) return Response.json({ error: 'Giriş yapmalısın.' }, { status: 401 })

  const { talepId } = await request.json().catch(() => ({}))
  if (!talepId) return Response.json({ error: 'Talep bulunamadı.' }, { status: 400 })

  const { data: talep } = await supabase
    .from('talepler')
    .select('mentor_id, ogrenci_id, durum')
    .eq('id', talepId)
    .maybeSingle()
  if (!talep || talep.mentor_id !== kullanici.id) {
    return Response.json({ error: 'Bu talep için yetkin yok.' }, { status: 403 })
  }
  if (talep.durum !== 'onaylandi' && talep.durum !== 'reddedildi') {
    return Response.json({ error: 'Talep henüz yanıtlanmamış.' }, { status: 400 })
  }

  const { data: ogrenci } = await supabase.auth.admin.getUserById(talep.ogrenci_id)
  const alici = ogrenci?.user?.email
  if (!alici) return Response.json({ error: 'Öğrencinin e-posta adresi bulunamadı.' }, { status: 404 })

  const { data: mentor } = await supabase
    .from('mentorlar')
    .select('isim, soyisim')
    .eq('kullanici_id', kullanici.id)
    .maybeSingle()
  const mentorIsim = guvenli(mentor ? `${mentor.isim} ${mentor.soyisim}` : 'Mentor')

  const onay = talep.durum === 'onaylandi'
  const baslik = onay ? 'Talebiniz onaylandı!' : 'Talep güncellemesi'
  const metin = onay
    ? `<strong>${mentorIsim}</strong> görüşme talebinizi onayladı.`
    : `Üzgünüz, <strong>${mentorIsim}</strong> şu an için görüşme talebinizi karşılayamıyor.`
  const link = onay ? `${SITE}/mesajlar` : `${SITE}/meslekler`
  const dugme = onay ? 'Mesajlara git' : 'Diğer mentorlara bak'

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { error } = await resend.emails.send({
    from: 'MentorMeet <onboarding@resend.dev>',
    to: alici,
    subject: onay ? 'Görüşme talebiniz onaylandı! 🎉' : 'Görüşme talebiniz hakkında bilgi',
    html: `<div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 32px;">
      <h1 style="font-size: 24px; font-weight: 600; color: #1a2744; margin-bottom: 8px;">${baslik}</h1>
      <p style="color: #55617a; font-size: 16px; line-height: 1.6; margin-bottom: 24px;">${metin}</p>
      <a href="${link}" style="background: #1b2845; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-size: 16px;">${dugme}</a>
    </div>`
  })
  if (error) {
    console.error('Bildirim gönderilemedi:', error)
    return Response.json({ error: 'E-posta gönderilemedi.' }, { status: 500 })
  }

  return Response.json({ success: true })
}
