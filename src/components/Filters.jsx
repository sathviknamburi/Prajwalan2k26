import React from 'react';

const Filters = ({ searchTerm, setSearchTerm, collegeFilter, setCollegeFilter, categoryFilter, setCategoryFilter, colleges }) => {

  const handleClearFilters = () => {
    setSearchTerm('');
    setCollegeFilter('');
    setCategoryFilter('');
  };

  const categories = ['Hackathon', 'Workshop', 'Technical', 'Cultural', 'Sports'];

  return (
    <div className="relative z-20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-black text-white mb-2">Explore Events</h2>
            <p className="text-slate-400">Find the best inter-college events tailored for you.</p>
          </div>

          {(searchTerm || collegeFilter || categoryFilter) && (
            <button
              onClick={handleClearFilters}
              className="px-6 py-2 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-xl transition-all duration-300 font-semibold text-sm border border-indigo-500/20"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 glass-card p-2 rounded-2xl">
          {/* Search Bar */}
          <div className="md:col-span-2 relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-slate-500 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search by event name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all border border-white/5"
            />
          </div>

          {/* College Filter */}
          <div className="relative">
            <select
              value={collegeFilter}
              onChange={(e) => setCollegeFilter(e.target.value)}
              className="w-full px-4 py-4 bg-white/5 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none transition-all border border-white/5"
            >
              <option value="" className="bg-slate-900">All Colleges</option>
              {colleges.map((college, index) => (
                <option key={index} value={college} className="bg-slate-900">{college}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-4 bg-white/5 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none transition-all border border-white/5"
            >
              <option value="" className="bg-slate-900">All Categories</option>
              {categories.map((category, index) => (
                <option key={index} value={category} className="bg-slate-900">{category}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filters;
