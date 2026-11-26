
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const siteUrl = 'https://sibongikhosi-gama.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Sibongikhosi Charles Gama | ICT & Systems Analyst',
    template: '%s | Sibongikhosi Charles Gama',
  },

  description:
    'Explore Sibongikhosi Charles Gama’s portfolio of ICT projects, systems analysis, application development, IT support and practical technology problem-solving.',

  applicationName: 'Sibongikhosi Charles Gama Portfolio',

  authors: [
    {
      name: 'Sibongikhosi Charles Gama',
      url: siteUrl,
    },
  ],

  creator: 'Sibongikhosi Charles Gama',
  publisher: 'Sibongikhosi Charles Gama',

  keywords: [
    'Sibongikhosi Gama',
    'Charles Gama',
    'Sibongikhosi Charles',
    'Sibongikhosi Charles Gama',
    'Sibongikhosi',
    'Charles from UMP',
    'Charles University of Mpumalanga',
    'ICT Projects',
    'University of Mpumalanga ICT',
    'Systems Analyst',
    'IT Support',
    'Software Engineering',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Sibongikhosi Charles Gama | Professional Portfolio',
    description:
      'Explore the ICT projects, professional skills and technology work of Sibongikhosi Charles Gama.',
    url: siteUrl,
    siteName: 'Sibongikhosi Charles Gama',
    locale: 'en_ZA',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Sibongikhosi Charles Gama | ICT & Systems Analyst',
    description:
      'Professional portfolio showcasing ICT projects, systems analysis, IT support and technology problem-solving.',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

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

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',

    '@id': `${siteUrl}/#person`,

    name: 'Sibongikhosi Charles Gama',

    alternateName: [
      'Sibongikhosi Gama',
      'Charles Gama',
      'Sibongikhosi Charles',
    ],

    url: siteUrl,

    description:
      'ICT and systems professional focused on systems analysis, application development, IT support, database management and practical technology problem-solving.',

    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'University of Mpumalanga',
      url: 'https://www.ump.ac.za/',
    },

    knowsAbout: [
      'Information and Communication Technology',
      'Systems Analysis',
      'IT Support',
      'Database Management',
      'SQL',
      'Software Engineering',
      'Technology Problem Solving',
    ],

    sameAs: [
      'https://github.com/Gama646',
      'https://www.linkedin.com/in/gama646',
    ],
  }

  return (
    <html lang="en-ZA">
      <body className="antialiased">

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, '\\u003c'),
          }}
        />

        {children}

        {process.env.NODE_ENV === 'production' && <Analytics />}

      </body>
    </html>
  )
}
