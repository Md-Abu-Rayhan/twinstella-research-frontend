import type { Metadata } from 'next';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: 'Stellarox Research | AI, Machine Learning & Scientific Research Advisory',
  description:
    'Rigorous research consultation, ML experimentation, technical editing, and venue formatting under strict NDA for researchers, academics, and scientific teams.',
  keywords:
    'Stellarox Research, AI Research Support, Machine Learning Experiments, Academic Manuscript Editing, Computer Science Advisory, IEEE Formatting, Dhaka Bangladesh',
  icons: {
    icon: '/assets/images/favicon.svg',
  },
  openGraph: {
    title: 'Stellarox Research | AI, Machine Learning & Scientific Research Advisory',
    description:
      'Milestone-based AI & Machine Learning research consultation, experimentation, and manuscript readiness under strict NDA.',
    type: 'website',
    url: 'https://www.stellarox.com/',
    images: [{ url: '/assets/images/stellarox_logo.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Stellarox Research | Research. Intelligence. AI.',
    description:
      'Transforming complex research ideas into reproducible AI experiments and publication-ready manuscripts.',
    images: ['/assets/images/stellarox_logo.png'],
  },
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
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
