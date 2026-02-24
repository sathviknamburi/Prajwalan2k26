import React from 'react';

const Hero = () => {
  const stats = [
    { label: 'Events Hosted', value: '500+' },
    { label: 'Students Registered', value: '50k+' },
    { label: 'Colleges Joined', value: '120+' },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1920&q=80"
          alt="College Students at Event"
          className="w-full h-full object-cover animate-subtle-zoom opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a]/0 via-[#0f172a]/80 to-[#0f172a]"></div>
      </div>

      {/* Animated Glow Elements */}
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-indigo-500/20 to-transparent blur-3xl -z-10"></div>
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-soft"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse-soft delay-2000"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 mb-8 animate-fadeIn">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Powered by AI Event Discovery
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slideUp">
          <span className="block text-white">Discover & Manage</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">
            Inter-College Events Seamlessly
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          Experience the future of campus events with our AI-driven discovery engine
          and secure QR-based validation system. Built for students and organizers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-20 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={() => {
              const el = document.getElementById('events-section');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-10 py-4 text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-2xl transition-all duration-300 shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] hover:shadow-[0_0_50px_-5px_rgba(99,102,241,0.6)] hover:-translate-y-1"
          >
            Explore Events
          </button>
          <button
            onClick={() => window.location.href = '/login'}
            className="w-full sm:w-auto px-10 py-4 text-base font-bold text-white glass hover:bg-white/10 border border-white/10 rounded-2xl transition-all duration-300 hover:-translate-y-1"
          >
            Host an Event
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 rounded-3xl group hover:border-white/20 transition-colors">
              <div className="text-3xl font-black text-white mb-1 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
