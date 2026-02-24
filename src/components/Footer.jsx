import React from 'react';

const Footer = () => {
  return (
    <footer className="relative pt-24 pb-12 px-4 sm:px-6 lg:px-8 border-t border-white/5 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-96 bg-indigo-600/5 blur-[120px] -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white">EduEventra</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering the next generation of students with an AI-driven ecosystem for event discovery and management.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 text-slate-400 hover:text-white">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current opacity-70" style={{ mask: `url(/icons/${social}.svg) no-repeat center`, WebkitMask: `url(/icons/${social}.svg) no-repeat center` }}></div>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Platform</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Explore Events</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Host an Event</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Calendar</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Analytics</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Contact</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-400 hover:text-indigo-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="glass-card p-6 rounded-3xl border border-white/10">
            <h4 className="text-white font-bold mb-4">Stay updated</h4>
            <p className="text-slate-400 text-xs mb-4">Get the latest event alerts directly in your inbox.</p>
            <div className="space-y-2">
              <input type="email" placeholder="Email address" className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50" />
              <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-lg shadow-indigo-600/20">Subscribe</button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center">
          <p className="text-slate-500 text-xs font-medium">
            &copy; {new Date().getFullYear()} EduEventra AI. Built with vision.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
