import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  UserCheck, 
  ClipboardList, 
  GraduationCap, 
  Bot, 
  Wrench, 
  FolderKanban, 
  Code, 
  Briefcase, 
  Globe, 
  FileText, 
  Settings, 
  LogOut,
  Menu,
  X,
  Bell,
  User as UserIcon,
  CheckCircle2,
  Database
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/app' },
  { icon: Database, label: 'Dataset Classifier', path: '/app/classifier' },
  { icon: BookOpen, label: 'Subjects', path: '/app/subjects' },
  { icon: Calendar, label: 'Study Planner', path: '/app/planner' },
  { icon: UserCheck, label: 'Attendance', path: '/app/attendance' },
  { icon: ClipboardList, label: 'Assignments', path: '/app/assignments' },
  { icon: GraduationCap, label: 'Exams', path: '/app/exams' },
  { icon: Bot, label: 'AI Assistant', path: '/app/ai' },
  { icon: Wrench, label: 'Engineering Tools', path: '/app/tools' },
  { icon: FolderKanban, label: 'Projects', path: '/app/projects' },
  { icon: Code, label: 'Coding Practice', path: '/app/coding' },
  { icon: Briefcase, label: 'Placement Prep', path: '/app/placement' },
  { icon: Globe, label: 'Opportunities', path: '/app/opportunities' },
  { icon: FileText, label: 'Resume Builder', path: '/app/resume' },
];

const AppLayout: React.FC = () => {
  const { profile, signOut } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const notifications = [
    { id: 1, title: 'Digital Electronics Mid-sem', desc: 'Exam scheduled in 3 days (Sept 24).', time: '2h ago' },
    { id: 2, title: 'Lab Report 4 Submission', desc: 'Assignment due tomorrow at 11:59 PM.', time: '5h ago' },
    { id: 3, title: 'Attendance Alert', desc: 'Digital Electronics attendance is at 78%.', time: '1d ago' }
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200">
        <div className="p-6">
          <Link to="/app" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-200">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">EngineerHub</span>
          </Link>
        </div>

        <nav className="flex-1 px-4 overflow-y-auto py-2 space-y-1 scrollbar-hide">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                location.pathname === item.path
                  ? "bg-blue-50 text-blue-600 font-bold shadow-sm"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 space-y-1">
          <Link
            to="/app/settings"
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              location.pathname === '/app/settings'
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <Settings className="w-5 h-5" />
            Settings
          </Link>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors w-full text-left"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-30">
          <Link to="/app" className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">EngineerHub</span>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-50"
          >
            <Menu className="w-6 h-6" />
          </button>
        </header>

        {/* Desktop Header */}
        <header className="hidden lg:flex bg-white border-b border-slate-200 px-8 py-4 items-center justify-between relative z-20">
          <div>
            <h1 className="text-sm font-bold text-slate-500 uppercase tracking-wider">
              {navItems.find(i => i.path === location.pathname)?.label || 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors relative rounded-xl hover:bg-slate-50"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              </button>

              {/* Notifications Popup Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl border border-slate-100 shadow-2xl p-4 z-50 animate-modal">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-3">
                    <h4 className="font-bold text-slate-900 text-sm">Academic Alerts</h4>
                    <button onClick={() => setIsNotificationsOpen(false)} className="text-xs text-blue-600 hover:underline">
                      Close
                    </button>
                  </div>
                  <div className="space-y-3">
                    {notifications.map(n => (
                      <div key={n.id} className="p-3 bg-slate-50 hover:bg-blue-50/50 rounded-2xl transition-colors">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-900">{n.title}</span>
                          <span className="text-slate-400 text-[10px]">{n.time}</span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium mt-1">{n.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/app/profile" className="flex items-center gap-3 pl-4 border-l border-slate-200 group">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {profile?.name || 'User'}
                </p>
                <p className="text-xs text-slate-500">{profile?.branch || 'Engineering'}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm overflow-hidden group-hover:scale-105 transition-transform">
                {profile?.name ? profile.name[0] : <UserIcon className="w-6 h-6" />}
              </div>
            </Link>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8 relative scrollbar-hide">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
          <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-2xl flex flex-col animate-modal">
            <div className="p-6 flex items-center justify-between border-b border-slate-100">
              <Link to="/app" className="flex items-center gap-2" onClick={() => setIsSidebarOpen(false)}>
                <div className="bg-blue-600 p-2 rounded-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-900">EngineerHub</span>
              </Link>
              <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-slate-400">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3 rounded-lg text-base font-medium transition-colors",
                    location.pathname === item.path
                      ? "bg-blue-50 text-blue-600 font-bold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <item.icon className="w-6 h-6" />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="p-6 border-t border-slate-100 space-y-3">
              <Link
                to="/app/settings"
                onClick={() => setIsSidebarOpen(false)}
                className="flex items-center gap-3 text-slate-600 font-medium"
              >
                <Settings className="w-6 h-6" />
                Settings
              </Link>
              <button
                onClick={() => {
                  setIsSidebarOpen(false);
                  signOut();
                }}
                className="flex items-center gap-3 text-red-600 font-medium w-full"
              >
                <LogOut className="w-6 h-6" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-4 py-2 flex items-center justify-around z-30">
        <Link to="/app" className={cn("p-2 rounded-lg flex flex-col items-center", location.pathname === '/app' ? "text-blue-600" : "text-slate-500")}>
          <LayoutDashboard className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Home</span>
        </Link>
        <Link to="/app/subjects" className={cn("p-2 rounded-lg flex flex-col items-center", location.pathname === '/app/subjects' ? "text-blue-600" : "text-slate-500")}>
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Subjects</span>
        </Link>
        <Link to="/app/planner" className={cn("p-2 rounded-lg flex flex-col items-center", location.pathname === '/app/planner' ? "text-blue-600" : "text-slate-500")}>
          <Calendar className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">Plan</span>
        </Link>
        <Link to="/app/ai" className={cn("p-2 rounded-lg flex flex-col items-center", location.pathname === '/app/ai' ? "text-blue-600" : "text-slate-500")}>
          <Bot className="w-6 h-6" />
          <span className="text-[10px] mt-1 font-medium">AI</span>
        </Link>
      </nav>
    </div>
  );
};

export default AppLayout;
