import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  ChevronRight,
  BookOpen,
  Calendar,
  UserCheck,
  Bot,
  Wrench,
  FolderKanban,
  Code,
  Briefcase,
  CheckCircle2,
  FileText
} from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="landing-page">
      <nav className="site-nav">
        <div className="nav-wrap">
          <Link to="/" className="brand">
            <div className="brand-icon">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="brand-title">EngineerHub</span>
          </Link>

          <div className="site-links hidden md:flex">
            <a href="#features">Features</a>
            <a href="#how-it-works">How it Works</a>
            <a href="#faq">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="login-link">Login</Link>
            <Link to="/register" className="cta-link">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span></span>
            Built exclusively for Engineering Students
          </div>

          <h1>
            Your engineering degree,<br />
            <span>organized in one place.</span>
          </h1>

          <p className="hero-copy">
            From attendance and assignments to placement prep and AI study assistance.
            EngineerHub is the all-in-one productivity platform for the modern engineer.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="hero-primary">
              Start Your Journey <ChevronRight className="w-5 h-5" />
            </Link>
            <a href="#features" className="hero-secondary">
              Explore Features
            </a>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <strong>15+</strong>
              <span>Academic Features</span>
            </div>
            <div className="hero-metric">
              <strong>20+</strong>
              <span>Engineering Tools</span>
            </div>
            <div className="hero-metric">
              <strong>10x</strong>
              <span>AI Study Skills</span>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="stat-content">
          <div className="stat-card">
            <strong>15+</strong>
            <span>Academic Features</span>
          </div>
          <div className="stat-card">
            <strong>20+</strong>
            <span>Engineering Tools</span>
          </div>
          <div className="stat-card">
            <strong>10x</strong>
            <span>AI Study Skills</span>
          </div>
          <div className="stat-card">
            <strong>100%</strong>
            <span>Student Focus</span>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="section-wrap">
          <div className="section-heading">
            <h2>Everything an Engineer needs</h2>
            <p>Stop juggling ten different apps. EngineerHub integrates everything into a single, cohesive workflow.</p>
          </div>

          <div className="feature-grid">
            {[
              { icon: BookOpen, title: 'Subject Management', desc: 'Track syllabus, notes, and progress for every subject in your semester.' },
              { icon: UserCheck, title: 'Attendance Tracker', desc: 'Real-time calculations of how many classes you can miss or need to attend.' },
              { icon: Calendar, title: 'Intelligent Planner', desc: 'AI-driven study plans based on exam dates, difficulty, and your availability.' },
              { icon: Bot, title: 'AI Study Assistant', desc: 'Ask technical questions, summarize notes, and generate practice viva questions.' },
              { icon: FolderKanban, title: 'Project Hub', desc: 'Manage engineering projects from ideation to documentation and deployment.' },
              { icon: Briefcase, title: 'Placement Prep', desc: 'Curated roadmaps for DSA, core engineering topics, and interview preparation.' },
              { icon: Wrench, title: 'Engineering Tools', desc: 'Functional calculators for Electrical, Math, and General engineering problems.' },
              { icon: Code, title: 'Coding Practice', desc: 'Track your progress across multiple languages and data structure topics.' },
              { icon: FileText, title: 'Resume Builder', desc: 'Build professional, ATS-friendly resumes with engineering-focused templates.' }
            ].map((feature, i) => (
              <article key={i} className="feature-card">
                <div className="feature-icon">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="workflow-section">
        <div className="section-wrap workflow-grid">
          <div className="workflow-copy">
            <h2>The Student Workflow</h2>
            <div className="workflow-steps">
              {[
                { step: '01', title: 'Onboard & Profile', desc: 'Enter your branch, semester, and interests to personalize your experience.' },
                { step: '02', title: 'Add your Subjects', desc: 'Set up your current semester subjects, credits, and target attendance.' },
                { step: '03', title: 'Plan & Track', desc: 'Track attendance, assignments, and exams while the AI creates your study plan.' },
                { step: '04', title: 'Build & Prepare', desc: 'Manage projects, practice coding, and prepare for placements with curated resources.' }
              ].map((item, i) => (
                <div key={i} className="workflow-step">
                  <div className="step-number">{item.step}</div>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="workflow-panel">
            <div className="mini-window">
              <div className="mini-window-head">
                <span></span><span></span><span></span>
              </div>
              <div className="mini-window-body">
                <div className="mini-bar"></div>
                <div className="mini-bar"></div>
                <div className="mini-bar"></div>
                <div className="mini-grid">
                  <div className="mini-tile">Planner</div>
                  <div className="mini-tile">AI</div>
                  <div className="mini-tile">Tools</div>
                  <div className="mini-tile">Portfolio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="faq-section">
        <div className="section-wrap">
          <div className="section-heading">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {[
              { q: 'Is EngineerHub free for students?', a: 'Yes, EngineerHub offers a comprehensive free tier for individual students to manage their academic life.' },
              { q: 'Does it support all engineering branches?', a: 'Absolutely. During onboarding, you can select any branch (CS, Mechanical, Electrical, etc.), and the tools adapt accordingly.' },
              { q: 'How does the AI study assistant work?', a: 'It uses advanced language models trained on technical documentation and academic content to provide structured explanations for engineering concepts.' },
              { q: 'Can I export my resume and projects?', a: 'Yes, you can export your resume to PDF and share your project profiles via unique links.' }
            ].map((faq, i) => (
              <article key={i} className="faq-card">
                <h4><CheckCircle2 className="w-5 h-5 inline-block text-blue-600" /> {faq.q}</h4>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer-section">
        <div className="footer-wrap">
          <h2>Ready to upgrade your engineering life?</h2>
          <p>Join thousands of students staying on top of their degrees with EngineerHub.</p>
          <Link to="/register" className="hero-primary">
            Create Your Account
          </Link>

          <div className="footer-brand-row">
            <div className="footer-brand">
              <div className="brand-icon">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <span>EngineerHub</span>
            </div>
            <p className="text-slate-500 text-sm">© 2026 EngineerHub. Built for the future of engineering.</p>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
              <a href="#">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
