'use client';

import Image from 'next/image';

export default function Destinations() {
  const destinations = [
    { id: 1, name: "Goa", image: "/images/india1.jpg", tag: "Beaches", price: "Starts from ₹12k" },
    { id: 2, name: "Manali", image: "/images/india2.jpg", tag: "Mountains", price: "Starts from ₹15k" },
    { id: 3, name: "Kerala", image: "/images/india3.jpg", tag: "Backwaters", price: "Starts from ₹18k" },
    { id: 4, name: "Jaipur", image: "/images/india4.jpg", tag: "Heritage", price: "Starts from ₹10k" },
    { id: 5, name: "Rishikesh", image: "/images/india5.jpg", tag: "Adventure", price: "Starts from ₹8k" },
    { id: 6, name: "Udaipur", image: "/images/india6.jpg", tag: "Luxury", price: "Starts from ₹20k" }
  ];

  return (
    <section id="destinations" className="py-24 bg-surface-50 relative overflow-hidden">
      <div className="container-tight">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="section-title">
              Popular <span className="text-gradient">Destinations</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Handpicked escapes designed for the modern traveler. From high-altitude serenity to tropical coastal retreats.
            </p>
          </div>
          <button className="btn-secondary hidden md:flex group">
            View All Destinations
            <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div 
              key={dest.id} 
              className="group relative h-[450px] overflow-hidden rounded-[2rem] shadow-premium hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              {/* Image Container */}
              <Image
                src={dest.image}
                alt={dest.name}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              
              {/* Badge */}
              <div className="absolute top-6 left-6">
                <span className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold tracking-widest uppercase">
                  {dest.tag}
                </span>
              </div>

              {/* Content Box */}
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-3xl font-display font-bold text-white mb-2">{dest.name}</h3>
                    <p className="text-slate-300 text-sm font-medium flex items-center">
                      <svg className="w-4 h-4 mr-1 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      India
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-brand-400 font-bold text-lg">{dest.price}</p>
                    <span className="text-white/60 text-[10px] uppercase tracking-tighter">All Inclusive</span>
                  </div>
                </div>
                
                {/* Reveal on Hover Button */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <button className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-brand-500 hover:text-white transition-colors">
                    Explore Itinerary
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Mobile-only CTA */}
        <div className="mt-12 md:hidden">
          <button className="btn-secondary w-full">View All Destinations</button>
        </div>
      </div>
    </section>
  );
}