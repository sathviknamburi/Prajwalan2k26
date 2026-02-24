import React from 'react';

const EventModal = ({ event, isOpen, onClose }) => {
  const [isRegistered, setIsRegistered] = React.useState(false);

  if (!isOpen || !event) return null;

  const categoryColors = {
    Hackathon: 'from-indigo-500 to-indigo-600',
    Workshop: 'from-purple-500 to-purple-600',
    Technical: 'from-blue-500 to-blue-600',
    Cultural: 'from-pink-500 to-pink-600',
    Sports: 'from-orange-500 to-orange-600'
  };

  const handleRegister = () => {
    setIsRegistered(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-fadeIn" onClick={onClose}></div>

      <div className="relative glass-card rounded-[32px] w-full max-w-5xl max-h-[90vh] overflow-y-auto animate-slideUp shadow-[0_0_100px_-20px_rgba(99,102,241,0.3)] border border-white/10">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 w-12 h-12 glass hover:bg-white/10 rounded-2xl flex items-center justify-center transition-all duration-300 border border-white/5 group"
        >
          <svg className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex flex-col lg:flex-row">
          {/* Left Side: Image & Stats */}
          <div className="lg:w-2/5 relative min-h-[400px]">
            <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>

            <div className="absolute bottom-8 left-8 right-8">
              <span className={`inline-block px-4 py-1.5 text-xs font-black uppercase tracking-widest text-white rounded-xl bg-gradient-to-br ${categoryColors[event.category]} mb-4 shadow-xl`}>
                {event.category}
              </span>
              <h2 className="text-3xl font-black text-white leading-tight mb-4">{event.title}</h2>
              <div className="flex items-center gap-3 text-indigo-300 font-bold uppercase tracking-widest text-xs">
                <div className="w-6 h-6 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                {event.college}
              </div>
              <div className="mt-2 flex items-center gap-3 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                <span className="text-slate-600">Hosting Club:</span>
                <span className="text-white">{event.conducting_club}</span>
              </div>
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="lg:w-3/5 p-8 md:p-12">
            {!isRegistered ? (
              <div className="space-y-8 animate-fadeIn">
                <div className="grid grid-cols-2 gap-6">
                  <div className="glass p-5 rounded-2xl border border-white/5">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">When</p>
                    <p className="text-white font-bold">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                    <p className="text-slate-400 text-xs mt-1">{new Date(event.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} onwards</p>
                  </div>
                  <div className="glass p-5 rounded-2xl border border-white/5">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Where</p>
                    <p className="text-white font-bold line-clamp-1">{event.venue}</p>
                    <p className="text-slate-400 text-xs mt-1">{event.location}</p>
                  </div>
                  <div className="glass p-5 rounded-2xl border border-white/5 text-center">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Tier</p>
                    <p className="text-indigo-400 font-black text-xl">{event.tier}</p>
                  </div>
                  <div className="glass p-5 rounded-2xl border border-white/5 text-center">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2">Prize Pool</p>
                    <p className="text-emerald-400 font-black text-xl">{event.prize}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                    <div className="w-1.5 h-6 bg-indigo-500 rounded-full"></div>
                    About the Event
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {event.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button
                    onClick={handleRegister}
                    className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-black uppercase tracking-widest text-sm rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-95"
                  >
                    Register Now
                  </button>
                  <a
                    href={`https://www.google.com/maps?q=${event.coordinates[0]},${event.coordinates[1]}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 glass hover:bg-white/10 text-white font-black uppercase tracking-widest text-sm rounded-2xl transition-all duration-300 border border-white/10 flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Venue
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-center py-8 animate-fadeIn">
                <div className="w-20 h-20 bg-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-indigo-500/30">
                  <svg className="w-10 h-10 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-white mb-2">Registration Successful!</h3>
                <p className="text-slate-400 mb-10">Your entry pass has been generated. Use the QR below at the venue.</p>

                <div className="max-w-xs mx-auto p-8 glass bg-white rounded-[32px] shadow-[0_0_50px_-10px_rgba(255,255,255,0.1)] mb-10 group relative">
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[36px] blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=EduEventra-${event.id}-${Math.random().toString(36).substr(2, 9)}`}
                    alt="Entry QR"
                    className="w-full relative grayscale hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="mt-6 pt-6 border-t border-slate-100 relative">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Entry Pass UID</p>
                    <p className="text-slate-900 font-mono font-bold mt-1 text-sm">EV-{event.id}-X921</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsRegistered(false)}
                  className="text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
                >
                  Back to event details
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
