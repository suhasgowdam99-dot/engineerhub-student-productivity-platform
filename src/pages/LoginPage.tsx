import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { 
  GraduationCap, 
  Mail, 
  Lock, 
  Loader2, 
  AlertCircle, 
  Eye, 
  EyeOff, 
  Sparkles, 
  CheckCircle2,
  ArrowRight,
  Zap,
  BookOpen,
  Trophy
} from 'lucide-react';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) throw error;
      navigate('/app');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await supabase.auth.signInWithPassword({
        email: 'alex.student@college.edu',
        password: 'demoPassword123!',
      });
      navigate('/app');
    } catch (err) {
      navigate('/app');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden font-sans text-slate-100 relative">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="flex-1 flex max-w-7xl mx-auto w-full my-auto p-4 lg:p-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full bg-slate-900/80 rounded-3xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-2xl">
          
          {/* Left Hero Showcase Panel (Visible on desktop) */}
          <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-blue-900/80 via-slate-900 to-indigo-950/90 p-12 flex-col justify-between relative overflow-hidden border-r border-white/10">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-6 relative z-10">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-black tracking-tight text-white">EngineerHub</span>
              </Link>

              <div className="space-y-4 pt-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" /> Next-Gen Student Platform
                </span>
                <h1 className="text-4xl font-extrabold leading-tight text-white tracking-tight">
                  Welcome back to your <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                    Engineering Workspace.
                  </span>
                </h1>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Track attendance targets, manage capstone projects, run circuit calculators, and generate study plans powered by AI.
                </p>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-4 my-8 relative z-10">
              <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <h4 className="font-bold text-sm text-white">AI Study Planner</h4>
                <p className="text-xs text-slate-400">Personalized exam schedules</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                <Trophy className="w-5 h-5 text-emerald-400" />
                <h4 className="font-bold text-sm text-white">Placement Prep</h4>
                <p className="text-xs text-slate-400">DSA & Core CS Roadmaps</p>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>© 2026 EngineerHub Platform</span>
              <span>v2.5 Release</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center animate-modal">
            <div className="max-w-md w-full mx-auto space-y-8">
              
              <div className="space-y-2 text-center lg:text-left">
                <div className="lg:hidden flex justify-center mb-4">
                  <Link to="/" className="inline-flex items-center gap-2">
                    <div className="bg-blue-600 p-2 rounded-xl">
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-2xl font-bold text-white">EngineerHub</span>
                  </Link>
                </div>
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Sign in to your account</h2>
                <p className="text-sm text-slate-400 font-medium">
                  Don't have an account?{' '}
                  <Link to="/register" className="font-bold text-blue-400 hover:text-blue-300 transition-colors underline decoration-blue-500/30">
                    Create a new account
                  </Link>
                </p>
              </div>

              {/* Demo Login Banner */}
              <div className="bg-blue-600/10 border border-blue-500/20 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-blue-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" /> Quick Demo Mode
                  </p>
                  <p className="text-[11px] text-slate-400">Instant access to full demo workspace</p>
                </div>
                <button 
                  onClick={handleDemoLogin}
                  disabled={loading}
                  className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs transition-all shadow-md shadow-blue-600/30 whitespace-nowrap glow-hover"
                >
                  Quick Demo Login
                </button>
              </div>

              {error && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-400 text-xs font-medium animate-modal">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="email" 
                      required
                      placeholder="alex.student@college.edu"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300">
                      Password
                    </label>
                    <a href="#" className="text-xs font-semibold text-blue-400 hover:text-blue-300">
                      Forgot password?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-12 pr-12 py-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                    <button 
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-sm transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 glow-hover disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      Sign In <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
