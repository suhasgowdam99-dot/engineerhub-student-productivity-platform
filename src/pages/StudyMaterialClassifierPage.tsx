import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  BookOpen, 
  Layers, 
  ArrowRight, 
  Clock, 
  Filter, 
  Zap,
  FolderZip,
  Database,
  RefreshCw
} from 'lucide-react';

interface ClassifiedItem {
  id: string;
  topic: string;
  subject: string;
  month: 'September' | 'October' | 'November' | 'December';
  contentType: 'Syllabus Unit' | 'Lab Experiment' | 'Assignment' | 'Exam Preparation';
  estimatedHours: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

const SAMPLE_ENGINEERING_DATASET: ClassifiedItem[] = [
  { id: '1', topic: 'Unit 1: Boolean Algebra & Logic Gates', subject: 'Digital Electronics', month: 'September', contentType: 'Syllabus Unit', estimatedHours: 4, difficulty: 'Easy' },
  { id: '2', topic: 'Python Basics, Syntax & Lists', subject: 'Python Programming', month: 'September', contentType: 'Syllabus Unit', estimatedHours: 3, difficulty: 'Easy' },
  { id: '3', topic: 'Matrix Operations & Determinants', subject: 'Math III', month: 'September', contentType: 'Syllabus Unit', estimatedHours: 5, difficulty: 'Medium' },
  { id: '4', topic: 'Lab Experiment 1: Logic Gate Verification', subject: 'Digital Electronics', month: 'September', contentType: 'Lab Experiment', estimatedHours: 2, difficulty: 'Easy' },
  { id: '5', topic: 'Unit 2: Karnaugh Maps (K-Maps)', subject: 'Digital Electronics', month: 'October', contentType: 'Syllabus Unit', estimatedHours: 6, difficulty: 'Medium' },
  { id: '6', topic: 'Control Systems: Block Diagram Reduction', subject: 'Control Systems', month: 'October', contentType: 'Syllabus Unit', estimatedHours: 8, difficulty: 'Hard' },
  { id: '7', topic: 'Mid-Sem Exam Comprehensive Review', subject: 'Digital Electronics', month: 'October', contentType: 'Exam Preparation', estimatedHours: 10, difficulty: 'Hard' },
  { id: '8', topic: 'Assignment 2: State Space Analysis', subject: 'Control Systems', month: 'October', contentType: 'Assignment', estimatedHours: 4, difficulty: 'Medium' },
  { id: '9', topic: 'Unit 3: Flip-Flops & Counters', subject: 'Digital Electronics', month: 'November', contentType: 'Syllabus Unit', estimatedHours: 7, difficulty: 'Hard' },
  { id: '10', topic: 'Python OOP & Exception Handling', subject: 'Python Programming', month: 'November', contentType: 'Syllabus Unit', estimatedHours: 5, difficulty: 'Medium' },
  { id: '11', topic: 'Fourier Series & Transforms', subject: 'Math III', month: 'November', contentType: 'Syllabus Unit', estimatedHours: 9, difficulty: 'Hard' },
  { id: '12', topic: 'Mini Project Submission & Viva', subject: 'Python Programming', month: 'November', contentType: 'Assignment', estimatedHours: 12, difficulty: 'Hard' },
  { id: '13', topic: 'End-Sem Final Revisions', subject: 'Control Systems', month: 'December', contentType: 'Exam Preparation', estimatedHours: 15, difficulty: 'Hard' },
  { id: '14', topic: 'Final Lab Practical Exam', subject: 'Digital Electronics', month: 'December', contentType: 'Lab Experiment', estimatedHours: 3, difficulty: 'Medium' }
];

const StudyMaterialClassifierPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'upload' | 'text'>('upload');
  const [rawText, setRawText] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [classifiedData, setClassifiedData] = useState<ClassifiedItem[] | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<string>('All');
  const [synced, setSynced] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const runSampleDataset = () => {
    setFileName('Engineering_Semester5_Dataset.json');
    runClassification(SAMPLE_ENGINEERING_DATASET);
  };

  const runClassification = (datasetToUse?: ClassifiedItem[]) => {
    setAnalyzing(true);
    setClassifiedData(null);
    setSynced(false);

    setTimeout(() => {
      setClassifiedData(datasetToUse || SAMPLE_ENGINEERING_DATASET);
      setAnalyzing(false);
    }, 1500);
  };

