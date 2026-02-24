import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const HowItWorksPage = () => {
  const steps = [
    {
      number: 1,
      title: 'AI-Driven Discovery',
      description: 'Our intelligent engine analyzes your interests and profile to recommend the most relevant inter-college events across the network.',
      details: ['Interest-based mapping', 'College-wise smart filtering', 'Category specific alerts', 'Smart calendar sync'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      number: 2,
      title: 'Seamless Registration',
      description: 'Single-click registration with institutional verification. Your data is encrypted and managed with bank-grade security.',
      details: ['One-tap event sign-up', 'Auto-ID verification', 'Secure data vault', 'Instant confirmation'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    },
    {
      number: 3,
      title: 'Encrypted QR Pass',
      description: 'Receive a dynamic, time-locked QR code linked to your unique identity. Eliminates proxy and ensures only valid entries.',
      details: ['Dynamic QR technology', 'Time-locked access', 'Anti-fraud protection', 'Digital entry pass'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      )
    },
    {
      number: 4,
      title: 'Smart Validation',
      description: 'Organizers scan and validate entries on-spot. Real-time analytics update instantly, giving colleges full control over event flow.',
      details: ['Instant scan validation', 'Live attendance tracking', 'Proxy-free atmosphere', 'Post-event certificates'],
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen text-slate-200">
      <Navbar />

      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-indigo-600/5 blur-[120px] -z-10"></div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24 animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">How It Works</h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
              A high-security, intelligent ecosystem designed for the modern campus.
            </p>
          </div>

          <div className="relative space-y-24">
            {/* Connecting Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-indigo-500/50 -translate-x-1/2 opacity-20"></div>

            {steps.map((step, index) => (
              <div key={step.number} className={`relative z-10 animate-slideUp`} style={{ animationDelay: `${index * 0.2}s` }}>
                <div className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Icon Side */}
                  <div className="w-full lg:w-1/2 flex justify-center">
                    <div className="relative">
                      <div className="w-32 h-32 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-[40px] flex items-center justify-center text-white shadow-2xl shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-500 hover:rotate-6">
                        {step.icon}
                      </div>
                      <div className="absolute -top-4 -right-4 w-12 h-12 bg-slate-900 border border-indigo-500/50 rounded-2xl flex items-center justify-center text-indigo-400 font-black text-xl shadow-xl">
                        {step.number}
                      </div>
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2">
                    <div className="glass-card p-8 md:p-10 rounded-[40px] border border-white/5 hover:border-white/10 transition-colors">
                      <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{step.title}</h3>
                      <p className="text-slate-400 mb-8 leading-relaxed font-medium">{step.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center gap-3 text-slate-300 text-sm font-semibold">
                            <div className="w-5 h-5 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                              <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            </div>
                            {detail}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-32 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-90 transition-opacity group-hover:opacity-100 rounded-[40px]"></div>
            <div className="relative p-12 md:p-16 rounded-[40px] text-center border border-white/10">
              <h2 className="text-4xl font-black text-white mb-6">Ready to lead the future of campus events?</h2>
              <p className="text-indigo-100 mb-10 text-lg max-w-2xl mx-auto font-medium">
                Join the fastest growing network of students and colleges in India. Experience secure, managed discovery today.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="px-12 py-5 bg-white text-indigo-600 font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-slate-50 transition-all shadow-2xl active:scale-95">
                  Get Started For Free
                </button>
                <button className="px-12 py-5 bg-white/10 text-white font-black uppercase tracking-widest text-sm rounded-2xl hover:bg-white/20 transition-all border border-white/10 active:scale-95">
                  Talk to Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;
