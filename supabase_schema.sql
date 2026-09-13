-- ENGINEERHUB DATABASE SCHEMA

-- 1. Profiles Table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  name TEXT,
  college TEXT,
  branch TEXT,
  semester INTEGER,
  graduation_year INTEGER,
  career_interests TEXT[],
  skills TEXT[],
  cgpa DECIMAL(3, 2) DEFAULT 0.0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Subjects Table
CREATE TABLE subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  code TEXT,
  credits INTEGER DEFAULT 3,
  faculty TEXT,
  semester INTEGER,
  color TEXT DEFAULT '#3B82F6',
  target_attendance INTEGER DEFAULT 75,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Subject Units Table
CREATE TABLE subject_units (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  order_index INTEGER,
  is_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Attendance Table
CREATE TABLE attendance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  date DATE DEFAULT CURRENT_DATE,
  status TEXT CHECK (status IN ('present', 'absent', 'late', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Assignments Table
CREATE TABLE assignments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  deadline TIMESTAMP WITH TIME ZONE,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high')),
  status TEXT CHECK (status IN ('not-started', 'in-progress', 'completed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Exams Table
CREATE TABLE exams (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  subject_id UUID REFERENCES subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  exam_date TIMESTAMP WITH TIME ZONE,
  exam_type TEXT,
  syllabus TEXT,
  preparation_level INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Semester Results (CGPA/SGPA)
CREATE TABLE semester_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  semester INTEGER NOT NULL,
  sgpa DECIMAL(3, 2),
  total_credits INTEGER,
  is_locked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Projects Table
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  objective TEXT,
  technologies TEXT[],
  github_url TEXT,
  demo_url TEXT,
  status TEXT CHECK (status IN ('ideation', 'in-progress', 'completed', 'archived')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Project Tasks
CREATE TABLE project_tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  order_index INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. Coding Progress
CREATE TABLE coding_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  language TEXT,
  topic TEXT,
  problem_name TEXT,
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
  solved_at DATE DEFAULT CURRENT_DATE
);

-- 11. Placement Progress
CREATE TABLE placement_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  topic TEXT NOT NULL,
  category TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  notes TEXT
);

-- RLS POLICIES (Example for Profiles)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update their own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

-- (Repeat for other tables, ensuring user_id = auth.uid())
ALTER TABLE subjects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own subjects" ON subjects USING (auth.uid() = user_id);

ALTER TABLE subject_units ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own subject units" ON subject_units 
USING (EXISTS (SELECT 1 FROM subjects WHERE id = subject_units.subject_id AND user_id = auth.uid()));

ALTER TABLE attendance ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own attendance" ON attendance 
USING (EXISTS (SELECT 1 FROM subjects WHERE id = attendance.subject_id AND user_id = auth.uid()));

ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own assignments" ON assignments USING (auth.uid() = user_id);

ALTER TABLE exams ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own exams" ON exams USING (auth.uid() = user_id);

ALTER TABLE semester_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own results" ON semester_results USING (auth.uid() = user_id);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own projects" ON projects USING (auth.uid() = user_id);

ALTER TABLE project_tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own project tasks" ON project_tasks 
USING (EXISTS (SELECT 1 FROM projects WHERE id = project_tasks.project_id AND user_id = auth.uid()));

ALTER TABLE coding_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own coding progress" ON coding_progress USING (auth.uid() = user_id);

ALTER TABLE placement_progress ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage their own placement progress" ON placement_progress USING (auth.uid() = user_id);
