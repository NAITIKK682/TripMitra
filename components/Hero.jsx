'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = ['Discover India', 'Explore the Unexplored', 'Your Journey Awaits'];
  const period = 2000;

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => clearInterval(ticker);
  }, [displayText, typingSpeed, isDeleting]);

  const tick = () => {
    let i = loopNum % phrases.length;
    let fullText = phrases[i];
    let updatedText = isDeleting 
      ? fullText.substring(0, displayText.length - 1) 
      : fullText.substring(0, displayText.length + 1);

    setDisplayText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prevSpeed => prevSpeed / 1.5);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(period);
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Premium Indian Travel Destination"
          fill
          className="object-cover object-center scale-105"
          priority
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
      </div>

      <div className="container-tight relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-widest text-white uppercase">Experience the Extraordinary</span>
          </div>

          {/* Main Headline - Fixed the vertical line issue here */}
          <div className="relative mb-6">
            <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] min-h-[1.2em]">
              {displayText}
              <span className="inline-block w-[4px] h-[0.9em] bg-brand-500 ml-2 align-middle animate-pulse" />
            </h1>
          </div>

          <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed max-w-xl opacity-90">
            TripMitra bridges the gap between your wanderlust and reality. 
            Curated journeys, enterprise security, and memories that last a lifetime.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => scrollToSection('destinations')}
              className="btn-primary group w-full sm:w-auto flex items-center justify-center"
            >
              Start Your Journey
              <svg className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            
            <button 
              onClick={() => scrollToSection('features')}
              className="text-white font-semibold flex items-center hover:text-brand-400 transition-colors group"
            >
              <span className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 mr-3 group-hover:border-brand-500 group-hover:bg-white/10">
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              View Showcase
            </button>
          </div>
        </div>
      </div>

      {/* Mouse Scroll Icon */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50 hidden md:block">
        <div className="w-[26px] h-[40px] rounded-full border-2 border-white flex justify-center pt-2">
          <div className="w-1 h-2 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}