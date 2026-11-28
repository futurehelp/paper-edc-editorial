import './globals.css';

export const metadata = {
  metadataBase: new URL('https://papermag.us'),
  title: 'EDC Has Mastered the Art of the Festival — PAPER',
  description: 'A 2026 EDC Las Vegas editorial by Drew Jacob.',
  alternates: { canonical: '/edc-has-mastered-the-art-of-the-festival' },
  icons: { icon: '/favicon.png?v=4', shortcut: '/favicon.png?v=4', apple: '/favicon.png?v=4' },
  openGraph: {
    title: 'EDC Has Mastered the Art of the Festival',
    description: 'Thirty years in, Electric Daisy Carnival still understands that the best festivals do not just book a lineup. They build a world.',
    type: 'article',
    url: '/edc-has-mastered-the-art-of-the-festival',
    siteName: 'PAPER',
    publishedTime: '2026-11-27T00:00:00+07:00',
    authors: ['Drew Jacob'],
    images: [{ url: '/social-share-edc.jpg', width: 1200, height: 630, alt: 'EDC Las Vegas under the electric sky' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EDC Has Mastered the Art of the Festival',
    description: 'An original 2026 EDC Las Vegas editorial by Drew Jacob.',
    images: ['/social-share-edc.jpg'],
  },
};

export default function RootLayout({ children }) { return <html lang="en"><body>{children}</body></html>; }
