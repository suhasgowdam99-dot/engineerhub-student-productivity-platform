import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  BookOpen, 
  Zap, 
  HelpCircle, 
  FileText,
  MessageSquare,
  Plus
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const AIAssistant: React.FC = () => {
  const initialMessage = {
    role: 'ai' as const,
    content: "Hello! I'm your EngineerHub Study Assistant. How can I help you with your engineering studies today? I can explain concepts, solve formulas, or generate practice viva questions."
  };

  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([initialMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendPrompt = (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg = text.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    setTimeout(() => {
      let aiResponse = "That's an interesting technical question. In engineering terms, ";
      
      if (userMsg.toLowerCase().includes('kirchhoff')) {
        aiResponse = "Kirchhoff's Voltage Law (KVL) states that the directed sum of the potential differences (voltages) around any closed loop is zero.\n\n**Formula:** ΣV = 0\n\n**Example:** In a series circuit with a 10V source and two resistors, the sum of voltage drops across the resistors will equal 10V.\n\n**Application:** Used for circuit analysis and determining unknown voltages in complex networks.";
      } else if (userMsg.toLowerCase().includes('viva') || userMsg.toLowerCase().includes('os')) {
        aiResponse = "Here are key Operating Systems Viva questions:\n1. Explain kernel space vs user space memory execution.\n2. What is virtual memory and paging?\n3. Define deadlock and its 4 Coffman conditions.\n4. Compare preemptive and non-preemptive CPU scheduling.";
      } else if (userMsg.toLowerCase().includes('bernoulli')) {
        aiResponse = "Bernoulli's Principle states that an increase in the speed of a fluid occurs simultaneously with a decrease in static pressure or fluid potential energy.\n\n**Equation:** P + ½ρv² + ρgh = constant\n\n**Applications:** Aircraft wing lift, Venturi meters, and carburetor fuel flow systems.";
      } else {
        aiResponse += "I've analyzed your query. Based on standard engineering principles, you should focus on the fundamental parameters, boundary conditions, and the governing differential equations for this specific case. Would you like me to provide a step-by-step example?";
      }

      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      setLoading(false);
    }, 1200);
  };

  const handleResetChat = () => {
    setMessages([initialMessage]);
    setInput('');
  };

  const suggestions = [
    { icon: HelpCircle, text: "Explain Kirchhoff's Voltage Law" },
    { icon: Zap, text: "Common Viva questions for OS" },
    { icon: BookOpen, text: "Summarize Unit 2 of Control Systems" },
    { icon: FileText, text: "Explain Bernoulli's principle" }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-160px)] max-w-5xl mx-auto page-transition">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <Bot className="w-8 h-8 text-blue-600" />
            AI Study Assistant
          </h1>
          <p className="text-slate-500 mt-1 font-medium">Your personal engineering tutor, available 24/7.</p>
        </div>
        <button 
          onClick={handleResetChat}
          className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm glow-hover"
        >
          <Plus className="w-4 h-4" /> New Chat
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col relative">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
          {messages.map((msg, i) => (
            <div 
              key={i} 
              className={cn(
                "flex max-w-[85%] animate-modal duration-300",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center",
                msg.role === 'user' ? "bg-blue-600 ml-3" : "bg-slate-100 mr-3"
              )}>
                {msg.role === 'user' ? <MessageSquare className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-blue-600" />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap",
                msg.role === 'user' 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                  : "bg-slate-50 text-slate-800 border border-slate-100"
              )}>
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex mr-auto max-w-[85%] items-center gap-3 animate-modal">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
                <Bot className="w-4 h-4 text-blue-600 animate-pulse" />
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex gap-1">
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-slate-100 bg-white">
          {messages.length === 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {suggestions.map((s, i) => (
                <button 
                  key={i}
                  onClick={() => handleSendPrompt(s.text)}
                  className="p-3 text-left bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-100 rounded-xl transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <s.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-xs font-bold text-slate-600 group-hover:text-blue-700">{s.text}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="relative">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && handleSendPrompt(input)}
              placeholder="Ask a technical question or for study help..."
              className="w-full pl-6 pr-14 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all font-medium text-slate-900 text-sm"
            />
            <button 
              onClick={() => handleSendPrompt(input)}
              disabled={!input.trim() || loading}
              className="absolute right-2 top-2 p-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:opacity-50 transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-center gap-4">
            <p className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> Powered by EngineerHub AI
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
