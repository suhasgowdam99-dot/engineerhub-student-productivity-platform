import React, { useState } from 'react';
import { 
  Globe, 
  Search, 
  Bookmark, 
  ExternalLink, 
  Calendar, 
  MapPin, 
  Award, 
  Briefcase,
  Check
} from 'lucide-react';

interface Opportunity {
  id: string;
  title: string;
  organizer: string;
  type: 'Hackathon' | 'Internship' | 'Fellowship' | 'Grant';
  deadline: string;
  location: string;
  stipend?: string;
  bookmarked: boolean;
  applied: boolean;
  link: string;
}

const OpportunitiesPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Hackathon' | 'Internship' | 'Fellowship'>('All');
  const [search, setSearch] = useState('');

  const [opps, setOpps] = useState<Opportunity[]>([
    {
      id: '1',
      title: 'Google Summer of Code 2026',
      organizer: 'Google',
      type: 'Fellowship',
      deadline: 'April 2026',
      location: 'Remote',
      stipend: '$1,500 - $3,000 Stipend',
      bookmarked: true,
      applied: false,
      link: 'https://summerofcode.withgoogle.com'
    },
    {
      id: '2',
      title: 'Global Hackathon: AI for Impact',
      organizer: 'Microsoft & OpenAI',
      type: 'Hackathon',
      deadline: '2026-10-15',
      location: 'Online',
      stipend: '$50,000 Prize Pool',
      bookmarked: false,
      applied: true,
      link: 'https://hackathons.dev'
    },
    {
      id: '3',
      title: 'Backend Developer Intern',
      organizer: 'Stripe',
      type: 'Internship',
      deadline: '2026-10-01',
      location: 'Remote / US',
      stipend: '$45 / hr',
      bookmarked: false,
      applied: false,
      link: 'https://stripe.com/jobs'
    }
  ]);

  const toggleBookmark = (id: string) => {
    setOpps(opps.map(o => o.id === id ? { ...o, bookmarked: !o.bookmarked } : o));
  };

  const toggleApplied = (id: string) => {
    setOpps(opps.map(o => o.id === id ? { ...o, applied: !o.applied } : o));
  };

  const filtered = opps.filter(o => {
    const matchesFilter = filter === 'All' || o.type === filter;
    const matchesSearch = o.title.toLowerCase().includes(search.toLowerCase()) || o.organizer.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Globe className="w-8 h-8 text-blue-600" />
            Student Opportunities & Internships
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Curated hackathons, research grants, internships, and open-source programs.</p>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-hide">
          {(['All', 'Hackathon', 'Internship', 'Fellowship'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                filter === tab 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search opportunities..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(opp => (
          <div key={opp.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group p-6 space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md">
                  {opp.type}
                </span>
                <button 
                  onClick={() => toggleBookmark(opp.id)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    opp.bookmarked ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-slate-600'
                  }`}
                >
                  <Bookmark className="w-5 h-5 fill-current" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{opp.title}</h3>
                <p className="text-xs font-bold text-slate-400 mt-0.5">{opp.organizer}</p>
              </div>

              <div className="bg-slate-50 p-3 rounded-2xl space-y-1 text-xs font-medium text-slate-600 border border-slate-100">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Deadline: {opp.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>Location: {opp.location}</span>
                </div>
                {opp.stipend && (
                  <div className="flex items-center gap-2 text-emerald-600 font-bold">
                    <Award className="w-3.5 h-3.5" />
                    <span>{opp.stipend}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex items-center justify-between gap-2">
              <button 
                onClick={() => toggleApplied(opp.id)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  opp.applied 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {opp.applied ? <Check className="w-3.5 h-3.5" /> : null}
                {opp.applied ? 'Applied' : 'Mark as Applied'}
              </button>

              <a 
                href={opp.link} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OpportunitiesPage;
