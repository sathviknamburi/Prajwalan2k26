import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AboutPage = () => {
  const features = [
    {
      title: 'Centralized Discovery',
      description: 'A unified portal for every inter-college event. Search, filter, and discover with AI-driven intelligence.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      title: 'QR Security',
      description: 'Dynamic, encrypted QR passes that eliminate proxy attendance and ensure secure venue access.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
        </svg>
      )
    },
    {
      title: 'Smart Analytics',
      description: 'Real-time dashboards for organizers to track engagement, attendance, and peak hours.',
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

      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-24 animate-fadeIn">
            <div className="inline-block px-4 py-1.5 rounded-full glass border border-white/5 mb-6">
              <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Our Vision</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8">
              Revolutionizing <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">Campus Culture</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              EduEventra is the next-generation ecosystem for inter-college event discovery, registration, and intelligent management.
            </p>
          </div>

          {/* Mission/Vision Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-24">
            <div className="glass-card p-10 rounded-[40px] border border-white/5 group hover:border-indigo-500/20 transition-all duration-500">
              <div className="w-16 h-16 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-8 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">Our Mission</h2>
              <p className="text-slate-400 leading-relaxed font-medium">
                To create a unified, secure, and intelligent ecosystem for inter-college event management that empowers students to discover opportunities and enables organizers to host successful events with data-driven insights.
              </p>
            </div>

            <div className="glass-card p-10 rounded-[40px] border border-white/5 group hover:border-purple-500/20 transition-all duration-500">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center text-purple-400 mb-8 border border-purple-500/20 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">Our Tech</h2>
              <p className="text-slate-400 leading-relaxed font-medium">
                Built on modern cloud architecture with AI at the core, we provide enterprise-grade reliability and security. Our system is designed to handle thousands of concurrent registrations without breaking a sweat.
              </p>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black text-white mb-4 uppercase tracking-tight">Why Colleges Choose Us</h2>
              <p className="text-slate-400 font-medium">The standard in inter-college event coordination.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="glass group p-8 rounded-[32px] border border-white/5 hover:bg-white/5 transition-all duration-300">
                  <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution Section */}
          <div className="glass-card rounded-[40px] overflow-hidden border border-white/5 relative">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-600/10 to-transparent -z-10"></div>
            <div className="p-10 md:p-16">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-black text-white mb-8 uppercase tracking-tight">The Problem We Solve</h2>
                  <div className="space-y-6">
                    {[
                      'Scattered information across multiple social platforms',
                      'Rampant proxy attendance and identity fraud',
                      'Manual registration delays and manual data entry errors',
                      'Lack of real-time analytics for event organizers'
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        </div>
                        <p className="text-slate-400 font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="glass p-8 rounded-3xl border border-white/5 bg-indigo-500/5">
                  <h3 className="text-2xl font-bold text-indigo-400 mb-8 uppercase tracking-widest text-sm">The EduEventra Solution</h3>
                  <div className="space-y-6">
                    {[
                      'Unified discovery portal for all events',
                      'Encrypted dynamic QR validation',
                      'Bank-grade secure registration vault',
                      'Powerful live analytic dashboards'
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="w-6 h-6 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                          <svg className="w-3.5 h-3.5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <p className="text-white font-bold">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
