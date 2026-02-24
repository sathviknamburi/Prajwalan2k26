import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EventCard from '../components/EventCard';

const MyEventsPage = () => {
  const registeredEvents = [
    {
      id: 1,
      title: 'AI/ML Hackathon 2024',
      college: 'MIT College',
      category: 'Hackathon',
      tier: 'Tier 1',
      date: '2024-02-15',
      location: 'Main Auditorium',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800',
      conducting_club: 'Tech Club'
    },
    {
      id: 2,
      title: 'Web Development Workshop',
      college: 'Stanford University',
      category: 'Workshop',
      tier: 'Tier 2',
      date: '2024-02-20',
      location: 'Lab 301',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
      conducting_club: 'Coding Society'
    },
    {
      id: 3,
      title: 'Tech Symposium 2024',
      college: 'Harvard University',
      category: 'Technical',
      tier: 'Tier 1',
      date: '2024-03-05',
      location: 'Conference Hall',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      conducting_club: 'Innovation Hub'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">My Events</h1>
            <p className="text-slate-400 text-lg font-medium">Events you've registered for</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {registeredEvents.map(event => (
              <EventCard key={event.id} event={event} onViewDetails={() => {}} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyEventsPage;
