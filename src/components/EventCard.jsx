import React from 'react';

const EventCard = ({ event, onViewDetails }) => {
  const categoryColors = {
    Hackathon: 'from-indigo-500 to-indigo-600',
    Workshop: 'from-purple-500 to-purple-600',
    Technical: 'from-blue-500 to-blue-600',
    Cultural: 'from-pink-500 to-pink-600',
    Sports: 'from-orange-500 to-orange-600'
  };

  const tierColors = {
    'Tier 1': 'border-indigo-500/50 text-indigo-300 bg-indigo-500/10',
    'Tier 2': 'border-slate-500/50 text-slate-300 bg-slate-500/10',
    'Tier 3': 'border-slate-600/50 text-slate-400 bg-slate-600/10'
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden group hover:scale-[1.02] transition-all duration-500 cursor-pointer" onClick={() => onViewDetails(event)}>
      {/* Event Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white rounded-lg shadow-lg bg-gradient-to-br ${categoryColors[event.category]}`}>
            {event.category}
          </span>
          <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg border backdrop-blur-md ${tierColors[event.tier]}`}>
            {event.tier}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex flex-col gap-1 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <svg className="w-3 h-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <p className="text-indigo-400 text-[10px] font-black uppercase tracking-widest line-clamp-1">
              {event.college}
            </p>
          </div>
          <p className="text-slate-500 text-[9px] font-bold uppercase tracking-tight ml-8">
            <span className="text-slate-600">Hosting Club:</span> {event.conducting_club}
          </p>
        </div>

        <h3 className="text-lg font-bold text-white mb-4 line-clamp-1 group-hover:text-indigo-400 transition-colors">
          {event.title}
        </h3>

        <div className="space-y-3 mb-6">
          <div className="flex items-center text-slate-400 text-sm">
            <svg className="w-4 h-4 mr-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>

          <div className="flex items-center text-slate-400 text-sm">
            <svg className="w-4 h-4 mr-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            </svg>
            {event.location}
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex items-center justify-between group/btn">
          <span className="text-xs font-medium text-slate-500 group-hover/btn:text-indigo-400 transition-colors">View full details</span>
          <div className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center group-hover/btn:bg-indigo-600 transition-all duration-300">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
