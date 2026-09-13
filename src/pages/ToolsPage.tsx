import React, { useState } from 'react';
import { 
  Wrench, 
  Zap, 
  Calculator, 
  Settings, 
  ArrowRightLeft, 
  LayoutGrid,
  Search,
  ChevronRight,
  Cpu,
  X,
  CheckCircle2
} from 'lucide-react';

const ToolsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'electrical' | 'math' | 'general'>('electrical');
  const [searchTerm, setSearchTerm] = useState('');
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestText, setRequestText] = useState('');
  const [requestSent, setRequestSent] = useState(false);

  const toolCategories = [
    { 
      id: 'electrical', 
      name: 'Electrical & Electronics', 
      icon: Zap, 
      tools: [
        { name: "Ohm's Law", desc: "Calculate V, I, R, or P", params: ["Voltage (V)", "Current (I)", "Resistance (R)"] },
        { name: "Resistor Color Code", desc: "Identify resistance from 4-band colors", params: ["Band 1 (0-9)", "Band 2 (0-9)", "Multiplier 10^x"] },
        { name: "Series/Parallel Resistors", desc: "Equivalent resistance calculation", params: ["Resistor R1 (Ω)", "Resistor R2 (Ω)", "Resistor R3 (Ω)"] },
        { name: "Voltage Divider", desc: "Calculate Vout given Vin and resistor network", params: ["Input Voltage Vin (V)", "R1 (Ω)", "R2 (Ω)"] },
        { name: "RC Time Constant", desc: "Calculate RC time constant (τ = R * C)", params: ["Resistance R (Ω)", "Capacitance C (µF)"] }
      ]
    },
    { 
      id: 'math', 
      name: 'Mathematics', 
      icon: Calculator, 
      tools: [
        { name: "Quadratic Solver", desc: "Find roots of ax² + bx + c = 0", params: ["a", "b", "c"] },
        { name: "Matrix Calculator", desc: "2x2 Determinant & Trace", params: ["a11", "a12", "a21", "a22"] },
        { name: "Complex Numbers", desc: "Polar to Rectangular conversion", params: ["Magnitude (r)", "Angle (deg)"] },
        { name: "Percentage Calc", desc: "Change and ratio calculations", params: ["Base Value", "Target Value"] }
      ]
    },
    { 
      id: 'general', 
      name: 'General Engineering', 
      icon: Wrench, 
      tools: [
        { name: "Temperature", desc: "Celsius to Fahrenheit & Kelvin", params: ["Celsius (°C)"] },
        { name: "Unit Converter", desc: "Length (Meters to Feet / Inches)", params: ["Meters (m)"] },
        { name: "Energy Converter", desc: "Joules to kWh & Calories", params: ["Joules (J)"] }
      ]
    }
  ];

  const [selectedTool, setSelectedTool] = useState<any>(null);
  const [toolInputs, setToolInputs] = useState<Record<string, string>>({});
  const [result, setResult] = useState<string | null>(null);

  const calculateTool = () => {
    if (!selectedTool) return;
    const name = selectedTool.name;

    if (name === "Ohm's Law") {
      const v = parseFloat(toolInputs["Voltage (V)"]);
      const i = parseFloat(toolInputs["Current (I)"]);
      const r = parseFloat(toolInputs["Resistance (R)"]);

      if (!isNaN(v) && !isNaN(i)) setResult(`Resistance R = ${(v/i).toFixed(2)} Ω | Power P = ${(v*i).toFixed(2)} W`);
      else if (!isNaN(v) && !isNaN(r)) setResult(`Current I = ${(v/r).toFixed(2)} A | Power P = ${((v*v)/r).toFixed(2)} W`);
      else if (!isNaN(i) && !isNaN(r)) setResult(`Voltage V = ${(i*r).toFixed(2)} V | Power P = ${(i*i*r).toFixed(2)} W`);
      else setResult("Please fill any 2 parameters.");
    } 
    else if (name === "Resistor Color Code") {
      const b1 = parseInt(toolInputs["Band 1 (0-9)"]);
      const b2 = parseInt(toolInputs["Band 2 (0-9)"]);
      const mult = parseInt(toolInputs["Multiplier 10^x"]);

      if (!isNaN(b1) && !isNaN(b2) && !isNaN(mult)) {
        const val = (b1 * 10 + b2) * Math.pow(10, mult);
        setResult(`Resistance = ${val >= 1000 ? (val/1000) + ' kΩ' : val + ' Ω'}`);
      } else setResult("Enter band digits (e.g., 1, 0, 3 for 10kΩ)");
    } 
    else if (name === "Series/Parallel Resistors") {
      const r1 = parseFloat(toolInputs["Resistor R1 (Ω)"]);
      const r2 = parseFloat(toolInputs["Resistor R2 (Ω)"]);
      const r3 = parseFloat(toolInputs["Resistor R3 (Ω)"]) || 0;

      if (!isNaN(r1) && !isNaN(r2)) {
        const rSeries = r1 + r2 + r3;
        const rParallelInv = (1/r1) + (1/r2) + (r3 > 0 ? 1/r3 : 0);
        const rParallel = 1 / rParallelInv;
        setResult(`Series R_eq = ${rSeries.toFixed(2)} Ω | Parallel R_eq = ${rParallel.toFixed(2)} Ω`);
      } else setResult("Enter at least R1 and R2");
    }
    else if (name === "Voltage Divider") {
      const vin = parseFloat(toolInputs["Input Voltage Vin (V)"]);
      const r1 = parseFloat(toolInputs["R1 (Ω)"]);
      const r2 = parseFloat(toolInputs["R2 (Ω)"]);

      if (!isNaN(vin) && !isNaN(r1) && !isNaN(r2)) {
        const vout = vin * (r2 / (r1 + r2));
        setResult(`Vout = ${vout.toFixed(2)} V`);
      } else setResult("Enter Vin, R1, and R2");
    }
    else if (name === "RC Time Constant") {
      const r = parseFloat(toolInputs["Resistance R (Ω)"]);
      const c = parseFloat(toolInputs["Capacitance C (µF)"]);

      if (!isNaN(r) && !isNaN(c)) {
        const tau = r * (c * 1e-6);
        setResult(`Time Constant τ = ${(tau * 1000).toFixed(2)} ms (${tau.toFixed(4)} s)`);
      } else setResult("Enter R and C");
    }
    else if (name === "Quadratic Solver") {
      const a = parseFloat(toolInputs["a"]);
      const b = parseFloat(toolInputs["b"]);
      const c = parseFloat(toolInputs["c"]);

      if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
        const disc = b * b - 4 * a * c;
        if (disc >= 0) {
          const x1 = (-b + Math.sqrt(disc)) / (2 * a);
          const x2 = (-b - Math.sqrt(disc)) / (2 * a);
          setResult(`x1 = ${x1.toFixed(3)}, x2 = ${x2.toFixed(3)}`);
        } else {
          const real = (-b / (2 * a)).toFixed(3);
          const imag = (Math.sqrt(-disc) / (2 * a)).toFixed(3);
          setResult(`x1 = ${real} + ${imag}i, x2 = ${real} - ${imag}i`);
        }
      } else setResult("Enter coefficients a, b, c");
    }
    else if (name === "Matrix Calculator") {
      const a11 = parseFloat(toolInputs["a11"]) || 0;
      const a12 = parseFloat(toolInputs["a12"]) || 0;
      const a21 = parseFloat(toolInputs["a21"]) || 0;
      const a22 = parseFloat(toolInputs["a22"]) || 0;
      const det = a11 * a22 - a12 * a21;
      const trace = a11 + a22;
      setResult(`Determinant = ${det.toFixed(2)} | Trace = ${trace.toFixed(2)}`);
    }
    else if (name === "Complex Numbers") {
      const r = parseFloat(toolInputs["Magnitude (r)"]);
      const deg = parseFloat(toolInputs["Angle (deg)"]);
      if (!isNaN(r) && !isNaN(deg)) {
        const rad = (deg * Math.PI) / 180;
        const real = (r * Math.cos(rad)).toFixed(3);
        const imag = (r * Math.sin(rad)).toFixed(3);
        setResult(`Rectangular = ${real} + ${imag}j`);
      } else setResult("Enter r and deg");
    }
    else if (name === "Percentage Calc") {
      const base = parseFloat(toolInputs["Base Value"]);
      const target = parseFloat(toolInputs["Target Value"]);
      if (!isNaN(base) && !isNaN(target)) {
        const pct = ((target - base) / base) * 100;
        setResult(`Change = ${pct.toFixed(2)}% | Ratio = ${(target/base).toFixed(2)}`);
      } else setResult("Enter base & target");
    }
    else if (name === "Temperature") {
      const c = parseFloat(toolInputs["Celsius (°C)"]);
      if (!isNaN(c)) {
        const f = (c * 9/5) + 32;
        const k = c + 273.15;
        setResult(`${f.toFixed(2)} °F | ${k.toFixed(2)} K`);
      } else setResult("Enter Celsius value");
    }
    else if (name === "Unit Converter") {
      const m = parseFloat(toolInputs["Meters (m)"]);
      if (!isNaN(m)) {
        const ft = m * 3.28084;
        const inch = m * 39.3701;
        setResult(`${ft.toFixed(2)} Feet | ${inch.toFixed(2)} Inches`);
      } else setResult("Enter length in meters");
    }
    else if (name === "Energy Converter") {
      const j = parseFloat(toolInputs["Joules (J)"]);
      if (!isNaN(j)) {
        const kwh = j / 3600000;
        const cal = j / 4.184;
        setResult(`${kwh.toFixed(6)} kWh | ${cal.toFixed(2)} Cal`);
      } else setResult("Enter Joules");
    }
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requestText.trim()) return;
    setRequestSent(true);
    setTimeout(() => {
      setRequestSent(false);
      setIsRequestModalOpen(false);
      setRequestText('');
    }, 2000);
  };

  return (
    <div className="space-y-8 page-transition pb-20">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
          <Wrench className="w-8 h-8 text-blue-600" />
          Engineering Tools & Calculators
        </h1>
        <p className="text-slate-500 mt-1 font-medium">Functional interactive calculators and utilities for engineering subjects.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-72 space-y-4">
          <div className="bg-white p-2 rounded-2xl border border-slate-100 shadow-sm relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search tools..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-transparent border-none outline-none text-sm font-medium"
            />
          </div>

          <nav className="bg-white p-2 rounded-3xl border border-slate-100 shadow-sm space-y-1">
            {toolCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                  activeTab === cat.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <cat.icon className="w-5 h-5" />
                {cat.name}
              </button>
            ))}
          </nav>

          <div 
            onClick={() => setIsRequestModalOpen(true)}
            className="bg-slate-900 rounded-3xl p-6 text-white overflow-hidden relative group cursor-pointer shadow-xl glow-hover"
          >
            <Cpu className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 group-hover:scale-110 transition-transform duration-500" />
            <h4 className="font-bold mb-2">Request a Tool</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Missing a specific calculator? Let us know and we'll build it.</p>
            <button className="text-xs font-black text-blue-400 flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-widest">
              Request Now <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Tools Content */}
        <div className="flex-1 space-y-6">
          {selectedTool ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden animate-modal">
              <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                <div>
                  <button 
                    onClick={() => {setSelectedTool(null); setResult(null); setToolInputs({});}}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest mb-2 flex items-center gap-1"
                  >
                    <ChevronRight className="w-3 h-3 rotate-180" /> Back to Tools
                  </button>
                  <h2 className="text-2xl font-bold text-slate-900">{selectedTool.name}</h2>
                </div>
                <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                  <Calculator className="w-6 h-6" />
                </div>
              </div>
              
              <div className="p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {selectedTool.params.map((param: string) => (
                    <div key={param}>
                      <label className="block text-sm font-bold text-slate-700 mb-2">{param}</label>
                      <input 
                        type="text" 
                        value={toolInputs[param] || ''}
                        onChange={e => setToolInputs({...toolInputs, [param]: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono text-sm"
                        placeholder="Enter value..."
                      />
                    </div>
                  ))}
                </div>

                {result && (
                  <div className="bg-emerald-50 border-2 border-emerald-100 p-6 rounded-3xl text-center animate-modal">
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2">Calculation Result</p>
                    <p className="text-2xl md:text-3xl font-black text-emerald-700 tracking-tight font-mono">{result}</p>
                  </div>
                )}

                <button 
                  onClick={calculateTool}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-3 glow-hover"
                >
                  <Zap className="w-6 h-6" />
                  Calculate Now
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {toolCategories
                .find(c => c.id === activeTab)
                ?.tools.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((tool, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedTool(tool)}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-slate-50 p-2.5 rounded-2xl group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <Settings className="w-6 h-6" />
                    </div>
                    <ArrowRightLeft className="w-5 h-5 text-slate-200 group-hover:text-blue-200 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{tool.name}</h3>
                  <p className="text-sm text-slate-500 font-medium leading-relaxed">{tool.desc}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Request Tool Modal */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsRequestModalOpen(false)}></div>
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl z-10 p-6 space-y-4 animate-modal">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-xl font-bold text-slate-900">Request Custom Tool</h3>
              <button onClick={() => setIsRequestModalOpen(false)} className="p-1 text-slate-400 hover:bg-slate-50 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            {requestSent ? (
              <div className="bg-emerald-50 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-bold text-emerald-800">Request Submitted!</p>
                <p className="text-xs text-emerald-600">Our engineering team will review and add this calculator.</p>
              </div>
            ) : (
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Calculator / Tool Name & Description</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Describe the calculator or formula you'd like added..."
                    value={requestText}
                    onChange={e => setRequestText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-sm shadow-md shadow-blue-200"
                >
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolsPage;
