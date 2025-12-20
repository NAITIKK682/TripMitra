import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Inter, Poppins } from 'next/font/google';

// Optimize fonts for performance and CLS (Cumulative Layout Shift)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata = {
  title: 'TripMitra | Your Premium Travel Companion',
  description: 'Experience seamless travel planning with TripMitra. Discover world-class destinations, personalized itineraries, and enterprise-grade booking services.',
  keywords: ['travel', 'itinerary', 'tourism', 'TripMitra', 'vacation planning'],
  authors: [{ name: 'TripMitra Team' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=5',
  themeColor: '#0e7eeb',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} scroll-smooth`}>
      <head>
        {/* Preconnect to critical domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased bg-surface-50 selection:bg-brand-100 selection:text-brand-700">
        <div className="flex flex-col min-h-screen relative overflow-x-hidden">
          {/* Subtle background glow for premium feel */}
          <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1400px] pointer-events-none z-[-1]">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-100/30 blur-[120px] rounded-full" />
            <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-accent-light/10 blur-[100px] rounded-full" />
          </div>

          <Navbar />
          
          <main id="main-content" className="flex-grow pt-20">
            {/* Skip to content for Accessibility */}
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-white focus:text-brand-600">
              Skip to main content
            </a>
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}