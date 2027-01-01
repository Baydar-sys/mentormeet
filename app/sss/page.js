import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: "Sık Sorulan Sorular | MentorMeet",
  description: "MentorMeet hakkında merak ettiğin her şey.",
}

export default function SSS() {
  const sorular = [
    {
      soru: "Platform nasıl çalışır?",
      cevap: "MentorMeet, üniversite sınavına hazırlanan öğrencileri deneyimli meslek sahipleriyle buluşturan bir platformdur. Öğrenci bir mentor seçer, görüşme talebi gönderir. Mentor talebi onaylarsa mesajlaşma başlar ve birebir görüşme gerçekleşir."
    },
    {
      soru: "Mentor nasıl olunur?",
      cevap: "Mentor olmak için 'Mentor ol' sayfasından başvuru formunu doldurman yeterli. Ekibimiz başvurunu inceledikten sonra sana e-posta ile dönüş yapar. Onaylanan mentorlar platforma dahil edilir ve öğrencilerden görüşme talepleri almaya başlar."
    },
    {
      soru: "Görüşme ne kadar sürer?",
      cevap: "Görüşme süresini mentor ve öğrenci birlikte belirler. Genellikle 30-60 dakika arasında gerçekleşir. Mentor profilinde müsait günler ve saat aralığı belirtilmiştir."
    },
    {
      soru: "Verilerim güvende mi?",
      cevap: "Evet. Tüm veriler Supabase altyapısı üzerinde güvenli biçimde saklanır. Şifreler şifrelenmiş olarak tutulur ve hiçbir zaman üçüncü taraflarla paylaşılmaz. Daha fazla bilgi için Gizlilik Politikamızı inceleyebilirsin."
    },
  ]

  return (
    <main className="min-h-screen" style={{backgroundColor: '#fffaf8'}}>
      <Navbar />

      <section className="max-w-3xl mx-auto px-6 pt-12 md:pt-20 pb-16">
        <h1 className="text-3xl md:text-4xl font-semibold text-black mb-2">Sık sorulan sorular</h1>
        <p className="text-gray-500 text-sm mb-12">Aklındaki soruların cevabını burada bulamazsan bize ulaşabilirsin.</p>

        <div className="flex flex-col gap-4">
          {sorular.map((s, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl p-6">
              <h2 className="text-base font-semibold text-black mb-3">{s.soru}</h2>
              <p className="text-sm text-gray-500 leading-relaxed">{s.cevap}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#1b2845] rounded-2xl p-6 md:p-8 text-center">
          <h2 className="text-lg font-semibold text-white mb-2">Başka soruların mı var?</h2>
          <p className="text-gray-400 text-sm mb-4">Bize ulaş, en kısa sürede yanıt verelim.</p>
          <a href="/iletisim" className="inline-block px-6 py-2.5 rounded-lg text-sm font-medium bg-white text-black hover:bg-gray-100">
            İletişime geç
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}