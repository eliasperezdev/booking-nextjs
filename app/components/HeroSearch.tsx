'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type SearchType = "sport" | "event";

export default function HeroSearch({ resources }: { resources: any }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<SearchType>("sport");


  
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [resource, setResource] = useState<number | null>(null);

  useEffect(() => {
    if (resources?.data?.length > 0) {
      setResource(resources.data[0].id);
    }
  }, [resources?.data]);

  const hours = Array.from({ length: 16 }, (_, i) => i + 8); 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!date) {
      alert("Por favor selecciona una fecha");
      return;
    }

    const params = new URLSearchParams();
    params.set("date", date);
    params.set("resourceId", resource?.toString() || "");
    if (time) params.set("time", time);

    console.log(`/search?${params.toString()}`);
    router.push(`/search?${params.toString()}`);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 translate-y-8 relative z-10">
      
      <div className="flex space-x-2 mb-2">
        <button
          onClick={() => setActiveTab("sport")}
          type="button"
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
          type="button"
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
                <select
                  value={resource ?? ""}
                   onChange={(e) => setResource(Number(e.target.value))}
                  className="w-full bg-transparent font-bold text-lg text-gray-800 focus:outline-none appearance-none cursor-pointer py-1"
                >
                  {resources.data.map((res: any) => (
                    <option key={res.id} value={res.id}>
                      {res.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
             <div className="relative flex-1 p-4 md:border-r border-gray-100 hover:bg-gray-50 transition-colors">
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
                 Tipo de Evento
               </label>
               <select className="w-full bg-transparent font-bold text-lg text-gray-800 focus:outline-none appearance-none cursor-pointer py-1">
                 <option>🎂 Cumpleaños</option>
                 <option>🏆 Torneo</option>
                 <option>💼 Empresarial</option>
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
              min={today}
              required
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent font-bold text-lg text-gray-800 focus:outline-none cursor-pointer py-1"
            />
          </div>

          <div className="relative flex-1 p-4 hover:bg-gray-50 transition-colors">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Hora (Opcional)
            </label>
            <div className="flex items-center">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent font-bold text-lg text-gray-800 focus:outline-none appearance-none cursor-pointer py-1"
              >
                <option value="">-- Cualquiera --</option>
                {hours.map((h) => (
                  <option key={h} value={h}>
                    {h}:00 hs
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-3 md:pr-3">
            <button
              type="submit"
              className="w-full md:w-auto bg-gray-900 hover:bg-black text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 transform active:scale-95"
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