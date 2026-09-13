import React, { useState } from 'react';
import { 
  ClipboardList, 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  FileText, 
  Trash2, 
  X,
  Sparkles,
  UploadCloud
} from 'lucide-react';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  daysLeft: number;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
  description: string;
}

const AssignmentsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'graded'>('all');
  const [search, setSearch] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      title: 'Lab Report 4: Operational Amplifiers',
      subject: 'Digital Electronics',
      dueDate: '2026-09-18',
      daysLeft: 3,
      status: 'pending',
      description: 'Design and analyze inverting and non-inverting op-amp circuits with frequency response plot.'
    },
    {
      id: '2',
      title: 'Assignment 2: State Space Analysis',
      subject: 'Control Systems',
      dueDate: '2026-09-22',
      daysLeft: 7,
      status: 'pending',
      description: 'Solve problems 4.1 to 4.12 regarding controllability and observability matrices.'
    },
    {
      id: '3',
      title: 'Mini Project: Web Scraper in Python',
      subject: 'Python Programming',
      dueDate: '2026-09-10',
      daysLeft: 0,
      status: 'submitted',
      grade: 'Pending Review',
      description: 'Build a multi-threaded scraper using BeautifulSoup and Requests with CSV output export.'
    },
    {
      id: '4',
      title: 'Problem Set 3: Fourier Transforms',
      subject: 'Math III',
      dueDate: '2026-09-05',
      daysLeft: 0,
      status: 'graded',
      grade: '95 / 100 (A+)',
      description: 'Calculate continuous and discrete fourier transforms for periodic wave signals.'
    }
  ]);

  const [newAssignment, setNewAssignment] = useState({
    title: '',
    subject: 'Digital Electronics',
    dueDate: '',
    description: ''
  });

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAssignment.title || !newAssignment.dueDate) return;

    const createdDate = new Date(newAssignment.dueDate);
    const today = new Date();
    const diffTime = createdDate.getTime() - today.getTime();
    const daysLeft = Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const created: Assignment = {
      id: `assign_${Date.now()}`,
      title: newAssignment.title,
      subject: newAssignment.subject,
      dueDate: newAssignment.dueDate,
      daysLeft,
      status: 'pending',
      description: newAssignment.description || 'No additional instructions provided.'
    };

    setAssignments([created, ...assignments]);
    setIsAddModalOpen(false);
    setNewAssignment({ title: '', subject: 'Digital Electronics', dueDate: '', description: '' });
  };

  const toggleStatus = (id: string) => {
    setAssignments(assignments.map(a => {
      if (a.id === id) {
        const nextStatus = a.status === 'pending' ? 'submitted' : a.status === 'submitted' ? 'graded' : 'pending';
        return { ...a, status: nextStatus, grade: nextStatus === 'graded' ? '90 / 100' : undefined };
      }
      return a;
    }));
  };

  const deleteAssignment = (id: string) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const filtered = assignments.filter(a => {
    const matchesFilter = filter === 'all' || a.status === filter;
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.subject.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <ClipboardList className="w-8 h-8 text-blue-600" />
            Assignments & Submissions
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Keep track of upcoming deadlines, lab reports, and graded coursework.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover"
        >
          <Plus className="w-5 h-5" />
          Add Assignment
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex gap-1 w-full sm:w-auto overflow-x-auto scrollbar-hide">
          {(['all', 'pending', 'submitted', 'graded'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all ${
                filter === tab 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab} ({tab === 'all' ? assignments.length : assignments.filter(a => a.status === tab).length})
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search assignments..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(assignment => (
          <div key={assignment.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group">
            <div className="p-6">
              <div className="flex items-start justify-between gap-2 mb-4">
                <span className="text-xs font-black uppercase tracking-widest px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600">
                  {assignment.subject}
                </span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
                  assignment.status === 'pending' ? 'bg-amber-50 text-amber-600 border-amber-200' :
                  assignment.status === 'submitted' ? 'bg-blue-50 text-blue-600 border-blue-200' :
                  'bg-emerald-50 text-emerald-600 border-emerald-200'
                }`}>
                  {assignment.status.toUpperCase()}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2">
                {assignment.title}
              </h3>
              <p className="text-sm text-slate-500 font-medium line-clamp-2 mb-4">
                {assignment.description}
              </p>
              
              {assignment.grade && (
                <div className="mb-4 bg-emerald-50 border border-emerald-100 p-3 rounded-xl flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span>Grade Status</span>
                  <span>{assignment.grade}</span>
                </div>
              )}

              <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  Due: {assignment.dueDate}
                </span>
                {assignment.status === 'pending' && (
                  <span className="flex items-center gap-1 text-rose-500 font-bold">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {assignment.daysLeft === 0 ? 'Due Today!' : `${assignment.daysLeft} days left`}
                  </span>
                )}
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
              <button 
                onClick={() => toggleStatus(assignment.id)}
                className="text-xs font-bold text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-2"
              >
                <CheckCircle2 className={`w-4 h-4 ${assignment.status !== 'pending' ? 'text-emerald-500' : 'text-slate-300'}`} />
                Toggle Status
              </button>

              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setSelectedAssignment(assignment)}
                  className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-50 transition-all"
                >
                  Details
                </button>
                <button 
                  onClick={() => deleteAssignment(assignment.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 overflow-hidden animate-modal">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">New Assignment</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateAssignment} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Assignment Title</label>
                <input 
                  required 
                  type="text"
                  placeholder="e.g. Lab Report 5"
                  value={newAssignment.title}
                  onChange={e => setNewAssignment({...newAssignment, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
                  <select 
                    value={newAssignment.subject}
                    onChange={e => setNewAssignment({...newAssignment, subject: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  >
                    <option>Digital Electronics</option>
                    <option>Control Systems</option>
                    <option>Python Programming</option>
                    <option>Math III</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Due Date</label>
                  <input 
                    required 
                    type="date"
                    value={newAssignment.dueDate}
                    onChange={e => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Instructions / Description</label>
                <textarea 
                  rows={3}
                  placeholder="Write assignment instructions or notes..."
                  value={newAssignment.description}
                  onChange={e => setNewAssignment({...newAssignment, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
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
                  Save Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedAssignment(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-6 animate-modal">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg">
                  {selectedAssignment.subject}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{selectedAssignment.title}</h3>
              </div>
              <button onClick={() => setSelectedAssignment(null)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {selectedAssignment.description}
            </p>

            <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-2xl flex items-center justify-between text-xs font-bold text-blue-800">
              <span className="flex items-center gap-2"><UploadCloud className="w-4 h-4" /> Submission Portal</span>
              <span>Ready for Upload</span>
            </div>

            <button 
              onClick={() => { toggleStatus(selectedAssignment.id); setSelectedAssignment(null); }}
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark as Submitted
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentsPage;
