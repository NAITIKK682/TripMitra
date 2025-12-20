'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for premium glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Account for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const navLinks = [
    { name: 'Destinations', id: 'features' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled 
          ? 'py-3 bg-white/80 backdrop-blur-lg shadow-glass border-b border-white/20' 
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="container-tight flex justify-between items-center">
        {/* Logo Section */}
        <Link href="/" className="group flex items-center space-x-3 transition-transform duration-300 active:scale-95">
          <div className="relative overflow-hidden rounded-xl shadow-premium group-hover:shadow-brand-200/50 transition-all">
            <Image
              src="/images/logo.png"
              alt="TripMitra Logo"
              width={44}
              height={44}
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              priority
            />
          </div>
          <span className={`text-2xl font-display font-bold tracking-tight transition-colors duration-300 ${
            scrolled ? 'text-slate-900' : 'text-slate-900'
          }`}>
            Trip<span className="text-brand-500">Mitra</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-brand-500 transition-all rounded-lg hover:bg-brand-50/50"
            >
              {link.name}
            </button>
          ))}
          <div className="ml-4 pl-4 border-l border-slate-200">
            <button 
              onClick={() => scrollToSection('contact')}
              className="btn-primary !py-2 !px-6 !text-sm shadow-sm"
            >
              Get Started
            </button>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-slate-100/50 text-slate-900 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Menu"
        >
          <div className="relative w-6 h-5">
            <span className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? 'rotate-45 top-2' : 'top-0'}`} />
            <span className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 top-2 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute block w-6 h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? '-rotate-45 top-2' : 'top-4'}`} />
          </div>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-slate-200 overflow-hidden transition-all duration-500 ease-in-out ${
        isMenuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
      }`}>
        <div className="container-tight py-8 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-left text-lg font-display font-semibold text-slate-700 hover:text-brand-500 transition-colors py-2 border-b border-slate-50"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-primary w-full mt-4"
          >
            Start Your Journey
          </button>
        </div>
      </div>
    </header>
  );
}