import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata = {
  metadataBase: new URL("https://sc-gama-portfolio.vercel.app"),
  title: "Sibongikhosi Gama | ICT Graduate | Systems Analysis & Technology",
  description: "Portfolio of Sibongikhosi Gama, an ICT graduate interested in systems analysis, application development and technology problem-solving.",
  alternates: { canonical: "/" },
  openGraph: { title: "Sibongikhosi Gama", type: "website", url: "/" },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Sibongikhosi Gama",
            url: "https://sc-gama-portfolio.vercel.app",
            sameAs: [
              "https://github.com/Gama646",
              "https://www.linkedin.com/in/gama646"
            ]
          })
        }} />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
