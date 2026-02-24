import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const InsightsPage = () => {
  const stats = [
    { label: 'Total Events Registered', value: '12', icon: '📊', color: 'from-blue-500/20 to-blue-600/20' },
    { label: 'Upcoming Events', value: '8', icon: '🚀', color: 'from-indigo-500/20 to-indigo-600/20' },
    { label: 'Past Events', value: '4', icon: '✅', color: 'from-purple-500/20 to-purple-600/20' }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">Insights</h1>
            <p className="text-slate-400 text-lg font-medium">Your event participation analytics</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className={`glass-card p-10 rounded-[32px] border border-white/5 bg-gradient-to-br ${stat.color} hover:scale-[1.02] transition-transform duration-500`}>
                <div className="text-4xl mb-4">{stat.icon}</div>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <p className="text-5xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default InsightsPage;
