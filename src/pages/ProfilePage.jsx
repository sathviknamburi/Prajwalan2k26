import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProfilePage = () => {
  const profile = {
    name: 'John Doe',
    email: 'john.doe@college.edu',
    college: 'MIT College'
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tight">Profile</h1>
            <p className="text-slate-400 text-lg font-medium">Your account information</p>
          </div>

          <div className="glass-card p-10 md:p-14 rounded-[40px] border border-white/10">
            <div className="flex items-center justify-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-black text-white">
                {profile.name.charAt(0)}
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Full Name</label>
                <p className="text-white text-lg font-bold">{profile.name}</p>
              </div>

              <div>
                <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Email Address</label>
                <p className="text-white text-lg font-bold">{profile.email}</p>
              </div>

              <div>
                <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2">College</label>
                <p className="text-white text-lg font-bold">{profile.college}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
