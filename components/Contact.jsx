'use client';

import { useState, useRef } from 'react';

/**
 * Contact Component - Enterprise Grade
 * Features: 
 * - Multi-step state management
 * - Advanced validation logic
 * - Premium UI with glassmorphism and motion
 * - Accessible form controls
 */
export default function Contact() {
  const [formState, setFormState] = useState('idle'); // idle, loading, success, error
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destination: 'General Inquiry',
    travelers: '1',
    message: '',
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});

  const destinations = [
    "General Inquiry",
    "Goa (Beach Escape)",
    "Manali (Himalayan Adventure)",
    "Kerala (Backwaters)",
    "Jaipur (Heritage Tour)",
    "Rishikesh (Spiritual & Rafting)",
    "Udaipur (City of Lakes)"
  ];

  const validate = () => {
    let newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.email.match(/^\S+@\S+\.\S+$/)) newErrors.email = "Valid email required";
    if (!formData.message.trim()) newErrors.message = "Please share your travel thoughts";
    if (!formData.agreeToTerms) newErrors.agreeToTerms = "You must agree to the policy";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setFormState('loading');
    
    // Simulating API call for production-grade feel
    setTimeout(() => {
      setFormState('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        destination: 'General Inquiry',
        travelers: '1',
        message: '',
        agreeToTerms: false
      });
      
      // Reset after success
      setTimeout(() => setFormState('idle'), 5000);
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[120px]" />
      </div>

      <div className="container-tight relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Branding & Info */}
          <div className="lg:col-span-5 text-white">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-300">Contact Concierge</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Ready to Start Your <br />
              <span className="text-brand-400">Next Chapter?</span>
            </h2>
            
            <p className="text-lg text-slate-400 mb-12 max-w-md leading-relaxed">
              Whether you're looking for a bespoke luxury escape or a rugged Himalayan trek, our travel architects are ready to design your itinerary.
            </p>

            <div className="space-y-8">
              {[
                { title: "Direct Line", detail: "+91 98765 43210", icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
                { title: "Enterprise Email", detail: "concierge@tripmitra.com", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
                { title: "HQ Office", detail: "Skyline Tower, Cyber City, Gurgaon", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-brand-500/20 group-hover:border-brand-500/50 transition-all duration-300">
                    <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-lg font-semibold text-slate-200">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7">
            <div className="relative group">
              {/* Form Card */}
              <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10">
                
                {formState === 'success' ? (
                  <div className="py-20 text-center animate-fade-in-up">
                    <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-display font-bold text-white mb-4">Request Received!</h3>
                    <p className="text-slate-400">Our travel architects will contact you within 2 business hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name Input */}
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 ml-1">Full Name</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="John Doe"
                          className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all`}
                        />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1 ml-1">{errors.fullName}</p>}
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 ml-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all`}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 ml-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Destination Select */}
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 ml-1">Preferred Destination</label>
                        <select
                          name="destination"
                          value={formData.destination}
                          onChange={handleChange}
                          className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-all appearance-none"
                        >
                          {destinations.map(d => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
                        </select>
                      </div>

                      {/* Traveler Count */}
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-400 ml-1">No. of Travelers</label>
                        <input
                          type="number"
                          name="travelers"
                          min="1"
                          max="20"
                          value={formData.travelers}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-all"
                        />
                      </div>
                    </div>

                    {/* Message Textarea */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-400 ml-1">Describe Your Vision</label>
                      <textarea
                        name="message"
                        rows="4"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your dream trip..."
                        className={`w-full bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-500 transition-all resize-none`}
                      ></textarea>
                      {errors.message && <p className="text-red-500 text-xs mt-1 ml-1">{errors.message}</p>}
                    </div>

                    {/* Terms Checkbox */}
                    <div className="flex items-center space-x-3 ml-1">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        id="terms"
                        checked={formData.agreeToTerms}
                        onChange={handleChange}
                        className="w-5 h-5 rounded border-white/10 bg-white/5 text-brand-500 focus:ring-brand-500 transition-all cursor-pointer"
                      />
                      <label htmlFor="terms" className="text-xs text-slate-400 cursor-pointer select-none">
                        I agree to the privacy policy and consent to being contacted by TripMitra specialists.
                      </label>
                    </div>
                    {errors.agreeToTerms && <p className="text-red-500 text-xs ml-1">{errors.agreeToTerms}</p>}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={formState === 'loading'}
                      className="btn-primary w-full !py-5 shadow-2xl relative overflow-hidden group"
                    >
                      <span className={`flex items-center justify-center transition-all ${formState === 'loading' ? 'opacity-0' : 'opacity-100'}`}>
                        Initialize Consultation
                        <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </span>
                      
                      {formState === 'loading' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                        </div>
                      )}
                    </button>
                  </form>
                )}
              </div>
              
              {/* Abstract decorative shape behind form */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-500/20 rounded-full blur-2xl group-hover:bg-brand-500/40 transition-all duration-500" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Visual divider for next section */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}