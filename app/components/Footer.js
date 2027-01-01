const linkler = [
  { href: '/hakkimizda', ad: 'Hakkımızda' },
  { href: '/gizlilik', ad: 'Gizlilik' },
  { href: '/sss', ad: 'SSS' },
  { href: '/iletisim', ad: 'İletişim' },
  { href: '/mentor-ol', ad: 'Mentor ol' },
]

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 px-6 py-8 mt-4">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-semibold text-black">MentorMeet</span>
        <p className="text-sm text-gray-500">© {new Date().getFullYear()} MentorMeet. Tüm hakları saklıdır.</p>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {linkler.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-gray-500 hover:text-black">{l.ad}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}
