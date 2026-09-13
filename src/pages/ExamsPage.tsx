import React, { useState } from 'react';
import { 
  GraduationCap, 
  Plus, 
  Clock, 
  Target, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle,
  X,
  Trash2,
  Trophy
} from 'lucide-react';

interface Exam {
  id: string;
  subject: string;
  examType: 'Mid-Sem' | 'End-Sem' | 'Quiz' | 'Practical';
  date: string;
  time: string;
  venue: string;
  targetMarks: number;
  syllabusCoverage: number;
}

const ExamsPage: React.FC = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [exams, setExams] = useState<Exam[]>([
    {
      id: '1',
      subject: 'Digital Electronics',
      examType: 'Mid-Sem',
      date: '2026-09-24',
      time: '10:00 AM',
      venue: 'Hall A - Room 302',
      targetMarks: 85,
      syllabusCoverage: 75
    },
    {
      id: '2',
      subject: 'Control Systems',
      examType: 'Mid-Sem',
      date: '2026-09-26',
      time: '02:00 PM',
      venue: 'Hall B - Room 104',
      targetMarks: 90,
      syllabusCoverage: 60
    },
    {
      id: '3',
      subject: 'Python Programming Lab',
      examType: 'Practical',
      date: '2026-10-02',
      time: '09:00 AM',
      venue: 'Computer Lab 2',
      targetMarks: 95,
      syllabusCoverage: 90
    }
  ]);

  const [newExam, setNewExam] = useState({
    subject: 'Digital Electronics',
    examType: 'Mid-Sem' as const,
    date: '',
    time: '10:00 AM',
    venue: 'Hall A',
    targetMarks: 85,
    syllabusCoverage: 50
  });

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExam.date) return;

    const created: Exam = {
      id: `exam_${Date.now()}`,
      ...newExam
    };

    setExams([...exams, created]);
    setIsAddModalOpen(false);
    setNewExam({
      subject: 'Digital Electronics',
      examType: 'Mid-Sem',
      date: '',
      time: '10:00 AM',
      venue: 'Hall A',
      targetMarks: 85,
      syllabusCoverage: 50
    });
  };

  const deleteExam = (id: string) => {
    setExams(exams.filter(e => e.id !== id));
  };

  const updateCoverage = (id: string, delta: number) => {
    setExams(exams.map(e => {
      if (e.id === id) {
        const next = Math.min(100, Math.max(0, e.syllabusCoverage + delta));
        return { ...e, syllabusCoverage: next };
      }
      return e;
    }));
  };

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-blue-600" />
            Exams & Mid-Sems
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Track exam schedules, target marks, and syllabus preparation.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover"
        >
          <Plus className="w-5 h-5" />
          Schedule Exam
        </button>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">{exams.length}</p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Upcoming Exams</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-600">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">
              {Math.round(exams.reduce((acc, e) => acc + e.targetMarks, 0) / (exams.length || 1))}%
            </p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg Target Score</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="bg-purple-50 p-4 rounded-2xl text-purple-600">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-bold text-slate-900">
              {Math.round(exams.reduce((acc, e) => acc + e.syllabusCoverage, 0) / (exams.length || 1))}%
            </p>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg Preparation</p>
          </div>
        </div>
      </div>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exams.map(exam => {
          const daysLeft = Math.max(0, Math.ceil((new Date(exam.date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
          return (
            <div key={exam.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md">
                      {exam.examType}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2 group-hover:text-blue-600 transition-colors">
                      {exam.subject}
                    </h3>
                  </div>
                  <button onClick={() => deleteExam(exam.id)} className="p-1.5 text-slate-300 hover:text-rose-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl space-y-2 text-xs font-semibold text-slate-600 border border-slate-100">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Date & Time:</span>
                    <span className="font-bold text-slate-900">{exam.date} • {exam.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Venue:</span>
                    <span className="font-bold text-slate-900">{exam.venue}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-slate-500">Syllabus Prepared</span>
                    <span className="text-blue-600">{exam.syllabusCoverage}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-500"
                      style={{ width: `${exam.syllabusCoverage}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => updateCoverage(exam.id, -10)}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-xs font-bold hover:bg-slate-100"
                  >
                    -
                  </button>
                  <button 
                    onClick={() => updateCoverage(exam.id, 10)}
                    className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-xs font-bold hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Countdown</p>
                  <p className="text-sm font-black text-rose-600">{daysLeft === 0 ? 'Today!' : `${daysLeft} days`}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 overflow-hidden animate-modal">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Schedule Exam</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddExam} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <input 
                    required 
                    type="text"
                    placeholder="e.g. Signal Processing"
                    value={newExam.subject}
                    onChange={e => setNewExam({...newExam, subject: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Exam Type</label>
                  <select 
                    value={newExam.examType}
                    onChange={e => setNewExam({...newExam, examType: e.target.value as any})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  >
                    <option>Mid-Sem</option>
                    <option>End-Sem</option>
                    <option>Quiz</option>
                    <option>Practical</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date</label>
                  <input 
                    required 
                    type="date"
                    value={newExam.date}
                    onChange={e => setNewExam({...newExam, date: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Time & Venue</label>
                  <input 
                    type="text"
                    placeholder="10:00 AM • Hall B"
                    value={newExam.venue}
                    onChange={e => setNewExam({...newExam, venue: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-md shadow-blue-200"
                >
                  Save Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamsPage;
