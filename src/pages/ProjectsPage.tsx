import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Project } from '../types';
import { 
  Plus, 
  FolderKanban, 
  Globe, 
  ExternalLink, 
  CheckCircle2, 
  MoreVertical,
  Code,
  Layers,
  Search,
  X,
  Trash2
} from 'lucide-react';

const ProjectsPage: React.FC = () => {
  const { profile } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    objective: '',
    technologies: 'React, Node.js, Python',
    status: 'in-progress' as const,
    progress: 50
  });

  useEffect(() => {
    fetchProjects();
  }, [profile]);

  async function fetchProjects() {
    if (!profile) return;
    
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data && data.length > 0) {
      setProjects(data);
    } else {
      setProjects([
        { 
          id: 'proj_1', 
          user_id: profile?.id || 'mock-user-123', 
          title: 'Smart Traffic Detection AI', 
          description: 'AI-based traffic management system using computer vision & YOLO object detection.', 
          objective: 'Reduce traffic congestion in urban intersections', 
          technologies: ['Python', 'OpenCV', 'TensorFlow', 'Flask'], 
          status: 'in-progress', 
          progress: 65 
        },
        { 
          id: 'proj_2', 
          user_id: profile?.id || 'mock-user-123', 
          title: 'IoT Weather Station', 
          description: 'Distributed sensor network for real-time microclimate weather monitoring.', 
          objective: 'Hyper-local agricultural weather forecasting', 
          technologies: ['ESP32', 'Arduino', 'React', 'Supabase'], 
          status: 'completed', 
          progress: 100 
        }
      ]);
    }
  }

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;

    const created: Project = {
      id: `proj_${Date.now()}`,
      user_id: profile?.id || 'mock-user-123',
      title: newProject.title.trim(),
      description: newProject.description || 'No description provided.',
      objective: newProject.objective || 'Engineering Project',
      technologies: newProject.technologies.split(',').map(t => t.trim()),
      status: newProject.status,
      progress: newProject.progress
    };

    setProjects([created, ...projects]);
    setIsCreateModalOpen(false);
    setNewProject({ title: '', description: '', objective: '', technologies: 'React, Node.js, Python', status: 'in-progress', progress: 50 });
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'in-progress': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'ideation': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <FolderKanban className="w-8 h-8 text-blue-600" />
            Project Management & Portfolio
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Manage and showcase your capstone and personal engineering projects.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover"
        >
          <Plus className="w-5 h-5" />
          Create Project
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search projects by title or tech stack..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-transparent border-none outline-none text-slate-900 font-medium placeholder:text-slate-400 text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col justify-between">
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-900 p-3 rounded-2xl text-white">
                    <FolderKanban className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${getStatusColor(project.status)}`}>
                        {project.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>
                </div>
                <button onClick={() => deleteProject(project.id)} className="p-2 text-slate-300 hover:text-rose-600 rounded-xl transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <p className="text-slate-600 font-medium leading-relaxed text-sm">
                {project.description}
              </p>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                      <Layers className="w-3 h-3" /> Progress
                    </span>
                    <span className="text-xs font-black text-slate-900">{project.progress || 0}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-1000"
                      style={{ width: `${project.progress || 0}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold border border-slate-100 flex items-center gap-1.5">
                      <Code className="w-3 h-3 text-slate-400" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                  <Globe className="w-5 h-5" />
                </a>
              </div>
              <button 
                onClick={() => setSelectedProject(project)}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                View Dashboard <CheckCircle2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        
        {/* Add Project Button Card */}
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-center group hover:bg-white hover:border-blue-300 transition-all min-h-[300px] glow-hover"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8 text-slate-300 group-hover:text-blue-600" />
          </div>
          <h4 className="font-bold text-slate-900 mb-1">Start a new project</h4>
          <p className="text-sm text-slate-500 font-medium">Add capstone projects and track milestones.</p>
        </button>
      </div>

      {/* Create Project Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsCreateModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl z-10 overflow-hidden animate-modal">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Create New Project</h2>
              <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Project Title</label>
                <input 
                  required 
                  type="text"
                  placeholder="e.g. Autonomous Rover"
                  value={newProject.title}
                  onChange={e => setNewProject({...newProject, title: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
                <textarea 
                  rows={3}
                  placeholder="Describe your engineering project..."
                  value={newProject.description}
                  onChange={e => setNewProject({...newProject, description: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Technologies (Comma Separated)</label>
                <input 
                  type="text"
                  placeholder="React, C++, ROS, Python"
                  value={newProject.technologies}
                  onChange={e => setNewProject({...newProject, technologies: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsCreateModalOpen(false)}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-md shadow-blue-200"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details View Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedProject(null)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-6 animate-modal">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-black uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                  {selectedProject.status}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{selectedProject.title}</h3>
              </div>
              <button onClick={() => setSelectedProject(null)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
              {selectedProject.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map(t => (
                  <span key={t} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
