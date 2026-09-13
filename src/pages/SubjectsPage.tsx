import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Subject } from '../types';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  BookOpen, 
  User, 
  Hash, 
  Trash2,
  Edit2,
  X,
  FileText,
  CheckCircle2
} from 'lucide-react';

const DEFAULT_SUBJECTS: Subject[] = [
  {
    id: 'sub_1',
    user_id: 'mock-user-123',
    name: 'Digital Electronics',
    code: 'EC-301',
    credits: 4,
    faculty: 'Dr. Sarah Jenkins',
    semester: 5,
    color: '#3B82F6',
    created_at: new Date().toISOString()
  },
  {
    id: 'sub_2',
    user_id: 'mock-user-123',
    name: 'Control Systems',
    code: 'EE-402',
    credits: 4,
    faculty: 'Prof. Robert Lang',
    semester: 5,
    color: '#10B981',
    created_at: new Date().toISOString()
  },
  {
    id: 'sub_3',
    user_id: 'mock-user-123',
    name: 'Python Programming',
    code: 'CS-205',
    credits: 3,
    faculty: 'Dr. Amit Sharma',
    semester: 5,
    color: '#8B5CF6',
    created_at: new Date().toISOString()
  },
  {
    id: 'sub_4',
    user_id: 'mock-user-123',
    name: 'Engineering Mathematics III',
    code: 'MA-301',
    credits: 4,
    faculty: 'Prof. Elena Rostova',
    semester: 5,
    color: '#F59E0B',
    created_at: new Date().toISOString()
  }
];

const SubjectsPage: React.FC = () => {
  const { profile } = useAuth();
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);
  
  const [newSubject, setNewSubject] = useState({
    name: '',
    code: '',
    credits: 3,
    faculty: '',
    semester: profile?.semester || 5,
    color: '#3B82F6'
  });

  useEffect(() => {
    fetchSubjects();
  }, [profile]);

  async function fetchSubjects() {
    if (!profile) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('subjects')
      .select('*');

    if (!error && data && data.length > 0) {
      setSubjects(data);
    } else {
      setSubjects(DEFAULT_SUBJECTS);
    }
    setLoading(false);
  }

  async function handleAddSubject(e: React.FormEvent) {
    e.preventDefault();
    if (!newSubject.name.trim()) return;

    const created: Subject = {
      id: `sub_${Date.now()}`,
      user_id: profile?.id || 'mock-user-123',
      name: newSubject.name.trim(),
      code: newSubject.code.trim() || 'SUB-101',
      credits: newSubject.credits,
      faculty: newSubject.faculty.trim() || 'Dr. Faculty',
      semester: newSubject.semester,
      color: newSubject.color,
      created_at: new Date().toISOString()
    };

    setSubjects([created, ...subjects]);
    setIsAddModalOpen(false);
    setNewSubject({
      name: '',
      code: '',
      credits: 3,
      faculty: '',
      semester: profile?.semester || 5,
      color: '#3B82F6'
    });
  }

  async function handleEditSubject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingSubject) return;

    setSubjects(subjects.map(s => s.id === editingSubject.id ? editingSubject : s));
    setEditingSubject(null);
  }

  async function deleteSubject(id: string) {
    setSubjects(subjects.filter(s => s.id !== id));
  }

  const filteredSubjects = subjects.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            Subject Management
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Manage your coursework, faculty info, and unit progress.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover"
        >
          <Plus className="w-5 h-5" />
          Add Subject
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search subjects by name or code..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none outline-none text-slate-900 font-medium placeholder:text-slate-400 text-sm"
          />
        </div>
      </div>

      {/* Subjects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4 animate-pulse">
              <div className="h-6 w-3/4 bg-slate-100 rounded"></div>
              <div className="h-4 w-1/2 bg-slate-50 rounded"></div>
            </div>
          ))}
        </div>
      ) : filteredSubjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((subject) => (
            <div 
              key={subject.id} 
              className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-2 w-full" style={{ backgroundColor: subject.color }}></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {subject.name}
                      </h3>
                      <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                        {subject.code || 'NO CODE'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => setEditingSubject(subject)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteSubject(subject.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-slate-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                      <User className="w-4 h-4 text-slate-400" />
                      {subject.faculty || 'Unassigned Faculty'}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-500 font-medium">
                      <Hash className="w-4 h-4 text-slate-400" />
                      {subject.credits} Credits • Sem {subject.semester}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                      <span>Course Progress</span>
                      <span>68%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ width: '68%', backgroundColor: subject.color }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button 
                  onClick={() => setSelectedSubject(subject)}
                  className="w-full py-2.5 bg-slate-50 text-blue-600 rounded-xl font-bold text-xs hover:bg-blue-50 transition-colors flex items-center justify-center gap-1"
                >
                  View Details & Notes <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center">
          <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No subjects found</h3>
          <p className="text-slate-500 max-w-xs mx-auto mb-8">Add a new subject to manage your coursework.</p>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
          >
            Add Subject
          </button>
        </div>
      )}

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 overflow-hidden animate-modal">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Add New Subject</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddSubject} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject Name</label>
                <input 
                  required 
                  type="text"
                  placeholder="e.g. Data Structures"
                  value={newSubject.name}
                  onChange={e => setNewSubject({...newSubject, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject Code</label>
                  <input 
                    type="text"
                    placeholder="CS-201"
                    value={newSubject.code}
                    onChange={e => setNewSubject({...newSubject, code: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Credits</label>
                  <input 
                    type="number"
                    value={newSubject.credits}
                    onChange={e => setNewSubject({...newSubject, credits: parseInt(e.target.value) || 3})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Faculty Name</label>
                <input 
                  type="text"
                  placeholder="Dr. Smith"
                  value={newSubject.faculty}
                  onChange={e => setNewSubject({...newSubject, faculty: e.target.value})}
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
                  Save Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setEditingSubject(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 overflow-hidden animate-modal">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Edit Subject</h2>
              <button onClick={() => setEditingSubject(null)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleEditSubject} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subject Name</label>
                <input 
                  required 
                  type="text"
                  value={editingSubject.name}
                  onChange={e => setEditingSubject({...editingSubject, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Subject Code</label>
                  <input 
                    type="text"
                    value={editingSubject.code}
                    onChange={e => setEditingSubject({...editingSubject, code: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Faculty</label>
                  <input 
                    type="text"
                    value={editingSubject.faculty || ''}
                    onChange={e => setEditingSubject({...editingSubject, faculty: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setEditingSubject(null)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-md shadow-blue-200"
                >
                  Update Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details View Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedSubject(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-6 animate-modal">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                  {selectedSubject.code}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{selectedSubject.name}</h3>
              </div>
              <button onClick={() => setSelectedSubject(null)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl space-y-2 text-xs font-semibold text-slate-600 border border-slate-100">
              <div className="flex justify-between">
                <span className="text-slate-400">Faculty Instructor:</span>
                <span className="font-bold text-slate-900">{selectedSubject.faculty || 'Unassigned'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Credits:</span>
                <span className="font-bold text-slate-900">{selectedSubject.credits} Credits</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Semester:</span>
                <span className="font-bold text-slate-900">Semester {selectedSubject.semester}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Syllabus Unit Overview</h4>
              {['Unit 1: Fundamentals & Basics', 'Unit 2: Core Concepts', 'Unit 3: Advanced Applications', 'Unit 4: Lab & Case Studies'].map((u, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl text-xs font-medium text-slate-700 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  {u}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectsPage;
