'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const LACIVERT = '#1b2845'
const MERCAN = '#ff7a59'
const METIN = '#1a2744'

const adimlar = [
  { baslik: 'Mesleği seç', aciklama: 'İlgilendiğin meslek alanını ve mentoru bul' },
  { baslik: 'Görüşme talep et', aciklama: 'Kısa bir mesaj yaz, mentor seni onaylasın' },
  { baslik: 'Konuş ve öğren', aciklama: 'Gerçek deneyimleri dinle, doğru kararı ver' },
]

const meslekler = [
  { isim: 'Yazılım mühendisi', alan: 'Teknoloji' },
  { isim: 'Doktor', alan: 'Sağlık' },
  { isim: 'Mimar', alan: 'Tasarım' },
  { isim: 'Avukat', alan: 'Hukuk' },
  { isim: 'Öğretmen', alan: 'Eğitim' },
  { isim: 'Psikolog', alan: 'Sağlık' },
]

const altLinkler = [
  { href: '/hakkimizda', ad: 'Hakkımızda' },
  { href: '/gizlilik', ad: 'Gizlilik' },
  { href: '/sss', ad: 'SSS' },
  { href: '/iletisim', ad: 'İletişim' },
  { href: '/mentor-ol', ad: 'Mentor ol' },
]

export default function Home() {
  const [istatistik, setIstatistik] = useState({ mentor: null, gorusme: null })

  useEffect(() => {
    async function getir() {
      const { count: mentorSayisi } = await supabase
        .from('mentorlar')
        .select('*', { count: 'exact', head: true })

      const { count: gorusmeSayisi } = await supabase
        .from('talepler')
        .select('*', { count: 'exact', head: true })
        .eq('durum', 'onaylandi')

      setIstatistik({ mentor: mentorSayisi || 0, gorusme: gorusmeSayisi || 0 })
    }
    getir()
  }, [])

  // Sayı yüklenene kadar "–" görünür, 0 olan istatistik hiç gösterilmez.
  const sayilar = [
    { sayi: istatistik.mentor, ad: 'aktif mentor' },
    { sayi: 8, ad: 'meslek alanı' },
    { sayi: istatistik.gorusme || 0, ad: 'görüşme yapıldı' },
  ].filter((s) => s.sayi !== 0)

  return (
    <main className="min-h-screen bg-white" style={{ color: METIN }}>

      <div className="text-white" style={{ backgroundColor: LACIVERT }}>
        <nav className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center gap-4">
          <span className="font-bold text-xl">MentorMeet</span>
          <div className="flex gap-4 md:gap-5 items-center">
            <a href="/giris" className="text-base py-2 hover:underline">Giriş yap</a>
            <a href="/kayit" className="text-base font-semibold px-5 py-2.5 rounded-xl hover:brightness-110" style={{ backgroundColor: MERCAN, color: METIN }}>Kayıt ol</a>
          </div>
        </nav>

        <section className="max-w-6xl mx-auto px-6 pt-10 md:pt-14 pb-16 md:pb-22 flex flex-col md:flex-row items-center gap-12 md:gap-14">
          <div className="flex-1 min-w-0">
            <p className="text-[#c9d3e6] mb-5">Türkiye’nin ilk kariyer mentörlük platformu</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight mb-6">Geleceğin Senin Ellerinde</h1>
            <p className="text-lg md:text-xl text-[#c9d3e6] max-w-md mb-8">Meslek sahipleri gerçek deneyimlerini seninle paylaşmak için burada.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="/kayit" className="text-center text-base font-semibold px-7 py-4 rounded-xl hover:brightness-110" style={{ backgroundColor: MERCAN, color: METIN }}>Hemen başla</a>
              <a href="/meslekler" className="text-center text-base font-semibold px-7 py-3.5 rounded-xl border-2 border-[#c9d3e6] hover:bg-white/10">Mentorları keşfet</a>
            </div>
          </div>

          <svg viewBox="28 28 438 298" role="img" aria-label="Yan yana duran bir mentor ve bir öğrenci" className="w-full max-w-[300px] md:max-w-[420px] md:flex-1 h-auto">
            <circle cx="150" cy="150" r="118" fill="none" stroke="#c9d3e6" strokeWidth="6" />
            <circle cx="150" cy="118" r="42" fill="#ffffff" />
            <path d="M78 222c6-44 38-64 72-64s66 20 72 64a118 118 0 0 1-144 0z" fill="#ffffff" />
            <circle cx="344" cy="204" r="118" fill={LACIVERT} stroke={MERCAN} strokeWidth="6" />
            <circle cx="344" cy="172" r="42" fill={MERCAN} />
            <path d="M272 276c6-44 38-64 72-64s66 20 72 64a118 118 0 0 1-144 0z" fill={MERCAN} />
          </svg>
        </section>
      </div>

      <div className="bg-[#fff0eb]">
        <div className="max-w-6xl mx-auto px-6 py-7 flex flex-wrap gap-x-16 gap-y-4">
          {sayilar.map((s) => (
            <p key={s.ad} className="flex items-baseline gap-3">
              <span className="text-4xl font-bold leading-none">{s.sayi ?? '–'}</span>
              <span className="text-[#55617a]">{s.ad}</span>
            </p>
          ))}
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-6 pt-14 md:pt-18 pb-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Nasıl çalışır?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {adimlar.map((adim, i) => (
            <div key={adim.baslik}>
              <span
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4"
                style={i === 2 ? { backgroundColor: MERCAN, color: METIN } : { backgroundColor: LACIVERT, color: '#ffffff' }}
              >
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold mb-1.5">{adim.baslik}</h3>
              <p className="text-[#55617a] leading-relaxed">{adim.aciklama}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pt-10 pb-16 md:pb-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-7">Popüler meslekler</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {meslekler.map((meslek) => (
            <a key={meslek.isim} href={'/meslekler?meslek=' + encodeURIComponent(meslek.alan)} className="bg-[#fff0eb] hover:bg-[#ffe3da] rounded-2xl p-6 block">
              <span className="text-sm text-[#55617a]">{meslek.alan}</span>
              <h3 className="text-xl font-semibold mt-0.5 mb-3">{meslek.isim}</h3>
              <span className="font-medium">Profilleri gör →</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="text-white" style={{ backgroundColor: LACIVERT }}>
        <div className="max-w-6xl mx-auto px-6 py-9 flex flex-col md:flex-row justify-between items-center gap-5">
          <span className="text-lg font-bold">MentorMeet</span>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {altLinkler.map((l) => <a key={l.href} href={l.href} className="hover:underline">{l.ad}</a>)}
          </div>
          <p className="text-sm text-[#c9d3e6]">© {new Date().getFullYear()} MentorMeet</p>
        </div>
      </footer>

    </main>
  )
}
