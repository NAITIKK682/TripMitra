'use client';

import Link from 'next/link';
import Image from 'next/image';

/**
 * Footer Component - Premium Architecture
 * Includes:
 * - Multi-column responsive layout
 * - Glassmorphism input fields
 * - Social icon library
 * - Dynamic copyright and authorship
 * - Hover-state animations
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Destinations', href: '#features' },
      { name: 'Pricing Plans', href: '#pricing' },
      { name: 'Custom Packages', href: '#contact' },
      { name: 'Travel Guides', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Careers', href: '#' },
    ],
    social: [
      { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
      { name: 'Twitter', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
    ]
  };

  return (
    <footer className="bg-slate-950 text-white relative pt-24 pb-12 overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      
      <div className="container-tight">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center space-x-3 mb-6 group">
              <Image
                src="/images/logo.png"
                alt="TripMitra Logo"
                width={40}
                height={40}
                className="rounded-lg shadow-premium"
              />
              <span className="text-2xl font-display font-bold">
                Trip<span className="text-brand-500">Mitra</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-8 max-w-sm">
              Revolutionizing the way you experience India. From luxury heritage trails to hidden mountain escapes, we are your premium travel architect.
            </p>
            <div className="flex space-x-4">
              {footerLinks.social.map((item) => (
                <Link 
                  key={item.name} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-500 hover:border-brand-500 transition-all duration-300 group"
                  aria-label={item.name}
                >
                  <svg className="w-5 h-5 fill-current text-slate-400 group-hover:text-white" viewBox="0 0 24 24">
                    <path d={item.icon} />
                  </svg>
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-500 mb-6">Explore</h4>
              <ul className="space-y-4">
                {footerLinks.product.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-slate-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest text-brand-500 mb-6">Support</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-slate-400 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-brand-500 mb-6">Stay Inspired</h4>
            <p className="text-slate-400 mb-6 text-sm">Join 5,000+ travelers receiving monthly curated gems.</p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-6 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-brand-500/20 active:scale-95">
                Join
              </button>
            </div>
            <div className="mt-4 flex items-center space-x-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-950 bg-slate-800" />
                ))}
              </div>
              <span className="text-[10px] text-slate-500 font-medium italic">5k+ already subscribed</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center md:space-x-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} TripMitra Global Services.
            </p>
            <span className="hidden md:block text-slate-700">|</span>
            <p className="text-slate-400 text-sm font-medium">
              Handcrafted by <span className="text-brand-500 hover:underline cursor-pointer">Vornix developer</span>
            </p>
          </div>
          
          <div className="flex items-center space-x-6 text-xs font-bold text-slate-500 uppercase tracking-tighter">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
              Systems Operational
            </span>
            <Link href="#" className="hover:text-white transition-colors">Security</Link>
            <Link href="#" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>

      {/* Subtle Glow Effect */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-brand-500/10 rounded-full blur-[100px]" />
    </footer>
  );
}