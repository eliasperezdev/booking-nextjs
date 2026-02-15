import CourtCard from "../components/CourtCard";

const MOCK_COURTS = [
  {
    id: "c1",
    name: "Cancha 1 - La Techada",
    type: "Futbol" as const,
    features: ["Césped Sintético", "Techada", "Iluminación LED"],
    price: 15000,
    imageUrl: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&q=80&w=600",
    availableSlots: ["16:00", "17:00", "22:00", "23:00"],
  },
  {
    id: "c2",
    name: "Cancha Central - Padel",
    type: "Padel" as const,
    features: ["Cristal Panorámico", "Césped Azul", "Outdoor"],
    price: 12000,
    imageUrl: "https://images.unsplash.com/photo-1620165074212-057d3896561e?auto=format&fit=crop&q=80&w=600",
    availableSlots: ["18:00", "19:30", "21:00"],
  },
  {
    id: "s1",
    name: "Salón VIP Eventos",
    type: "Salon" as const,
    features: ["Capacidad 50p", "Aire Acondicionado", "Cocina", "Proyector"],
    price: 50000,
    imageUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600",
    availableSlots: ["12:00", "20:00"], // Turnos de 4hs quizás?
  },
];

export default function ResultadosPage({
  searchParams,
}: {
  searchParams: { date?: string; type?: string };
}) {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Disponibilidad para {searchParams.date || "hoy"}
            </h1>
            <p className="text-gray-500 text-sm">
              Mostrando {MOCK_COURTS.length} resultados en Sáenz Peña
            </p>
          </div>
          
          <select className="bg-white border border-gray-300 text-gray-700 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2.5">
            <option>Recomendados</option>
            <option>Menor Precio</option>
            <option>Mayor Precio</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          <aside className="hidden lg:block w-64 shrink-0 space-y-8">
            <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Filtrar por</h3>
              
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700 mb-2 block">Deporte</label>
                <div className="space-y-2">
                  {["Futbol", "Padel", "Voley"].map((t) => (
                    <label key={t} className="flex items-center">
                      <input type="checkbox" className="rounded text-blue-600 focus:ring-blue-500" />
                      <span className="ml-2 text-sm text-gray-600">{t}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                 <label className="text-sm font-medium text-gray-700 mb-2 block">Rango de Precio</label>
                 <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                 <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>$5k</span>
                    <span>$50k</span>
                 </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 space-y-4">
            {MOCK_COURTS.map((court) => (
              <CourtCard key={court.id} court={court} />
            ))}
            
            <div className="pt-8 text-center">
                <button className="text-blue-600 font-medium hover:underline">
                    ¿No encuentras lo que buscas? Cambiar fecha
                </button>
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}