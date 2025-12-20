'use client';

export default function Pricing() {
  const plans = [
    {
      id: 1,
      name: "Standard",
      price: "₹4,999",
      period: "/trip",
      description: "Perfect for quick weekend getaways and solo explorers.",
      features: [
        "3-day curated itinerary",
        "Handpicked budget stays",
        "Regional transit guide",
        "Essential 12/7 support",
        "Digital travel vault"
      ],
      cta: "Start Basic",
      popular: false
    },
    {
      id: 2,
      name: "Premium",
      price: "₹9,999",
      period: "/trip",
      description: "The gold standard for comfort and deep local immersion.",
      features: [
        "5-day bespoke itinerary",
        "Boutique 3-star hotels",
        "Private chauffeured car",
        "Priority 24/7 concierge",
        "Professional local guide",
        "Entrance fee coverage"
      ],
      cta: "Go Premium",
      popular: true
    },
    {
      id: 3,
      name: "Elite",
      price: "₹19,999",
      period: "/trip",
      description: "Uncompromising luxury and exclusive access for VIPs.",
      features: [
        "7-day immersive journey",
        "Ultra-luxury 5-star resorts",
        "Premium SUV transport",
        "Dedicated travel butler",
        "Exclusive VIP experiences",
        "VIP airport transfers",
        "Professional photography"
      ],
      cta: "Experience Elite",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative">
      <div className="container-tight">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="section-title">
            Investment in <span className="text-gradient">Memories</span>
          </h2>
          <p className="section-subtitle">
            Transparent, enterprise-grade pricing with zero hidden fees. Choose a tier that matches your aspiration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative flex flex-col p-8 rounded-[2.5rem] transition-all duration-500 hover:shadow-premium ${
                plan.popular 
                  ? "bg-slate-900 text-white ring-4 ring-brand-500/10 lg:py-16 shadow-2xl scale-105 z-10" 
                  : "bg-surface-50 text-slate-900 border border-slate-100 hover:bg-white"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[10px] font-bold tracking-[0.2em] px-6 py-2 rounded-full uppercase shadow-lg">
                  Most Recommended
                </div>
              )}
              
              <div className="mb-8">
                <h3 className={`text-xl font-display font-bold mb-2 ${plan.popular ? "text-brand-400" : "text-brand-600"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm leading-relaxed ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-display font-bold tracking-tight">{plan.price}</span>
                <span className={`text-sm font-medium ${plan.popular ? "text-slate-400" : "text-slate-500"}`}>
                  {plan.period}
                </span>
              </div>
              
              <ul className="mb-10 space-y-4 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm">
                    <div className={`mt-1 mr-3 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      plan.popular ? "bg-brand-500/20 text-brand-400" : "bg-brand-100 text-brand-600"
                    }`}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={plan.popular ? "text-slate-300" : "text-slate-600"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <button 
                className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 transform active:scale-95 ${
                  plan.popular
                    ? "bg-brand-500 hover:bg-brand-600 text-white shadow-brand-500/25 shadow-xl"
                    : "bg-white border border-slate-200 hover:border-brand-500 hover:text-brand-600 text-slate-900 shadow-sm"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Trust Indicator */}
        <div className="mt-16 text-center">
          <p className="text-slate-400 text-sm flex items-center justify-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Secure payments & 100% money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
}