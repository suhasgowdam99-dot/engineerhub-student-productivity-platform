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
  UserCheck,
  Wrench,
  BookOpen
} from 'lucide-react';

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password.trim(),
      });

      if (error) throw error;
      navigate('/onboarding');
    } catch (err: any) {
      setError(err.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = () => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 33;
    if (password.length < 10) return 66;
    return 100;
  };

  return (
    <div className="min-h-screen bg-slate-950 flex overflow-hidden font-sans text-slate-100 relative">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="flex-1 flex max-w-7xl mx-auto w-full my-auto p-4 lg:p-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full bg-slate-900/80 rounded-3xl border border-white/10 shadow-2xl overflow-hidden backdrop-blur-2xl">
          
          {/* Left Hero Showcase Panel */}
          <div className="hidden lg:flex lg:col-span-6 bg-gradient-to-br from-indigo-950/90 via-slate-900 to-blue-950/80 p-12 flex-col justify-between relative overflow-hidden border-r border-white/10">
            <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-6 relative z-10">
              <Link to="/" className="inline-flex items-center gap-3 group">
                <div className="bg-blue-600 p-3 rounded-2xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <span className="text-3xl font-black tracking-tight text-white">EngineerHub</span>
              </Link>

              <div className="space-y-4 pt-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-400/20 text-purple-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" /> 100% Free For Students
                </span>
                <h1 className="text-4xl font-extrabold leading-tight text-white tracking-tight">
                  Join thousands of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-300">
                    engineering students.
                  </span>
                </h1>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Get full access to attendance calculators, DSA coding practice, engineering formulas, ATS resume builder, and placement interview prep.
                </p>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-2 gap-4 my-8 relative z-10">
              <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                <UserCheck className="w-5 h-5 text-blue-400" />
                <h4 className="font-bold text-sm text-white">Attendance Safety</h4>
                <p className="text-xs text-slate-400">Live % target calculations</p>
              </div>
              <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-2">
                <Wrench className="w-5 h-5 text-purple-400" />
                <h4 className="font-bold text-sm text-white">20+ Engineering Tools</h4>
                <p className="text-xs text-slate-400">Circuit & math solvers</p>
              </div>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-slate-400 font-medium">
              <span>© 2026 EngineerHub Platform</span>
              <span>All Branches Supported</span>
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
                <h2 className="text-3xl font-extrabold text-white tracking-tight">Create your account</h2>
                <p className="text-sm text-slate-400 font-medium">
                  Already have an account?{' '}
                  <Link to="/login" className="font-bold text-blue-400 hover:text-blue-300 transition-colors underline decoration-blue-500/30">
                    Sign in
                  </Link>
                </p>
              </div>

              {error && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-3 text-rose-400 text-xs font-medium animate-modal">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p>{error}</p>
                </div>
              )}

              <form onSubmit={handleRegister} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    College Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type="email" 
                      required
                      placeholder="name@college.edu"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-950/60 border border-slate-800 rounded-2xl text-slate-100 placeholder-slate-500 font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="At least 8 characters..."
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

                  {/* Password Strength Indicator */}
                  {password.length > 0 && (
                    <div className="mt-2 space-y-1.5 animate-modal">
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-300 ${
                            getPasswordStrength() < 50 ? 'bg-rose-500' :
                            getPasswordStrength() < 80 ? 'bg-amber-500' :
                            'bg-emerald-500'
                          }`}
                          style={{ width: `${getPasswordStrength()}%` }}
                        ></div>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        Strength: <span className="font-bold text-slate-200">{
                          getPasswordStrength() < 50 ? 'Weak' :
                          getPasswordStrength() < 80 ? 'Medium' :
                          'Strong'
                        }</span>
                      </p>
                    </div>
                  )}
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-sm transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 glow-hover disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Creating account...
                    </>
                  ) : (
                    <>
                      Get Started <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              <div className="pt-4 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-500">
                  By creating an account, you agree to our Terms of Service & Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
