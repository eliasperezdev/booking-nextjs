"use client";

import { useState } from "react";

type SearchType = "sport" | "event";

export default function HeroSearch() {
  const [activeTab, setActiveTab] = useState<SearchType>("sport");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [activity, setActivity] = useState("futbol5");

  const hours = Array.from({ length: 12 }, (_, i) => i + 12);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ activeTab, activity, date, time });
    alert(`Buscando turno para: ${activity} el ${date} a las ${time}:00hs`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 translate-y-8 relative z-10">
      <div className="flex space-x-2 mb-2">
        <button
          onClick={() => setActiveTab("sport")}
          className={`flex items-center px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeTab === "sport"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white/90 text-gray-600 hover:bg-white backdrop-blur-sm"
          }`}
        >
          <span>⚽ Deportes</span>
        </button>
        <button
          onClick={() => setActiveTab("event")}
          className={`flex items-center px-6 py-2 rounded-full text-sm font-medium transition-colors ${
            activeTab === "event"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-white/90 text-gray-600 hover:bg-white backdrop-blur-sm"
          }`}
        >
          <span>🎉 Eventos</span>
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 md:p-0 overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center">
          
          {activeTab === "sport" ? (
            <div className="relative flex-1 p-4 md:border-r border-gray-100 hover:bg-gray-50 transition-colors group">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                ¿Qué jugamos?
              </label>
              <div className="flex items-center">
                <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-transparent font-semibold text-gray-800 focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="futbol5">Fútbol 5</option>
                  <option value="padel">Pádel</option>
                  <option value="voley">Vóley</option>
                </select>
              </div>
            </div>
          ) : (
             <div className="relative flex-1 p-4 md:border-r border-gray-100 hover:bg-gray-50 transition-colors">
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                 Tipo de Evento
               </label>
               <select className="w-full bg-transparent font-semibold text-gray-800 focus:outline-none appearance-none cursor-pointer">
                 <option>Cumpleaños</option>
                 <option>Torneo</option>
                 <option>Empresarial</option>
               </select>
             </div>
          )}

          <div className="relative flex-1 p-4 md:border-r border-gray-100 hover:bg-gray-50 transition-colors">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Fecha
            </label>
            <input
              type="date"
              value={date}
              min={new Date().toISOString().split("T")[0]}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent font-semibold text-gray-800 focus:outline-none cursor-pointer"
            />
          </div>

          <div className="relative flex-1 p-4 hover:bg-gray-50 transition-colors">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Hora Entrada
            </label>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent font-semibold text-gray-800 focus:outline-none appearance-none cursor-pointer"
              >
                <option value="">Seleccionar...</option>
                {hours.map((h) => (
                  <option key={h} value={h}>
                    {h}:00 hs
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-2 md:pr-2">
            <button
              type="submit"
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Buscar</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}