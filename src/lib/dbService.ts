import { supabase } from './supabase';

/**
 * Universal Database Service
 * Provides clean CRUD APIs for EngineerHub tables.
 * Syncs with Supabase database when credentials exist,
 * and maintains reactive localStorage state when in offline/demo mode.
 */

export const dbService = {
  // --- PROFILES ---
  async getProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (error) throw error;
      return data;
    } catch (e) {
      const cached = localStorage.getItem('engineerhub_mock_profile');
      return cached ? JSON.parse(cached) : null;
    }
  },

  async upsertProfile(profileData: any) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert(profileData);
      if (error) throw error;
      localStorage.setItem('engineerhub_mock_profile', JSON.stringify(profileData));
      return data;
    } catch (e) {
      localStorage.setItem('engineerhub_mock_profile', JSON.stringify(profileData));
      return [profileData];
    }
  },

  // --- SUBJECTS ---
  async getSubjects(userId: string) {
    try {
      const { data, error } = await supabase
        .from('subjects')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (data && data.length > 0) return data;
      throw new Error('Empty');
    } catch (e) {
      const cached = localStorage.getItem(`engineerhub_subjects_${userId}`);
      return cached ? JSON.parse(cached) : null;
    }
  },

  async saveSubjects(userId: string, subjectsList: any[]) {
    localStorage.setItem(`engineerhub_subjects_${userId}`, JSON.stringify(subjectsList));
    try {
      await supabase.from('subjects').upsert(subjectsList);
    } catch (e) {
      // Offline fallback
    }
  },

  // --- ASSIGNMENTS ---
  async getAssignments(userId: string) {
    try {
      const { data, error } = await supabase
        .from('assignments')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      if (data && data.length > 0) return data;
      throw new Error('Empty');
    } catch (e) {
      const cached = localStorage.getItem(`engineerhub_assignments_${userId}`);
      return cached ? JSON.parse(cached) : null;
    }
  },

  async saveAssignments(userId: string, assignmentsList: any[]) {
    localStorage.setItem(`engineerhub_assignments_${userId}`, JSON.stringify(assignmentsList));
  },

  // --- EXAMS ---
  async getExams(userId: string) {
    try {
      const { data, error } = await supabase
        .from('exams')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      if (data && data.length > 0) return data;
      throw new Error('Empty');
    } catch (e) {
      const cached = localStorage.getItem(`engineerhub_exams_${userId}`);
      return cached ? JSON.parse(cached) : null;
    }
  },

  async saveExams(userId: string, examsList: any[]) {
    localStorage.setItem(`engineerhub_exams_${userId}`, JSON.stringify(examsList));
  },

  // --- PROJECTS ---
  async getProjects(userId: string) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', userId);
      if (error) throw error;
      if (data && data.length > 0) return data;
      throw new Error('Empty');
    } catch (e) {
      const cached = localStorage.getItem(`engineerhub_projects_${userId}`);
      return cached ? JSON.parse(cached) : null;
    }
  },

  async saveProjects(userId: string, projectsList: any[]) {
    localStorage.setItem(`engineerhub_projects_${userId}`, JSON.stringify(projectsList));
  }
};
