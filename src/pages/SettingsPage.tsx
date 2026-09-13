import React, { useState } from 'react';
import { 
  Settings, 
  Bell, 
  Moon, 
  Shield, 
  CheckCircle2, 
  Save,
  Lock,
  UserCheck
} from 'lucide-react';

const SettingsPage: React.FC = () => {
  const [targetAttendance, setTargetAttendance] = useState(75);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-8 page-transition max-w-4xl pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Settings className="w-8 h-8 text-blue-600" />
            Account & Platform Settings
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Manage preferences, notifications, target thresholds, and privacy.</p>
        </div>
        <button 
          onClick={handleSave}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover text-sm"
        >
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-2xl flex items-center gap-3 animate-modal text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Settings saved successfully!
        </div>
      )}

      {/* Attendance Target Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <UserCheck className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-900">Attendance Target Threshold</h3>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm font-bold">
            <span className="text-slate-600">Target Attendance %</span>
            <span className="text-blue-600">{targetAttendance}%</span>
          </div>
          <input 
            type="range"
            min="50"
            max="95"
            value={targetAttendance}
            onChange={e => setTargetAttendance(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>
      </div>

      {/* Notifications Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex items-center gap-3">
          <Bell className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-900">Notification Preferences</h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900 text-sm">Email Reminders</p>
              <p className="text-xs text-slate-500 font-medium">Receive weekly exam and assignment summary reports.</p>
            </div>
            <button 
              onClick={() => setEmailAlerts(!emailAlerts)}
              className={`w-12 h-6 rounded-full transition-colors p-1 ${emailAlerts ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${emailAlerts ? 'translate-x-6' : ''}`} />
            </button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
            <div>
              <p className="font-bold text-slate-900 text-sm">Attendance Warning Alerts</p>
              <p className="text-xs text-slate-500 font-medium">Get notified when subject attendance drops below target.</p>
            </div>
            <button 
              onClick={() => setPushAlerts(!pushAlerts)}
              className={`w-12 h-6 rounded-full transition-colors p-1 ${pushAlerts ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${pushAlerts ? 'translate-x-6' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Security & Theme Settings */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <Shield className="w-6 h-6 text-blue-600" />
          <h3 className="text-lg font-bold text-slate-900">Security & Privacy</h3>
        </div>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          Your account data is secured with Supabase Auth row-level security.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
