"use client";

import { useState } from "react";
import { Sparkles, Key, Bot, Moon } from "lucide-react";

export default function Home() {
  const [sign, setSign] = useState("Koç");
  const [apiKey, setApiKey] = useState("");
  // Arayüzdeki varsayılan modeli de kota dostu klasik modele çektik
  const [modelName, setModelName] = useState("gemini-1.5-flash"); 
  const [horoscope, setHoroscope] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const signs = [
    "Koç", "Boğa", "İkizler", "Yengeç", "Aslan", "Başak",
    "Terazi", "Akrep", "Yay", "Oğlak", "Kova", "Balık"
  ];

  const models = [
    { id: "gemini-3.1-pro", name: "Gemini 3.1 Pro" },
    { id: "gemini-3.0-pro", name: "Gemini 3.0 Pro" },
    { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash" },
    { id: "gemini-2.0-flash", name: "Gemini 2.0 Flash (Kotanızı Kontrol Edin)" },
    { id: "gemini-1.5-pro", name: "Gemini 1.5 Pro" },
    { id: "gemini-1.5-flash", name: "Gemini 1.5 Flash (En Hızlı & Güvenli)" }
  ];

  const generateHoroscope = async () => {
    if (!apiKey) {
      setError("Lütfen API Anahtarı girin.");
      return;
    }

    setLoading(true);
    setError("");
    setHoroscope("");

    try {
      const response = await fetch("http://localhost:8000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sign: sign,
          api_key: apiKey,
          model_name: modelName
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Sunucu hatası.");
      }

      setHoroscope(data.horoscope);
    } catch (err: any) {
      // Hata mesajını arayüzde kırmızı kutuda gösterecek
      setError(`Hata: ${err.message}. Lütfen listeden BİR BAŞKA MODEL seçmeyi deneyin.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center py-12 px-4 selection:bg-indigo-500/30">
      <div className="text-center mb-10 space-y-4">
        <div className="flex justify-center mb-4">
          <Moon className="w-16 h-16 text-indigo-400 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">
          AI Astrologer
        </h1>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 w-full max-w-xl shadow-2xl shadow-indigo-900/20">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-slate-300">
              <Key className="w-4 h-4 text-indigo-400" />
              <span>Gemini API Anahtarı</span>
            </label>
            <input
              type="password"
              placeholder="AIzaSy..."
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all placeholder:text-slate-600"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-medium text-slate-300">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span>Burcunuz</span>
              </label>
              <select
                value={sign}
                onChange={(e) => setSign(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
              >
                {signs.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-sm font-medium text-slate-300">
                <Bot className="w-4 h-4 text-indigo-400" />
                <span>Yapay Zeka Modeli</span>
              </label>
              <select
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none text-sm"
              >
                {models.map((m) => (
                  <option key={m.id} value={m.id}>{m.name}</option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={generateHoroscope}
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-600/50 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-all flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/20"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Yıldızlar Okunuyor...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Yorumu Getir</span>
              </>
            )}
          </button>
        </div>
      </div>

      {horoscope && (
        <div className="mt-8 bg-slate-900/50 border border-indigo-500/30 rounded-2xl p-6 md:p-8 w-full max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center space-x-3 mb-4">
            <Moon className="w-6 h-6 text-indigo-400" />
            <h2 className="text-xl font-semibold text-slate-200">
              Günün Mesajı <span className="text-sm text-slate-500 font-normal ml-2">({modelName})</span>
            </h2>
          </div>
          <div className="prose prose-invert prose-indigo max-w-none text-slate-300 leading-relaxed">
            {horoscope.split('\n').map((paragraph, idx) => (
              <p key={idx} className="mb-4">{paragraph}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}