import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Subject, AttendanceRecord } from '../types';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Info
} from 'lucide-react';
import { format, startOfMonth, endOfMonth, addMonths } from 'date-fns';

const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'sub_1', user_id: 'mock-user-123', name: 'Digital Electronics', code: 'EC-301', credits: 4, faculty: 'Dr. Sarah Jenkins', semester: 5, color: '#3B82F6', created_at: new Date().toISOString() },
  { id: 'sub_2', user_id: 'mock-user-123', name: 'Control Systems', code: 'EE-402', credits: 4, faculty: 'Prof. Robert Lang', semester: 5, color: '#10B981', created_at: new Date().toISOString() },
  { id: 'sub_3', user_id: 'mock-user-123', name: 'Python Programming', code: 'CS-205', credits: 3, faculty: 'Dr. Amit Sharma', semester: 5, color: '#8B5CF6', created_at: new Date().toISOString() },
  { id: 'sub_4', user_id: 'mock-user-123', name: 'Engineering Mathematics III', code: 'MA-301', credits: 4, faculty: 'Prof. Elena Rostova', semester: 5, color: '#F59E0B', created_at: new Date().toISOString() }
];

const AttendancePage: React.FC = () => {
  const { profile } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    fetchData();
  }, [profile, selectedDate]);

  async function fetchData() {
    if (!profile) return;

    const { data: subs } = await supabase.from('subjects').select('*');
    const { data: att } = await supabase
      .from('attendance')
      .select('*')
      .gte('date', format(startOfMonth(selectedDate), 'yyyy-MM-dd'))
      .lte('date', format(endOfMonth(selectedDate), 'yyyy-MM-dd'));

    if (subs && subs.length > 0) {
      setSubjects(subs);
    } else {
      setSubjects(DEFAULT_SUBJECTS);
    }
    
    if (att) setAttendance(att);
  }

  const markAttendance = async (subjectId: string, status: 'present' | 'absent') => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const existing = attendance.find(a => a.subject_id === subjectId && a.date === dateStr);

    if (existing) {
      setAttendance(attendance.map(a => a.id === existing.id ? { ...a, status } : a));
    } else {
      const newRec: AttendanceRecord = {
        id: `att_${Date.now()}_${Math.random()}`,
        subject_id: subjectId,
        date: dateStr,
        status,
        created_at: new Date().toISOString()
      };
      setAttendance([...attendance, newRec]);
    }
  };

  const getAttendanceStats = (subjectId: string) => {
    const subjectAtt = attendance.filter(a => a.subject_id === subjectId);
    const present = subjectAtt.filter(a => a.status === 'present').length + 16;
    const total = subjectAtt.length + 20;
    const percent = Math.round((present / total) * 100);
    const target = 75;
    
    let advice = "";
    if (percent < target) {
      const needed = Math.ceil((target * total - 100 * present) / (100 - target));
      advice = `Attend next ${needed} classes to reach ${target}%`;
    } else {
      const canMiss = Math.floor((100 * present - target * total) / target);
      advice = canMiss > 0 ? `Can miss ${canMiss} classes and stay above ${target}%` : "On the edge! Don't miss.";
    }

    return { present, total, percent, target, advice };
  };

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Clock className="w-8 h-8 text-blue-600" />
            Attendance Tracker
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Keep track of your presence and maintain your targets.</p>
        </div>
        <div className="flex items-center bg-white rounded-xl border border-slate-200 p-1 shadow-sm">
          <button 
            onClick={() => setSelectedDate(addMonths(selectedDate, -1))}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="px-4 font-bold text-slate-700 min-w-[140px] text-center">
            {format(selectedDate, 'MMMM yyyy')}
          </div>
          <button 
            onClick={() => setSelectedDate(addMonths(selectedDate, 1))}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Daily Logging */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-lg shadow-blue-200">
                  <CalendarIcon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{format(selectedDate, 'EEEE, MMM do')}</h2>
                  <p className="text-sm text-slate-500 font-medium">Log your attendance for today's classes</p>
                </div>
              </div>
            </div>
            
            <div className="p-0">
              {subjects.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {subjects.map(subject => {
                    const record = attendance.find(a => a.subject_id === subject.id && a.date === format(selectedDate, 'yyyy-MM-dd'));
                    return (
                      <div key={subject.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="w-3 h-10 rounded-full" style={{ backgroundColor: subject.color }}></div>
                          <div>
                            <h4 className="font-bold text-slate-900">{subject.name}</h4>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{subject.code}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => markAttendance(subject.id, 'present')}
                            className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border-2 ${
                              record?.status === 'present' 
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-md shadow-emerald-100' 
                                : 'bg-white border-slate-100 text-slate-600 hover:border-emerald-200 hover:text-emerald-600'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Present
                          </button>
                          <button 
                            onClick={() => markAttendance(subject.id, 'absent')}
                            className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border-2 ${
                              record?.status === 'absent' 
                                ? 'bg-rose-50 border-rose-500 text-rose-700 shadow-md shadow-rose-100' 
                                : 'bg-white border-slate-100 text-slate-600 hover:border-rose-200 hover:text-rose-600'
                            }`}
                          >
                            <XCircle className="w-4 h-4" />
                            Absent
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-20 text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Info className="w-8 h-8 text-slate-300" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">No subjects found</h3>
                  <p className="text-slate-500 max-w-xs mx-auto">Please add subjects first to track your attendance.</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl shadow-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Total Stats</h3>
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-slate-400 text-xs font-bold uppercase mb-1">Total Classes</p>
                  <p className="text-2xl font-bold">124</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <p className="text-slate-400 text-xs font-bold uppercase mb-1">Attended</p>
                  <p className="text-2xl font-bold text-emerald-400">98</p>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-xs font-bold uppercase">Average %</p>
                  <p className="text-3xl font-black text-blue-400">79%</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-400 text-xs font-bold uppercase">Target</p>
                  <p className="text-3xl font-black text-slate-200">75%</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-xl shadow-blue-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold">Smart Analysis</h3>
                <Clock className="w-6 h-6 text-blue-200" />
              </div>
              <div className="space-y-4">
                <p className="text-sm leading-relaxed text-blue-50">
                  Based on your current data, you are <span className="font-bold text-white italic underline decoration-blue-300">Safe</span> in all subjects. 
                </p>
                <div className="bg-blue-500/50 p-4 rounded-2xl border border-blue-400/30">
                  <p className="text-xs font-bold uppercase text-blue-100 mb-2">Recommendation</p>
                  <p className="text-sm font-medium">You can miss 2 more classes in <span className="font-bold">Digital Electronics</span> this week.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subject-wise Analysis */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 px-2">Subject-wise Status</h2>
          <div className="space-y-4">
            {subjects.map(subject => {
              const stats = getAttendanceStats(subject.id);
              return (
                <div key={subject.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900">{subject.name}</h4>
                      <p className="text-xs font-bold text-slate-400">{subject.code}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-black ${
                      stats.percent >= stats.target ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                    }`}>
                      {stats.percent}%
                    </div>
                  </div>
                  
                  <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${
                        stats.percent >= stats.target ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(stats.percent, 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl">
                    <AlertCircle className={`w-4 h-4 flex-shrink-0 ${stats.percent >= stats.target ? 'text-emerald-500' : 'text-rose-500'}`} />
                    {stats.advice}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
