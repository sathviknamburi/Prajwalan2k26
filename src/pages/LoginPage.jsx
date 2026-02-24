import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [role, setRole] = useState(null); // 'student' or 'coordinator'
    const navigate = useNavigate();

    const handleAuth = (e) => {
        e.preventDefault();
        // Logic for mock auth
        navigate('/');
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="pt-32 pb-16 px-4 flex items-center justify-center relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] -z-10"></div>

                <div className="w-full max-w-xl animate-fadeIn">
                    <div className="glass-card p-10 md:p-14 rounded-[40px] border border-white/10 shadow-2xl relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"></div>

                        <div className="text-center mb-10">
                            <h1 className="text-4xl font-black text-white uppercase tracking-tight mb-2">
                                {isSignUp ? 'Join the Network' : 'Welcome Back'}
                            </h1>
                            <p className="text-slate-400 font-medium">
                                {isSignUp ? 'Create your professional campus identity' : 'Access your personalized event stream'}
                            </p>
                        </div>

                        {/* Role Selection */}
                        {!role ? (
                            <div className="space-y-6 animate-slideUp">
                                <p className="text-white font-black text-xs uppercase tracking-[0.2em] text-center mb-2">Identify Your Mission</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setRole('student')}
                                        className="glass-card p-8 rounded-3xl border border-white/5 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group text-center"
                                    >
                                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎓</div>
                                        <p className="text-white font-bold text-sm mb-1 uppercase tracking-tight">Student</p>
                                        <p className="text-slate-500 text-[10px] font-medium leading-relaxed">Discover events & build your tech portfolio</p>
                                    </button>
                                    <button
                                        onClick={() => setRole('coordinator')}
                                        className="glass-card p-8 rounded-3xl border border-white/5 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group text-center"
                                    >
                                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">⚡</div>
                                        <p className="text-white font-bold text-sm mb-1 uppercase tracking-tight">Coordinator</p>
                                        <p className="text-slate-500 text-[10px] font-medium leading-relaxed">Host events & manage campus engagement</p>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <form onSubmit={handleAuth} className="space-y-5 animate-fadeIn">
                                <div className="flex items-center justify-between mb-8">
                                    <button
                                        type="button"
                                        onClick={() => setRole(null)}
                                        className="text-indigo-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                                    >
                                        ← Change Role
                                    </button>
                                    <span className="px-3 py-1 glass rounded-lg border border-white/10 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                        {role === 'student' ? 'Student Portal' : 'Coordinator Portal'}
                                    </span>
                                </div>

                                {isSignUp && (
                                    <>
                                        <div>
                                            <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 px-1 text-left">Full Name</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="John Doe"
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all text-sm font-medium"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 px-1 text-left">College ID</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="U-2024-X89"
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all text-sm font-medium"
                                            />
                                        </div>
                                    </>
                                )}

                                <div>
                                    <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 px-1 text-left">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="name@college.edu"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all text-sm font-medium"
                                    />
                                </div>

                                <div>
                                    <label className="block text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-2 px-1 text-left">Password</label>
                                    <input
                                        type="password"
                                        required
                                        placeholder="••••••••"
                                        className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/50 transition-all text-sm font-medium"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl text-white font-black uppercase tracking-widest text-xs shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all"
                                >
                                    {isSignUp ? 'Create Account' : 'Initialize Session'}
                                </button>

                                <p className="text-center text-slate-500 text-xs font-medium mt-8">
                                    {isSignUp ? 'Already have an account?' : "Don't have an account yet?"}{' '}
                                    <button
                                        type="button"
                                        onClick={() => setIsSignUp(!isSignUp)}
                                        className="text-indigo-400 font-bold hover:underline"
                                    >
                                        {isSignUp ? 'Login Here' : 'Join Now'}
                                    </button>
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default LoginPage;
