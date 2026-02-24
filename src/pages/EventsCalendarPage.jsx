import React, { useState, useMemo } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventModal from '../components/EventModal';
import { eventsData } from '../data/events';

const EventsCalendarPage = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categoryColors = {
    Hackathon: '#6366f1',
    Workshop: '#a855f7',
    Technical: '#3b82f6',
    Cultural: '#ec4899',
    Sports: '#f97316'
  };

  const calendarEvents = eventsData.map(event => ({
    id: event.id,
    title: event.title,
    start: event.start,
    end: event.end,
    backgroundColor: categoryColors[event.category],
    borderColor: 'transparent',
    extendedProps: event,
    classNames: ['cursor-pointer', 'rounded-lg', 'border-none', 'px-2', 'py-1', 'text-xs', 'font-bold']
  }));

  const handleEventClick = (info) => {
    setSelectedEvent(info.event.extendedProps);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const upcomingThisMonth = eventsData.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear && eventDate >= now;
    }).length;

    const tier1Count = eventsData.filter(event => event.tier === 'Tier 1').length;

    return {
      total: eventsData.length,
      upcomingThisMonth,
      tier1Count
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 right-0 w-full h-96 bg-indigo-600/5 blur-[120px] -z-10"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fadeIn">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">Master Schedule</h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto font-medium">
              Synchronized intelligence to manage your campus life, one event at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              { label: 'Total Events', value: stats.total, icon: '📅', color: 'from-blue-500/20 to-blue-600/20' },
              { label: 'This Month', value: stats.upcomingThisMonth, icon: '⏳', color: 'from-purple-500/20 to-purple-600/20' },
              { label: 'Tier 1 Prime', value: stats.tier1Count, icon: '🏆', color: 'from-indigo-500/20 to-indigo-600/20' }
            ].map((stat, i) => (
              <div key={i} className={`glass-card p-10 rounded-[32px] border border-white/5 bg-gradient-to-br ${stat.color} hover:scale-[1.02] transition-transform duration-500`}>
                <div className="text-4xl mb-4">{stat.icon}</div>
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <p className="text-5xl font-black text-white">{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="glass-card p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={calendarEvents}
              eventClick={handleEventClick}
              headerToolbar={{
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,dayGridWeek'
              }}
              height="auto"
              eventDisplay="block"
              eventTimeFormat={{
                hour: '2-digit',
                minute: '2-digit',
                meridiem: 'short'
              }}
            />
          </div>

          <div className="mt-12 glass-card p-8 rounded-[32px] border border-white/5">
            <h3 className="text-white font-black uppercase tracking-widest text-xs mb-6">Event Legend</h3>
            <div className="flex flex-wrap gap-8">
              {Object.entries(categoryColors).map(([category, color]) => (
                <div key={category} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-lg border border-white/10 shadow-lg" style={{ backgroundColor: color }}></div>
                  <span className="text-slate-400 text-sm font-bold tracking-tight">{category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <EventModal event={selectedEvent} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default EventsCalendarPage;
