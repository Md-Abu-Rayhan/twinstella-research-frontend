import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  // Without this the share image resolves against localhost in production builds.
  metadataBase: new URL('https://www.stellarox.com'),
  title: 'Stellarox Research | AI & Machine Learning Research Support',
  description:
    'Specialized AI and machine learning research support for researchers, academics and scientific teams — covering research development, technical experimentation, manuscript improvement and publication readiness.',
  keywords: [
    'Stellarox Research',
    'Stellarox',
    'AI research support',
    'machine learning experiments',
    'deep learning',
    'NLP',
    'computer vision',
    'LLM',
    'manuscript editing',
    'IEEE formatting',
    'Springer',
    'Elsevier',
    'Scopus',
    'research methodology',
  ],
  openGraph: {
    title: 'Stellarox Research — Research. Intelligence. AI.',
    description:
      'Specialized AI and machine learning research support for researchers, academics, and scientific teams.',
    images: ['/assets/images/stellarox_logo.png'],
    url: 'https://www.stellarox.com',
  },
  icons: {
    icon: '/assets/images/stellarox_favicon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  // Lets fixed and edge-to-edge elements respect notches and home indicators.
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
