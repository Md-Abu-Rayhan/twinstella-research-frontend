import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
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
          href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
