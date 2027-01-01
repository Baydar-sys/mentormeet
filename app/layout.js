import { Onest } from "next/font/google";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "latin-ext"],
});

export const metadata = {
  title: "MentorMeet — Choose Your Future",
  description: "Üniversite seçmeden önce o meslekten biriyle konuş. Yazılım, sağlık, hukuk ve daha fazlası — deneyimli mentorlarla tanış.",
  keywords: "mentor, üniversite, kariyer, meslek, rehberlik, öğrenci",
  openGraph: {
    title: "MentorMeet — Choose Your Future",
    description: "Üniversite seçmeden önce o meslekten biriyle konuş.",
    url: "https://mentormeet-phi.vercel.app",
    siteName: "MentorMeet",
    locale: "tr_TR",
    type: "website",
  },
  manifest: "/manifest.json",
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="tr"
      className={`${onest.variable} h-full antialiased`}
    >
      <head>
        <link rel="apple-touch-icon" href="/icon-512.png" />
        <meta name="theme-color" content="#1a2744" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MentorMeet" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EMFM30BF7E"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EMFM30BF7E');
          `
        }} />
      </head>
      <body className="min-h-full flex flex-col" style={{backgroundColor: '#fffaf8'}}>{children}</body>
    </html>
  )
}