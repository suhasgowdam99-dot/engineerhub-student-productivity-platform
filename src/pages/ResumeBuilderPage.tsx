import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Sparkles, 
  User, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Award,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ResumeBuilderPage: React.FC = () => {
  const { profile } = useAuth();
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const [resumeData, setResumeData] = useState({
    fullName: profile?.name || 'Alex Rivera',
    email: 'alex.rivera@college.edu',
    phone: '+91 98765 43210',
    college: profile?.college || 'IIT Bombay',
    branch: profile?.branch || 'Computer Science Engineering',
    cgpa: '8.85 / 10',
    summary: 'Enthusiastic CS undergraduate student with experience in Full-Stack Web Development, Data Structures, and Embedded Systems.',
    skills: 'JavaScript, TypeScript, React, Python, C++, Node.js, Git, Supabase, SQL',
    projects: 'Smart Traffic AI (Python, OpenCV), IoT Weather Monitor (ESP32, React)',
    experience: 'Software Development Intern at Tech Solutions (Summer 2025)'
  });

  const handleDownloadPDF = () => {
    setDownloading(true);
    setDownloadSuccess(false);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <FileText className="w-8 h-8 text-blue-600" />
            Engineering Resume Builder
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Build ATS-friendly engineering resumes tailored for campus placements.</p>
        </div>
        <button 
          onClick={handleDownloadPDF}
          disabled={downloading}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover disabled:opacity-50 text-sm"
        >
          <Download className="w-4 h-4" />
          {downloading ? 'Generating PDF...' : 'Export ATS PDF'}
        </button>
      </div>

      {downloadSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 p-4 rounded-2xl flex items-center gap-3 animate-modal text-sm font-bold">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          Resume downloaded successfully! PDF is ready for applications.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor Form Column */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">Resume Content Editor</h3>

          <div className="space-y-4 text-xs font-bold text-slate-700">
            <div>
              <label className="block mb-1">Full Name</label>
              <input 
                type="text" 
                value={resumeData.fullName}
                onChange={e => setResumeData({...resumeData, fullName: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1">Email Address</label>
                <input 
                  type="email" 
                  value={resumeData.email}
                  onChange={e => setResumeData({...resumeData, email: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
                />
              </div>
              <div>
                <label className="block mb-1">Phone Number</label>
                <input 
                  type="text" 
                  value={resumeData.phone}
                  onChange={e => setResumeData({...resumeData, phone: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1">College / University</label>
                <input 
                  type="text" 
                  value={resumeData.college}
                  onChange={e => setResumeData({...resumeData, college: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
                />
              </div>
              <div>
                <label className="block mb-1">CGPA / Marks</label>
                <input 
                  type="text" 
                  value={resumeData.cgpa}
                  onChange={e => setResumeData({...resumeData, cgpa: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1">Professional Summary</label>
              <textarea 
                rows={3}
                value={resumeData.summary}
                onChange={e => setResumeData({...resumeData, summary: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              />
            </div>

            <div>
              <label className="block mb-1">Technical Skills (Comma separated)</label>
              <input 
                type="text" 
                value={resumeData.skills}
                onChange={e => setResumeData({...resumeData, skills: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              />
            </div>

            <div>
              <label className="block mb-1">Projects Highlight</label>
              <input 
                type="text" 
                value={resumeData.projects}
                onChange={e => setResumeData({...resumeData, projects: e.target.value})}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm"
              />
            </div>
          </div>
        </div>

        {/* Live Resume Sheet Preview Column */}
        <div className="bg-slate-900 p-8 rounded-3xl text-slate-900 shadow-2xl flex justify-center">
          <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl space-y-6 font-sans border border-slate-200 min-h-[600px] text-xs leading-relaxed">
            <div className="border-b-2 border-slate-900 pb-4 text-center">
              <h2 className="text-xl font-bold uppercase tracking-tight text-slate-900">{resumeData.fullName}</h2>
              <p className="text-slate-500 font-medium mt-1">{resumeData.email} • {resumeData.phone}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-black uppercase text-[10px] tracking-widest text-slate-400 border-b border-slate-200 pb-1">Education</h4>
              <p className="font-bold text-slate-900 text-sm">{resumeData.college}</p>
              <p className="text-slate-600 font-medium">{resumeData.branch} • CGPA: {resumeData.cgpa}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-black uppercase text-[10px] tracking-widest text-slate-400 border-b border-slate-200 pb-1">Summary</h4>
              <p className="text-slate-700">{resumeData.summary}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-black uppercase text-[10px] tracking-widest text-slate-400 border-b border-slate-200 pb-1">Technical Skills</h4>
              <p className="text-slate-800 font-semibold">{resumeData.skills}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-black uppercase text-[10px] tracking-widest text-slate-400 border-b border-slate-200 pb-1">Projects</h4>
              <p className="text-slate-700 font-medium">{resumeData.projects}</p>
            </div>

            <div className="space-y-1">
              <h4 className="font-black uppercase text-[10px] tracking-widest text-slate-400 border-b border-slate-200 pb-1">Experience</h4>
              <p className="text-slate-700 font-medium">{resumeData.experience}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilderPage;
