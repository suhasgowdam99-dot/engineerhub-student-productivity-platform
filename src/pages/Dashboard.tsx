import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { 
  Trophy, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight,
  Plus,
  BookOpen,
  Calendar,
  Zap,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';

interface Task {
  id: number;
  title: string;
  subject: string;
  duration: string;
  completed: boolean;
}

const Dashboard: React.FC = () => {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

  const [todayTasks, setTodayTasks] = useState<Task[]>([
    { id: 1, title: 'Boolean Algebra Revision', subject: 'Digital Electronics', duration: '45 min', completed: false },
    { id: 2, title: 'Arrays & Strings Practice', subject: 'Python', duration: '30 min', completed: true },
    { id: 3, title: 'Control Systems Unit 2', subject: 'Control Systems', duration: '40 min', completed: false },
    { id: 4, title: 'Lab Experiment 4 Report', subject: 'Digital Electronics', duration: '20 min', completed: false }
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskSubject, setNewTaskSubject] = useState('Digital Electronics');
  const [newTaskDuration, setNewTaskDuration] = useState('30 min');

  const stats = {
    attendance: 78,
    cgpa: 8.42,
    assignments: 4,
    exams: 2,
    streak: 12
  };

  useEffect(() => {
    async function fetchDashboardData() {
      if (!profile) return;
      
      const { data: subjectsData } = await supabase
        .from('subjects')
        .select('*');
      
      if (subjectsData && subjectsData.length > 0) {
        setSubjects(subjectsData);
      } else {
        setSubjects([
          { name: 'Digital Electronics', progress: 68, color: '#3B82F6' },
          { name: 'Control Systems', progress: 45, color: '#10B981' },
          { name: 'Python Programming', progress: 82, color: '#8B5CF6' },
          { name: 'Math III', progress: 30, color: '#F59E0B' }
        ]);
      }
      
      setLoading(false);
    }
    
    fetchDashboardData();
  }, [profile]);

  const toggleTaskCompleted = (id: number) => {
    setTodayTasks(todayTasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const markAllDone = () => {
    setTodayTasks(todayTasks.map(t => ({ ...t, completed: true })));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const created: Task = {
      id: Date.now(),
      title: newTaskTitle.trim(),
      subject: newTaskSubject,
      duration: newTaskDuration,
      completed: false
    };

    setTodayTasks([...todayTasks, created]);
    setNewTaskTitle('');
    setIsAddTaskOpen(false);
  };

  const chartData = [
    { name: 'Mon', hours: 4.5 },
    { name: 'Tue', hours: 5.2 },
    { name: 'Wed', hours: 3.8 },
    { name: 'Thu', hours: 6.5 },
    { name: 'Fri', hours: 4.2 },
    { name: 'Sat', hours: 2.5 },
    { name: 'Sun', hours: 1.5 },
  ];

  if (loading) {
    return <div className="animate-pulse space-y-8">
      <div className="h-8 w-64 bg-slate-200 rounded-lg"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1,2,3,4].map(i => <div key={i} className="h-32 bg-slate-200 rounded-2xl"></div>)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 bg-slate-200 rounded-2xl"></div>
        <div className="h-96 bg-slate-200 rounded-2xl"></div>
      </div>
    </div>;
  }

  return (
    <div className="space-y-8 page-transition pb-20">
      {/* Welcome Section */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Good evening, {profile?.name?.split(' ')[0] || 'Engineer'}
          </h1>
          <p className="text-slate-500 mt-1 font-medium">
            Here's what you need to focus on today to stay on top of your {profile?.branch || 'engineering'} degree.
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/app/planner')}
            className="bg-white text-slate-700 px-4 py-2 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50 transition-all flex items-center gap-2 text-sm shadow-sm glow-hover"
          >
            <Calendar className="w-4 h-4 text-blue-600" />
            View Schedule
          </button>
          <button 
            onClick={() => setIsAddTaskOpen(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center gap-2 text-sm shadow-lg shadow-blue-200 glow-hover"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Current CGPA', value: stats.cgpa, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50', link: '/app/profile' },
          { label: 'Avg Attendance', value: `${stats.attendance}%`, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50', link: '/app/attendance' },
          { label: 'Pending Tasks', value: todayTasks.filter(t => !t.completed).length, icon: AlertTriangle, color: 'text-rose-600', bg: 'bg-rose-50', link: '/app/assignments' },
          { label: 'Study Streak', value: `${stats.streak} days`, icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50', link: '/app/planner' }
        ].map((metric, i) => (
          <div 
            key={i} 
            onClick={() => navigate(metric.link)}
            className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${metric.bg} p-2.5 rounded-xl group-hover:scale-110 transition-transform`}>
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Metrics</span>
            </div>
            <div>
              <p className="text-3xl font-bold text-slate-900 tracking-tight">{metric.value}</p>
              <p className="text-sm font-medium text-slate-500 mt-1">{metric.label}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Today's Priority */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                Today's Focus
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{todayTasks.filter(t => !t.completed).length} pending</span>
              </h2>
              <button onClick={markAllDone} className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                Mark all done
              </button>
            </div>
            <div className="divide-y divide-slate-50">
              {todayTasks.map((task) => (
                <div key={task.id} className={`p-4 hover:bg-slate-50 transition-colors group flex items-center justify-between ${task.completed ? 'opacity-50' : ''}`}>
                  <div className="flex items-start gap-4">
                    <button 
                      onClick={() => toggleTaskCompleted(task.id)}
                      className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 hover:border-blue-500 hover:bg-blue-50'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 ${task.completed ? 'text-white' : 'text-transparent group-hover:text-blue-300'}`} />
                    </button>
                    <div>
                      <h4 className={`font-bold text-slate-900 group-hover:text-blue-600 transition-colors ${task.completed ? 'line-through' : ''}`}>
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase">{task.subject}</span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {task.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate('/app/planner')}
                    className="p-2 text-slate-300 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="p-4 bg-slate-50 text-center">
              <button 
                onClick={() => navigate('/app/planner')}
                className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors"
              >
                View Full Study Plan
              </button>
            </div>
          </div>

          {/* Academic Progress Chart */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-slate-900">Study Hours Progress</h2>
              <select className="text-sm border-none bg-slate-50 rounded-lg px-3 py-1.5 font-medium text-slate-600 outline-none">
                <option>This Week</option>
                <option>Last Week</option>
              </select>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.hours > 5 ? '#3b82f6' : '#93c5fd'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sidebar Cards */}
        <div className="space-y-6">
          {/* Subject Progress */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Subject Progress</h2>
            <div className="space-y-6">
              {subjects.map((subject, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-700">{subject.name}</span>
                    <span className="text-sm font-bold text-slate-400">{subject.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ 
                        width: `${subject.progress}%`,
                        backgroundColor: subject.color 
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => navigate('/app/subjects')}
              className="w-full mt-8 py-3 bg-slate-50 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
            >
              Manage Subjects <BookOpen className="w-4 h-4 text-blue-600" />
            </button>
          </div>

          {/* Upcoming Section */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl shadow-slate-200">
            <h2 className="text-xl font-bold mb-6">Upcoming Deadlines</h2>
            <div className="space-y-4">
              {[
                { title: 'Digital Electronics Mid-sem', date: 'Sept 24', days: '3 days', color: 'bg-amber-500', link: '/app/exams' },
                { title: 'Python Project Submission', date: 'Sept 28', days: '7 days', color: 'bg-blue-500', link: '/app/projects' },
                { title: 'Math III Quiz', date: 'Oct 02', days: '11 days', color: 'bg-emerald-500', link: '/app/exams' }
              ].map((item, i) => (
                <div 
                  key={i} 
                  onClick={() => navigate(item.link)}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer"
                >
                  <div className={`w-1 mt-1.5 h-8 rounded-full ${item.color}`}></div>
                  <div>
                    <h4 className="font-bold text-sm group-hover:text-blue-400 transition-colors">{item.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{item.date} • {item.days} left</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {isAddTaskOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddTaskOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-4 animate-modal">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-xl font-bold text-slate-900">Add Priority Task</h3>
              <button onClick={() => setIsAddTaskOpen(false)} className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Task Title</label>
                <input 
                  required
                  type="text"
                  placeholder="e.g. Solve Circuit Problems"
                  value={newTaskTitle}
                  onChange={e => setNewTaskTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <select 
                    value={newTaskSubject}
                    onChange={e => setNewTaskSubject(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option>Digital Electronics</option>
                    <option>Control Systems</option>
                    <option>Python</option>
                    <option>Math III</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Duration</label>
                  <input 
                    type="text"
                    value={newTaskDuration}
                    onChange={e => setNewTaskDuration(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsAddTaskOpen(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-md shadow-blue-200"
                >
                  Add Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
