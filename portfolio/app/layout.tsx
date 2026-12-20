import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Resta Nugroho • Software Engineer, Graphic Designer & Entrepreneur',
  description: 'Software Engineer & Graphic Designer based in Semarang, Indonesia.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
            const previous = history.scrollRestoration;
            history.scrollRestoration = 'manual';
            if (location.hash) history.replaceState(history.state, '', location.pathname + location.search);
            window.scrollTo(0, 0);
            window.addEventListener('pageshow', () => {
              requestAnimationFrame(() => {
                window.scrollTo(0, 0);
                history.scrollRestoration = previous;
              });
            }, { once: true });
          }
        ` }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
