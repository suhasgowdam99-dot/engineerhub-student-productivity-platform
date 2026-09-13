import React, { useState } from 'react';
import { 
  User, 
  School, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  Save, 
  Sparkles,
  Edit3
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const ProfilePage: React.FC = () => {
  const { profile, refreshProfile } = useAuth();

  const [formData, setFormData] = useState({
    name: profile?.name || 'Alex Rivera',
    college: profile?.college || 'IIT Bombay',
    branch: profile?.branch || 'Computer Science Engineering',
    semester: profile?.semester || 5,
    graduation_year: profile?.graduation_year || 2027
  });

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);

    try {
      await supabase.from('profiles').upsert({
        id: profile?.id || 'mock-user-123',
        ...formData
      });
      await refreshProfile();
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 page-transition max-w-4xl pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <User className="w-8 h-8 text-blue-600" />
            Student Profile
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Manage your personal academic information and interests.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-2xl flex items-center gap-3 animate-modal text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Profile updated successfully!
        </div>
      )}

      {/* Header Profile Card */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center gap-6">
        <div className="w-20 h-20 rounded-full bg-blue-600 border-4 border-white/20 flex items-center justify-center text-3xl font-black text-white shadow-lg">
          {formData.name[0]}
        </div>
        <div className="text-center sm:text-left space-y-1">
          <h2 className="text-2xl font-bold">{formData.name}</h2>
          <p className="text-blue-400 font-medium text-sm">{formData.branch} • Semester {formData.semester}</p>
          <p className="text-slate-400 text-xs font-semibold">{formData.college} • Class of {formData.graduation_year}</p>
        </div>
      </div>

      {/* Edit Profile Form */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-blue-600" /> Edit Profile Details
        </h3>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Full Name</label>
              <input 
                type="text"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">College / University</label>
              <input 
                type="text"
                value={formData.college}
                onChange={e => setFormData({...formData, college: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Engineering Branch</label>
              <input 
                type="text"
                value={formData.branch}
                onChange={e => setFormData({...formData, branch: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Current Semester</label>
              <input 
                type="number"
                value={formData.semester}
                onChange={e => setFormData({...formData, semester: parseInt(e.target.value) || 1})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Graduation Year</label>
              <input 
                type="number"
                value={formData.graduation_year}
                onChange={e => setFormData({...formData, graduation_year: parseInt(e.target.value) || 2027})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
              />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              disabled={saving}
              className="py-3 px-8 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-lg shadow-blue-200 flex items-center justify-center gap-2 glow-hover disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
