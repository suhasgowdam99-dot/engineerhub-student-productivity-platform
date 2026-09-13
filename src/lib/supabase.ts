import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Falling back to a no-op Supabase client.');
}

const hasSupabaseConfig = Boolean(supabaseUrl && supabaseAnonKey);

// Local storage session key for mock offline mode
const MOCK_SESSION_KEY = 'engineerhub_mock_session';
const MOCK_PROFILE_KEY = 'engineerhub_mock_profile';

const listeners: Array<(event: string, session: any) => void> = [];

const getMockSession = () => {
  const stored = localStorage.getItem(MOCK_SESSION_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) { return null; }
  }
  // Default mock session for instant dev preview
  const defaultSession = {
    access_token: 'mock-token',
    user: {
      id: 'mock-user-123',
      email: 'alex.student@college.edu',
      user_metadata: { name: 'Alex Rivera' }
    }
  };
  localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(defaultSession));
  return defaultSession;
};

const notifyListeners = (event: string, session: any) => {
  listeners.forEach(fn => fn(event, session));
};

const getMockProfile = () => {
  const stored = localStorage.getItem(MOCK_PROFILE_KEY);
  if (stored) {
    try { return JSON.parse(stored); } catch (e) { return null; }
  }
  const defaultProfile = {
    id: 'mock-user-123',
    name: 'Alex Rivera',
    college: 'IIT Bombay',
    branch: 'Computer Science',
    semester: 5,
    graduation_year: 2027,
    career_interests: ['Software Development', 'Machine Learning', 'Cybersecurity'],
    skills: ['React', 'Python', 'TypeScript', 'Node.js']
  };
  localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(defaultProfile));
  return defaultProfile;
};

const queryBuilder = {
  select: () => queryBuilder,
  order: () => queryBuilder,
  eq: () => queryBuilder,
  gte: () => queryBuilder,
  lte: () => queryBuilder,
  insert: async (rows: unknown[]) => {
    const prepared = (rows || []).map((r: any, idx: number) => ({
      id: r.id || `item_${Date.now()}_${idx}`,
      created_at: r.created_at || new Date().toISOString(),
      ...r
    }));
    return { data: prepared, error: null };
  },
  upsert: async (data: any) => {
    if (data && data.id) {
      localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(data));
    }
    return { data: [data], error: null };
  },
  update: () => ({
    eq: async () => ({ error: null })
  }),
  delete: () => ({
    eq: async () => ({ error: null })
  }),
  single: async () => {
    return { data: getMockProfile(), error: null };
  },
  then: (resolve: (value: { data: any[]; error: null }) => void) =>
    Promise.resolve({ data: [], error: null }).then(resolve)
};

const fallbackSupabase = {
  auth: {
    getSession: async () => {
      const session = getMockSession();
      return { data: { session }, error: null };
    },
    onAuthStateChange: (callback: (event: string, session: any) => void) => {
      listeners.push(callback);
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              const idx = listeners.indexOf(callback);
              if (idx !== -1) listeners.splice(idx, 1);
            }
          }
        }
      };
    },
    signInWithPassword: async ({ email }: { email: string }) => {
      const session = {
        access_token: 'mock-token',
        user: {
          id: 'mock-user-123',
          email: email || 'alex.student@college.edu',
          user_metadata: { name: email ? email.split('@')[0] : 'Engineer' }
        }
      };
      localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(session));
      notifyListeners('SIGNED_IN', session);
      return { data: { session, user: session.user }, error: null };
    },
    signUp: async ({ email }: { email: string }) => {
      const session = {
        access_token: 'mock-token',
        user: {
          id: 'mock-user-123',
          email: email || 'new.engineer@college.edu',
          user_metadata: { name: email ? email.split('@')[0] : 'New Engineer' }
        }
      };
      localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(session));
      notifyListeners('SIGNED_IN', session);
      return { data: { session, user: session.user }, error: null };
    },
    signOut: async () => {
      localStorage.removeItem(MOCK_SESSION_KEY);
      notifyListeners('SIGNED_OUT', null);
      return { error: null };
    }
  },
  from: () => ({
    select: () => queryBuilder,
    insert: async (rows: unknown[]) => {
      const prepared = (rows || []).map((r: any, idx: number) => ({
        id: r.id || `item_${Date.now()}_${idx}`,
        created_at: r.created_at || new Date().toISOString(),
        ...r
      }));
      return { data: prepared, error: null };
    },
    upsert: async (data: any) => {
      if (data && data.id) {
        localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(data));
      }
      return { data: [data], error: null };
    },
    update: () => ({
      eq: async () => ({ error: null })
    }),
    delete: () => ({
      eq: async () => ({ error: null })
    })
  })
} as any;

export const supabase = hasSupabaseConfig
  ? createClient(supabaseUrl, supabaseAnonKey)
  : fallbackSupabase;
