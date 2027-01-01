'use client'

import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const bosForm = { isim: '', email: '', konu: 'Genel soru', mesaj: '', website: '' }
const konular = ['Genel soru', 'Öneri', 'Teknik sorun', 'Mentor başvurusu', 'Gizlilik ve verilerim', 'Şikâyet']
const alan = 'w-full border border-gray-300 rounded-xl px-4 py-3 text-base text-black outline-none focus:border-black bg-white'

export default function Iletisim() {
  const [form, setForm] = useState(bosForm)
  const [durum, setDurum] = useState('hazir')
  const [hata, setHata] = useState('')

  function degistir(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function gonder(e) {
    e.preventDefault()
    setDurum('gonderiliyor')
    setHata('')
    try {
      const res = await fetch('/api/iletisim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error)
      setForm(bosForm)
      setDurum('gonderildi')
    } catch (err) {
      setHata(err.message || 'Mesajın gönderilemedi. Biraz sonra tekrar dene.')
      setDurum('hazir')
    }
  }

  return (
    <main className="min-h-screen" style={{backgroundColor: '#fffaf8'}}>
      <Navbar />

      <section className="max-w-2xl mx-auto px-6 pt-12 md:pt-20 pb-16">
        <h1 className="text-3xl md:text-4xl font-semibold text-black mb-2">İletişim</h1>
        <p className="text-gray-500 mb-10">
          Sorunu, önerini ya da yaşadığın sorunu yaz. Önce <a href="/sss" className="underline text-black">sık sorulan sorulara</a> da bakabilirsin.
        </p>

        {durum === 'gonderildi' ? (
          <div role="status" className="bg-white border border-gray-200 rounded-2xl p-8">
            <h2 className="text-xl font-semibold text-black mb-2">Mesajın bize ulaştı</h2>
            <p className="text-gray-500 mb-6">Yazdığın e-posta adresinden sana döneceğiz.</p>
            <button type="button" onClick={() => setDurum('hazir')} className="text-base font-medium text-black underline">
              Yeni mesaj yaz
            </button>
          </div>
        ) : (
          <form onSubmit={gonder} className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col gap-5">
            <div>
              <label htmlFor="isim" className="block text-sm font-medium text-black mb-1.5">Adın</label>
              <input id="isim" name="isim" required maxLength={80} autoComplete="name" value={form.isim} onChange={degistir} className={alan} />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-black mb-1.5">E-posta adresin</label>
              <input id="email" name="email" type="email" required maxLength={120} autoComplete="email" value={form.email} onChange={degistir} className={alan} />
            </div>
            <div>
              <label htmlFor="konu" className="block text-sm font-medium text-black mb-1.5">Konu</label>
              <select id="konu" name="konu" value={form.konu} onChange={degistir} className={alan}>
                {konular.map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="mesaj" className="block text-sm font-medium text-black mb-1.5">Mesajın</label>
              <textarea id="mesaj" name="mesaj" required minLength={10} maxLength={3000} rows={6} value={form.mesaj} onChange={degistir} className={alan} />
            </div>
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Bu alanı boş bırak</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={degistir} />
            </div>

            {hata && <p role="alert" className="text-sm text-red-700">{hata}</p>}

            <button type="submit" disabled={durum === 'gonderiliyor'} className="px-6 py-3.5 rounded-xl text-base font-medium text-white disabled:opacity-60" style={{backgroundColor: '#1b2845'}}>
              {durum === 'gonderiliyor' ? 'Gönderiliyor...' : 'Gönder'}
            </button>
            <p className="text-sm text-gray-500">
              Bilgilerini yalnızca sana yanıt vermek için kullanırız. <a href="/gizlilik" className="underline">Gizlilik politikası</a>
            </p>
          </form>
        )}
      </section>

      <Footer />
    </main>
  )
}
