'use client';

export default function Features() {
  const features = [
    {
      id: 1,
      title: "Custom Trips",
      description: "Personalized itineraries crafted just for you based on your interests, pace, and budget.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A2 2 0 013 15.382V6.418a2 2 0 011.106-1.789l5.447-2.724a2 2 0 011.894 0l5.447 2.724A2 2 0 0118 6.418v8.964a2 2 0 01-1.106 1.789L11.447 19.894a2 2 0 01-1.894 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19V9l9-5M9 9l9 5v10" />
        </svg>
      )
    },
    {
      id: 2,
      title: "24/7 Concierge",
      description: "Dedicated travel experts available around the clock to ensure your journey is seamless.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "Price Match",
      description: "Premium experiences at competitive rates. We ensure you get the best value for your investment.",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative overflow-hidden">
      {/* Subtle Background Decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      
      <div className="container-tight relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="section-title">
            Redefining the <span className="text-gradient">Travel Standard</span>
          </h2>
          <p className="section-subtitle">
            Beyond just bookings, we provide a holistic travel ecosystem designed to remove friction and amplify discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative bg-white rounded-3xl p-10 transition-all duration-500 hover:-translate-y-2 border border-slate-100 hover:border-brand-100 hover:shadow-premium"
            >
              {/* Icon Container */}
              <div className="relative mb-8 inline-flex">
                <div className="absolute inset-0 bg-brand-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity" />
                <div className="relative w-16 h-16 bg-slate-50 text-brand-600 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  {feature.icon}
                </div>
              </div>

              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4 group-hover:text-brand-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Accent */}
              <div className="mt-8 pt-8 border-t border-slate-50 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-bold text-brand-500 uppercase tracking-widest flex items-center">
                  Learn More 
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}