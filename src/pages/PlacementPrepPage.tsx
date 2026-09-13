import React, { useState } from 'react';
import { 
  Briefcase, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Sparkles, 
  Bot, 
  FileText, 
  Award,
  Layers
} from 'lucide-react';

interface Topic {
  id: string;
  category: string;
  title: string;
  desc: string;
  completed: boolean;
}

const PlacementPrepPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roadmaps' | 'questions' | 'companies'>('roadmaps');
  const [mockLoading, setMockLoading] = useState(false);
  const [mockQuestion, setMockQuestion] = useState<string | null>(null);

  const [topics, setTopics] = useState<Topic[]>([
    { id: '1', category: 'Core CS', title: 'Operating Systems: Virtual Memory & Page Replacement', desc: 'FIFO, LRU, Optimal Page replacement algorithms.', completed: true },
    { id: '2', category: 'Core CS', title: 'DBMS: SQL Joins, Indexing & B-Trees', desc: 'INNER, LEFT, RIGHT joins, B-Tree vs Hash index optimization.', completed: true },
    { id: '3', category: 'System Design', title: 'Load Balancers & Rate Limiters', desc: 'Round robin, Least connections, Token Bucket algorithm.', completed: false },
    { id: '4', category: 'Behavioral', title: 'STAR Method Interview Storytelling', desc: 'Situation, Task, Action, Result framework for HR rounds.', completed: false }
  ]);

  const toggleTopic = (id: string) => {
    setTopics(topics.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const generateMockQuestion = () => {
    setMockLoading(true);
    setTimeout(() => {
      const sampleQuestions = [
        "Explain the difference between a process and a thread. How does context switching work in modern kernels?",
        "How would you design a URL shortening service like Bitly to handle 100 million requests per day?",
        "What is the difference between TCP and UDP? When would you choose UDP over TCP?",
        "Explain ACID properties in database management systems with a real-world banking example."
      ];
      const randomQ = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];
      setMockQuestion(randomQ);
      setMockLoading(false);
    }, 1000);
  };

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-blue-600" />
            Placement & Interview Prep
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Core CS fundamentals, company roadmaps, and AI mock interview practice.</p>
        </div>
        <button 
          onClick={generateMockQuestion}
          disabled={mockLoading}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover disabled:opacity-50"
        >
          <Sparkles className="w-5 h-5" />
          {mockLoading ? 'Generating...' : 'AI Mock Question'}
        </button>
      </div>

      {/* AI Mock Card Banner if generated */}
      {mockQuestion && (
        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-4 animate-modal">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase text-blue-400 flex items-center gap-1.5">
              <Bot className="w-4 h-4" /> AI Mock Interview Question
            </span>
            <button onClick={() => setMockQuestion(null)} className="text-xs text-slate-400 hover:text-white">
              Dismiss
            </button>
          </div>
          <p className="text-lg font-bold text-slate-100 leading-relaxed font-sans">{mockQuestion}</p>
          <div className="pt-2 flex items-center gap-3">
            <button onClick={generateMockQuestion} className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-500">
              Next Question
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {(['roadmaps', 'questions', 'companies'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm capitalize transition-all ${
              activeTab === tab ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Topics & Roadmaps Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Placement Checklist</h3>
          <div className="space-y-4">
            {topics.map(topic => (
              <div key={topic.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 px-2 py-0.5 rounded">
                    {topic.category}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900">{topic.title}</h4>
                  <p className="text-sm text-slate-500 font-medium">{topic.desc}</p>
                </div>
                <button 
                  onClick={() => toggleTopic(topic.id)}
                  className={`p-2 rounded-xl transition-all ${
                    topic.completed ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-300 hover:text-blue-600'
                  }`}
                >
                  <CheckCircle2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Company Guides Column */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" /> Top Recruiting Companies
            </h3>
            <div className="space-y-3">
              {[
                { company: 'Google / Amazon', role: 'SDE-1', focus: 'DSA + System Design' },
                { company: 'Microsoft', role: 'Software Engineer', focus: 'CS Core + OOP' },
                { company: 'TCS Digital / Infosys', role: 'Systems Engineer', focus: 'Aptitude + Basic Coding' }
              ].map((c, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:bg-blue-50/50 transition-colors">
                  <h4 className="font-bold text-slate-900 text-sm">{c.company}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">{c.role} • {c.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlacementPrepPage;
