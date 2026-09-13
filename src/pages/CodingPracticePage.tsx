import React, { useState } from 'react';
import { 
  Code, 
  Search, 
  CheckCircle2, 
  Play, 
  Zap, 
  Terminal, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface Problem {
  id: string;
  title: string;
  category: 'Arrays' | 'Strings' | 'Trees' | 'Dynamic Programming' | 'System Design';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  solved: boolean;
  codeSnippet: string;
}

const CodingPracticePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [consoleOutput, setConsoleOutput] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const [problems, setProblems] = useState<Problem[]>([
    {
      id: '1',
      title: 'Two Sum Problem',
      category: 'Arrays',
      difficulty: 'Easy',
      solved: true,
      codeSnippet: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (map.has(diff)) return [map.get(diff), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`
    },
    {
      id: '2',
      title: 'Longest Substring Without Repeating Characters',
      category: 'Strings',
      difficulty: 'Medium',
      solved: true,
      codeSnippet: `function lengthOfLongestSubstring(s) {\n  let set = new Set();\n  let left = 0, maxLen = 0;\n  for (let right = 0; right < s.length; right++) {\n    while (set.has(s[right])) {\n      set.delete(s[left]);\n      left++;\n    }\n    set.add(s[right]);\n    maxLen = Math.max(maxLen, right - left + 1);\n  }\n  return maxLen;\n}`
    },
    {
      id: '3',
      title: 'Binary Tree Level Order Traversal',
      category: 'Trees',
      difficulty: 'Medium',
      solved: false,
      codeSnippet: `function levelOrder(root) {\n  if (!root) return [];\n  const result = [], queue = [root];\n  while (queue.length) {\n    const levelSize = queue.length;\n    const currentLevel = [];\n    for (let i = 0; i < levelSize; i++) {\n      const node = queue.shift();\n      currentLevel.push(node.val);\n      if (node.left) queue.push(node.left);\n      if (node.right) queue.push(node.right);\n    }\n    result.push(currentLevel);\n  }\n  return result;\n}`
    },
    {
      id: '4',
      title: 'Coin Change Problem',
      category: 'Dynamic Programming',
      difficulty: 'Hard',
      solved: false,
      codeSnippet: `function coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let i = 1; i <= amount; i++) {\n    for (const coin of coins) {\n      if (i - coin >= 0) dp[i] = Math.min(dp[i], dp[i - coin] + 1);\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}`
    }
  ]);

  const toggleSolved = (id: string) => {
    setProblems(problems.map(p => p.id === id ? { ...p, solved: !p.solved } : p));
  };

  const runCodeSimulation = () => {
    setRunning(true);
    setConsoleOutput(null);
    setTimeout(() => {
      setConsoleOutput(`[Execution Success]\nTest cases passed: 15 / 15\nExecution time: 42ms\nMemory usage: 41.2 MB`);
      setRunning(false);
    }, 1200);
  };

  const categories = ['All', 'Arrays', 'Strings', 'Trees', 'Dynamic Programming', 'System Design'];

  const filtered = problems.filter(p => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Code className="w-8 h-8 text-blue-600" />
            Coding Practice & DSA
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Master data structures, algorithms, and technical interview problems.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 shadow-sm flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            Streak: 7 Days
          </div>
        </div>
      </div>

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Problem Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(problem => (
          <div key={problem.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group p-6 space-y-4">
            <div className="flex justify-between items-start">
              <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${
                problem.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                problem.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' :
                'bg-rose-50 text-rose-600'
              }`}>
                {problem.difficulty}
              </span>
              <button 
                onClick={() => toggleSolved(problem.id)}
                className={`p-1.5 rounded-lg transition-all ${
                  problem.solved ? 'text-emerald-500 bg-emerald-50' : 'text-slate-300 hover:text-blue-600'
                }`}
              >
                <CheckCircle2 className="w-5 h-5" />
              </button>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{problem.category}</span>
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-1">
                {problem.title}
              </h3>
            </div>

            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <button 
                onClick={() => { setSelectedProblem(problem); setConsoleOutput(null); }}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                Open Code Editor <ChevronRight className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-slate-400">JavaScript / Python</span>
            </div>
          </div>
        ))}
      </div>

      {/* Code Editor Modal */}
      {selectedProblem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedProblem(null)}></div>
          <div className="bg-slate-900 text-white rounded-3xl w-full max-w-3xl shadow-2xl z-10 overflow-hidden animate-modal flex flex-col max-h-[85vh]">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Terminal className="w-6 h-6 text-blue-400" />
                <h3 className="text-lg font-bold">{selectedProblem.title}</h3>
              </div>
              <button onClick={() => setSelectedProblem(null)} className="p-2 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto font-mono text-sm space-y-4">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 leading-relaxed text-slate-200">
                <pre>{selectedProblem.codeSnippet}</pre>
              </div>

              {consoleOutput && (
                <div className="bg-emerald-950/60 border border-emerald-500/40 p-4 rounded-2xl text-emerald-300 whitespace-pre-wrap font-mono text-xs">
                  {consoleOutput}
                </div>
              )}
            </div>

            <div className="p-6 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
              <button 
                onClick={() => toggleSolved(selectedProblem.id)}
                className="text-xs font-bold text-slate-400 hover:text-white flex items-center gap-2"
              >
                <CheckCircle2 className={`w-4 h-4 ${selectedProblem.solved ? 'text-emerald-400' : ''}`} />
                Mark as Solved
              </button>

              <button 
                onClick={runCodeSimulation}
                disabled={running}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all flex items-center gap-2 text-sm shadow-lg shadow-blue-500/20 disabled:opacity-50"
              >
                <Play className="w-4 h-4" />
                {running ? 'Executing Test Cases...' : 'Run Code'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CodingPracticePage;
