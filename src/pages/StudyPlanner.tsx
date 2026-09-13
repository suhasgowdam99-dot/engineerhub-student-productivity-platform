import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Plus,
  Zap,
  CheckCircle2,
  Trash2,
  X,
  Sparkles
} from 'lucide-react';
import { format, addDays, startOfToday } from 'date-fns';

interface Task {
  id: string;
  time: string;
  duration: string;
  subject: string;
  topic: string;
  completed: boolean;
  priority: 'high' | 'medium' | 'low';
}

const StudyPlanner: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(startOfToday());
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [generating, setGenerating] = useState(false);

  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', time: '18:00', duration: '45 min', subject: 'Digital Electronics', topic: 'Unit 2: Boolean Algebra & K-Maps', completed: false, priority: 'high' },
    { id: '2', time: '19:00', duration: '30 min', subject: 'Python', topic: 'Arrays and Strings LeetCode Practice', completed: true, priority: 'medium' },
    { id: '3', time: '20:00', duration: '40 min', subject: 'Control Systems', topic: 'State Space Analysis Revision', completed: false, priority: 'high' }
  ]);

  const [newTask, setNewTask] = useState({
    time: '17:00',
    duration: '45 min',
    subject: 'Digital Electronics',
    topic: '',
    priority: 'medium' as const
  });

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleGenerateAIPlan = () => {
    setGenerating(true);
    setTimeout(() => {
      const generated: Task[] = [
        { id: `gen_${Date.now()}_1`, time: '09:00 AM', duration: '50 min', subject: 'Math III', topic: 'Fourier Series & Partial Differential Equations', completed: false, priority: 'high' },
        { id: `gen_${Date.now()}_2`, time: '11:00 AM', duration: '40 min', subject: 'Control Systems', topic: 'Bode Plots & Nyquist Stability Criterion', completed: false, priority: 'high' },
        { id: `gen_${Date.now()}_3`, time: '04:00 PM', duration: '60 min', subject: 'Python', topic: 'Object Oriented Programming & File Handling', completed: false, priority: 'medium' }
      ];
      setTasks([...generated, ...tasks]);
      setGenerating(false);
    }, 1200);
  };

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.topic.trim()) return;

    const created: Task = {
      id: `task_${Date.now()}`,
      time: newTask.time,
      duration: newTask.duration,
      subject: newTask.subject,
      topic: newTask.topic.trim(),
      completed: false,
      priority: newTask.priority
    };

    setTasks([created, ...tasks]);
    setIsAddModalOpen(false);
    setNewTask({ time: '17:00', duration: '45 min', subject: 'Digital Electronics', topic: '', priority: 'medium' });
  };

  const nextDay = () => setSelectedDate(addDays(selectedDate, 1));
  const prevDay = () => setSelectedDate(addDays(selectedDate, -1));

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Calendar className="w-8 h-8 text-blue-600" />
            Study Planner & AI Schedule
          </h1>
          <p className="text-slate-500 mt-1 font-medium">AI-powered scheduling for your academic goals and exams.</p>
        </div>
        <button 
          onClick={handleGenerateAIPlan}
          disabled={generating}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover disabled:opacity-50 text-sm"
        >
          <Sparkles className="w-5 h-5" />
          {generating ? 'Generating AI Schedule...' : 'Generate AI Plan'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Select Date
              </h2>
              <div className="flex gap-1">
                <button onClick={prevDay} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button onClick={nextDay} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="space-y-2">
              {[0, 1, 2, 3, 4, 5, 6].map(offset => {
                const date = addDays(startOfToday(), offset);
                const isSelected = format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
                return (
                  <button
                    key={offset}
                    onClick={() => setSelectedDate(date)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all ${
                      isSelected 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center font-black ${isSelected ? 'bg-white/20' : 'bg-white'}`}>
                        <span className="text-[10px] uppercase opacity-60">{format(date, 'EEE')}</span>
                        <span className="text-sm">{format(date, 'd')}</span>
                      </div>
                      <span className="text-sm font-bold">{format(date, 'MMMM')}</span>
                    </div>
                    {offset === 0 && !isSelected && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Schedule Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{format(selectedDate, 'EEEE, MMMM do')}</h2>
                <p className="text-sm text-slate-500 font-medium">Daily Study Schedule</p>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="p-3 bg-white border border-slate-200 rounded-2xl text-blue-600 hover:bg-slate-50 shadow-sm transition-all glow-hover"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-0">
              {tasks.length > 0 ? (
                <div className="divide-y divide-slate-50">
                  {tasks.map(task => (
                    <div key={task.id} className={`p-6 flex items-start gap-6 transition-all ${task.completed ? 'opacity-50' : ''}`}>
                      <div className="text-center min-w-[60px] pt-1">
                        <p className="text-lg font-black text-slate-900 tracking-tight">{task.time}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{task.duration}</p>
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded">
                                {task.subject}
                              </span>
                              {task.priority === 'high' && (
                                <span className="bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded flex items-center gap-1">
                                  <Zap className="w-2.5 h-2.5" /> Priority
                                </span>
                              )}
                            </div>
                            <h4 className={`text-lg font-bold text-slate-900 ${task.completed ? 'line-through' : ''}`}>
                              {task.topic}
                            </h4>
                          </div>
                          
                          <div className="flex items-center gap-1">
                            <button 
                              onClick={() => toggleTask(task.id)}
                              className={`p-2 rounded-xl transition-all ${
                                task.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400 hover:text-blue-600'
                              }`}
                            >
                              <CheckCircle2 className="w-6 h-6" />
                            </button>
                            <button 
                              onClick={() => deleteTask(task.id)}
                              className="p-2 text-slate-300 hover:text-rose-600 rounded-xl transition-all"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-20 text-center text-slate-400">
                  No tasks scheduled for this day.
                </div>
              )}
            </div>
            
            <div className="p-6 bg-slate-50/50 text-center">
              <button 
                onClick={() => setIsAddModalOpen(true)}
                className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-widest"
              >
                + Add Session for today
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Session Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-4 animate-modal">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-xl font-bold text-slate-900">Add Study Session</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSession} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Study Topic</label>
                <input 
                  required
                  type="text"
                  placeholder="e.g. Unit 3 State Space Analysis"
                  value={newTask.topic}
                  onChange={e => setNewTask({...newTask, topic: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <select 
                    value={newTask.subject}
                    onChange={e => setNewTask({...newTask, subject: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option>Digital Electronics</option>
                    <option>Control Systems</option>
                    <option>Python</option>
                    <option>Math III</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Start Time</label>
                  <input 
                    type="text"
                    value={newTask.time}
                    onChange={e => setNewTask({...newTask, time: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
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
                  Save Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyPlanner;
