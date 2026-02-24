import React, { useState, useMemo } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import EventCard from '../components/EventCard';
import EventModal from '../components/EventModal';
import MapView from '../components/MapView';
import Footer from '../components/Footer';
import { eventsData } from '../data/events';

const LandingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [collegeFilter, setCollegeFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const colleges = useMemo(() => {
    return [...new Set(eventsData.map(event => event.college))];
  }, []);

  const filteredEvents = useMemo(() => {
    return eventsData.filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCollege = collegeFilter === '' || event.college === collegeFilter;
      const matchesCategory = categoryFilter === '' || event.category === categoryFilter;

      return matchesSearch && matchesCollege && matchesCategory;
    });
  }, [searchTerm, collegeFilter, categoryFilter]);

  const handleViewDetails = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  return (
    <div className="min-h-screen text-slate-200">
      <Navbar />
      <Hero />

      <div id="events-section" className="relative">
        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          collegeFilter={collegeFilter}
          setCollegeFilter={setCollegeFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          colleges={colleges}
        />

        {/* Events Grid Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {filteredEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredEvents.map(event => (
                  <EventCard key={event.id} event={event} onViewDetails={handleViewDetails} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 glass-card rounded-3xl">
                <div className="w-20 h-20 mx-auto bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                  <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">No Events Found</h3>
                <p className="text-slate-400">Try adjusting your filters or search criteria to find what you're looking for.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <MapView events={filteredEvents} />
      <Footer />

      <EventModal event={selectedEvent} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default LandingPage;
