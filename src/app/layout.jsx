import './globals.css';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { Inter, Playfair_Display, Lato } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const lato = Lato({ weight: ['400', '700', '900'], subsets: ['latin'], variable: '--font-lato' });

export const metadata = {
  title: {
    default: 'The Bharat Mirror - Latest News & Updates',
    template: '%s | The Bharat Mirror'
  },
  description: "India's premier digital news platform delivering real-time updates on politics, business, technology, and sports.",
  metadataBase: new URL('https://thebharatmirror.com'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { ThemeProvider } from '../context/ThemeContext';

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${lato.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors duration-300">
        <ThemeProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
