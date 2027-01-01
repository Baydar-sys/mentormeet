import { Resend } from 'resend'

// Mesajların gideceği adres. Vercel'de ILETISIM_EMAIL tanımlanırsa o kullanılır.
const ALICI = process.env.ILETISIM_EMAIL || 'mehmetbaydar183@gmail.com'

function metin(deger, enFazla) {
  return typeof deger === 'string' ? deger.trim().slice(0, enFazla) : ''
}

export async function POST(request) {
  const veri = await request.json().catch(() => null)
  if (!veri || typeof veri !== 'object') {
    return Response.json({ error: 'Geçersiz istek.' }, { status: 400 })
  }

  // Gizli alanı yalnızca botlar doldurur.
  if (veri.website) return Response.json({ success: true })

  const isim = metin(veri.isim, 80).replace(/[\r\n]+/g, ' ')
  const email = metin(veri.email, 120)
  const konu = metin(veri.konu, 60).replace(/[\r\n]+/g, ' ') || 'Genel soru'
  const mesaj = metin(veri.mesaj, 3000)

  if (!isim || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || mesaj.length < 10) {
    return Response.json({ error: 'Adını, geçerli bir e-posta adresini ve en az 10 karakterlik bir mesaj yaz.' }, { status: 400 })
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: 'MentorMeet <onboarding@resend.dev>',
      to: ALICI,
      replyTo: email,
      subject: `İletişim formu: ${konu}`,
      text: `Gönderen: ${isim}\nE-posta: ${email}\nKonu: ${konu}\n\n${mesaj}`,
    })
    if (error) throw error
  } catch (err) {
    console.error('İletişim formu gönderilemedi:', err)
    return Response.json({ error: 'Mesajın gönderilemedi. Biraz sonra tekrar dene.' }, { status: 500 })
  }

  return Response.json({ success: true })
}
