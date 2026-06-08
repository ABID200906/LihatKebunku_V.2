import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, SystemMetrics, ControlsState } from '../types';
import { 
  Sparkles, 
  Send, 
  Brain, 
  Thermometer, 
  Droplet,
  Waves,
  RefreshCw,
  HelpCircle,
  FileText
} from 'lucide-react';

interface AIViewProps {
  metrics: SystemMetrics;
  controls: ControlsState;
  onSendMessage: (text: string) => Promise<string>;
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export default function AIView({ metrics, controls, onSendMessage, chatHistory, setChatHistory }: AIViewProps) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const reply = await onSendMessage(textToSend);
      const aiMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: 'model',
        text: reply,
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: 'model',
        text: 'Maaf, terjadi gangguan jaringan saat menghubungi AI LihatKebunku. Silakan coba sesaat lagi, atau pastikan API Key Anda sudah dimasukkan.',
        timestamp: new Date()
      };
      setChatHistory(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const quickPrompts = [
    { label: 'Cek Kesehatan pH Kolam', text: 'Bagaimana kondisi pH kolam saya saat ini dan apa pengaruhnya bagi tanaman kangkung atau selada?' },
    { label: 'Suhu Optimal Ikan Nila', text: 'Berapakah suhu ideal untuk ikan nila dan mas dalam aquaponics? Bagaimana cara mengaturnya?' },
    { label: 'Mengurangi Daun Menguning', text: 'Mengapa daun sayur selada saya menguning di aquaponics? Apa solusinya?' },
    { label: 'Saran Setelan Pompa', text: 'Berapakah kecepatan aliran pompa air yang ideal untuk sirkulasi filtrasi bio-filter saya?' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[580px]">
      
      {/* Left Col: Overview context cards */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm">
          <div className="flex items-center gap-2 text-emerald-950 font-black text-sm">
            <Brain className="text-emerald-600 h-4 w-4" /> Gizi Asisten AI
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed mt-2">
            LihatKebunku AI menganalisis parameter sensor kolam Anda secara real-time untuk mendiagnosis kesehatan biologis ikan dan sayuran.
          </p>
        </div>

        {/* Current Context Details */}
        <div className="bg-white p-5 rounded-3xl border border-emerald-100 shadow-sm space-y-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">IoT Sensor Context</span>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs bg-slate-50/80 p-2.5 rounded-xl border border-slate-100/50">
              <span className="text-slate-600 flex items-center gap-1.5"><Thermometer className="h-3.5 w-3.5 text-orange-500" /> Suhu Air</span>
              <span className="font-bold text-emerald-900">{metrics.waterTemp}°C</span>
            </div>
            
            <div className="flex items-center justify-between text-xs bg-slate-50/80 p-2.5 rounded-xl border border-slate-100/50">
              <span className="text-slate-600 flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-purple-500" /> pH Air</span>
              <span className="font-bold text-emerald-900">{metrics.phLevel}</span>
            </div>

            <div className="flex items-center justify-between text-xs bg-slate-50/80 p-2.5 rounded-xl border border-slate-100/50">
              <span className="text-slate-600 flex items-center gap-1.5"><Waves className="h-3.5 w-3.5 text-blue-500" /> Tinggi Air</span>
              <span className="font-bold text-emerald-900">{metrics.waterLevel}%</span>
            </div>
            
            <div className="flex items-center justify-between text-xs bg-slate-50/80 p-2.5 rounded-xl border border-slate-100/50">
              <span className="text-slate-600 flex items-center gap-1.5"><Droplet className="h-3.5 w-3.5 text-emerald-500" /> Kelembaban</span>
              <span className="font-bold text-emerald-900">{metrics.humidity}%</span>
            </div>
          </div>

          <div className="text-[10px] bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-100/70">
            💡 Parameter di atas dilampirkan otomatis setiap kali Anda bertanya kepada AI.
          </div>
        </div>
      </div>

      {/* Right Col: Interactive Chat Room */}
      <div className="lg:col-span-3 bg-white rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between overflow-hidden">
        {/* Chat Room Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-white/10">
              <Sparkles className="h-5 w-5 text-emerald-200 animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-bold"> LihatKebunku AI Smart Companion</h2>
              <span className="text-[10px] text-emerald-100 block font-medium">Asisten Cerdas Anda • Aktif Menganalisis</span>
            </div>
          </div>

          <button 
            onClick={() => setChatHistory([
              {
                id: 'welcome',
                role: 'model',
                text: 'Halo! Selamat bertemu di **LihatKebunku AI Smart Companion**! 🌿🐟\n\nSaya telah memuat data sensor terkini dari mesin IoT Anda. Silakan klik salah satu tombol saran pertanyaan di bawah, atau tanyakan apa pun mengenai kesehatan ikan nila/mas Anda, serta kangkung/selada di kebun Anda!',
                timestamp: new Date()
              }
            ])}
            title="Mulai Ulang Percakapan"
            className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-all cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>

        {/* Messages list with scroll */}
        <div className="flex-grow p-6 overflow-y-auto space-y-4 max-h-[350px] min-h-[350px] bg-slate-50/50">
          {chatHistory.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex flex-col max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
              }`}
            >
              <div className={`p-4 rounded-3xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-emerald-600 text-white rounded-tr-none shadow-md shadow-emerald-700/5'
                  : 'bg-white text-slate-800 border border-slate-100/90 rounded-tl-none shadow-sm'
              }`}>
                {/* Format paragraphs or list style natively with linebreaks */}
                <div className="whitespace-pre-wrap leading-relaxed">
                  {msg.text.split('\n\n').map((para, i) => {
                    // Check if it is bullet list
                    if (para.trim().startsWith('-') || para.trim().startsWith('*') || para.trim().match(/^\d+\./)) {
                      return (
                        <div key={i} className="mb-2 last:mb-0 space-y-1">
                          {para.split('\n').map((line, li) => {
                            const cleanLine = line.replace(/^[-*]\s*/, '• ').replace(/\*\*(.*?)\*\*/g, '$1');
                            return <p key={li}>{cleanLine}</p>;
                          })}
                        </div>
                      );
                    }
                    
                    // Simple replacement of basic formatting **bold**
                    const formatted = para.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                    return (
                      <p 
                        key={i} 
                        className="mb-2 last:mb-0"
                        dangerouslySetInnerHTML={{ __html: formatted }}
                      />
                    );
                  })}
                </div>
              </div>
              <span className="text-[9px] text-slate-400 mt-1 px-1 font-medium">
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex flex-col items-start max-w-[80%] mr-auto">
              <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-slate-100/90 shadow-sm flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Memproses data sensor & merumuskan saran...</span>
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick query chips */}
        <div className="p-4 border-t border-slate-100 bg-white">
          <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-2 block flex items-center gap-1">
            <HelpCircle className="h-3 w-3" /> Rekomendasi Pertanyaan Cepat:
          </span>
          <div className="flex flex-wrap gap-2">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(p.text)}
                disabled={loading}
                className="bg-emerald-50/60 hover:bg-emerald-100 active:scale-95 disabled:opacity-50 text-emerald-800 text-[11px] font-bold px-3 py-1.5 rounded-full border border-emerald-100/70 transition-all cursor-pointer text-left"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input box */}
        <form onSubmit={handleSubmit} className="border-t border-slate-100 p-4 bg-white flex gap-3">
          <input
            type="text"
            placeholder="Tanyakan kesehatan ikan nila, pH tinggi, daun kangkung menguning..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            className="flex-grow bg-slate-50 text-sm px-4 py-3 rounded-2xl border border-slate-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 text-slate-800 placeholder:text-slate-400 font-medium disabled:opacity-50 transition-all"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white disabled:opacity-50 disabled:scale-100 w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-md shadow-emerald-600/10 cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>
    </div>
  );
}
