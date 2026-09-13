export interface Profile {
  id: string;
  name: string;
  college: string;
  branch: string;
  semester: number;
  graduation_year: number;
  career_interests: string[];
  skills: string[];
  cgpa: number;
  created_at: string;
}

export interface Subject {
  id: string;
  user_id: string;
  name: string;
  code: string;
  credits: number;
  faculty: string;
  semester: number;
  color: string;
  target_attendance: number;
  created_at: string;
}

export interface SubjectUnit {
  id: string;
  subject_id: string;
  name: string;
  order_index: number;
  is_completed: boolean;
}

export interface AttendanceRecord {
  id: string;
  subject_id: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'cancelled';
}

export interface Assignment {
  id: string;
  user_id: string;
  subject_id: string;
  title: string;
  description: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  status: 'not-started' | 'in-progress' | 'completed';
  subject?: Subject;
}

export interface Exam {
  id: string;
  user_id: string;
  subject_id: string;
  title: string;
  exam_date: string;
  exam_type: string;
  syllabus: string;
  preparation_level: number;
  subject?: Subject;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string;
  objective: string;
  technologies: string[];
  github_url?: string;
  demo_url?: string;
  status: 'ideation' | 'in-progress' | 'completed' | 'archived';
  progress?: number;
}