  const handleSyncToPlanner = () => {
    setSynced(true);
    setTimeout(() => {
      navigate('/app/planner');
    }, 1500);
  };

  const months = ['All', 'September', 'October', 'November', 'December'];

  const filteredItems = (classifiedData || []).filter(item => 
    selectedMonth === 'All' || item.month === selectedMonth
  );

  return (
    <div className="space-y-8 page-transition pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Database className="w-8 h-8 text-blue-600" />
            AI Study Material & Dataset Classifier
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Upload datasets, syllabus files, or course notes. AI segregates and classifies them into monthly study calendars automatically.</p>
        </div>
        <button 
          onClick={runSampleDataset}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200 glow-hover text-sm"
        >
          <Zap className="w-4 h-4 text-amber-300" />
          Load Engineering Dataset
        </button>
      </div>

      {/* Upload & Input Card */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 space-y-6">
        <div className="flex gap-2 border-b border-slate-100 pb-3">
          <button 
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'upload' ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Dataset / File Upload (.json, .csv, .pdf)
          </button>
          <button 
            onClick={() => setActiveTab('text')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'text' ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Paste Raw Syllabus / Notes
          </button>
        </div>

        {activeTab === 'upload' ? (
          <div className="border-2 border-dashed border-slate-200 rounded-3xl p-10 text-center space-y-4 hover:border-blue-400 transition-colors relative bg-slate-50/50">
            <input 
              type="file" 
              accept=".json,.csv,.pdf,.txt"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto text-blue-600">
              <UploadCloud className="w-8 h-8" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-base">
                {fileName ? `Loaded File: ${fileName}` : 'Drop study dataset files here or click to browse'}
              </p>
              <p className="text-xs text-slate-400 font-medium mt-1">Supports JSON datasets, CSV course outlines, PDF syllabi, and text notes</p>
            </div>
          </div>
        ) : (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Paste Course Topics or Lecture Outline</label>
            <textarea 
              rows={5}
              placeholder="Paste course syllabus or topic list here (e.g., Unit 1 Digital Logic, Unit 2 K-Maps, Lab 1 OpAmps...)"
              value={rawText}
              onChange={e => setRawText(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-mono text-xs"
            />
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button 
            onClick={() => runClassification()}
            disabled={analyzing}
            className="py-3 px-8 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-lg shadow-blue-200 flex items-center gap-2 glow-hover disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {analyzing ? 'AI Classifying Dataset...' : 'Segregate & Classify Dataset'}
          </button>
        </div>
      </div>

      {/* Analyzing Progress State */}
      {analyzing && (
        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-4 animate-modal text-center">
          <RefreshCw className="w-8 h-8 text-blue-400 animate-spin mx-auto" />
          <h3 className="text-xl font-bold">Analyzing & Segregating Study Material...</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Extracting subjects, difficulty rankings, estimated study hours, and mapping topics into monthly study buckets.
          </p>
        </div>
      )}

      {/* Classified Results View */}
      {classifiedData && !analyzing && (
        <div className="space-y-6 animate-modal">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                Dataset Classified Successfully
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Found {classifiedData.length} topics across 4 engineering subjects, organized into monthly study buckets.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={handleSyncToPlanner}
                disabled={synced}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg shadow-emerald-200 glow-hover"
              >
                <Calendar className="w-4 h-4" />
                {synced ? 'Synced to Study Planner!' : 'Sync Plan to Study Planner'}
              </button>
            </div>
          </div>

          {/* Month Filters */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            {months.map(m => (
              <button
                key={m}
                onClick={() => setSelectedMonth(m)}
                className={`px-5 py-2.5 rounded-xl font-bold text-xs capitalize transition-all ${
                  selectedMonth === m 
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                    : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                {m} Bucket {m !== 'All' ? `(${classifiedData.filter(i => i.month === m).length})` : ''}
              </button>
            ))}
          </div>

          {/* Segregated Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group">
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md">
                      {item.month} Bucket
                    </span>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${
                      item.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-600' :
                      item.difficulty === 'Medium' ? 'bg-amber-50 text-amber-600' :
                      'bg-rose-50 text-rose-600'
                    }`}>
                      {item.difficulty}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-400">{item.subject}</span>
                    <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-0.5">
                      {item.topic}
                    </h4>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    Est. {item.estimatedHours} Hours
                  </span>
                  <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold uppercase">
                    {item.contentType}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyMaterialClassifierPage;
