import Link from "next/link";

interface CourtProps {
  id: string;
  name: string;
  type: "Futbol" | "Padel" | "Voley" | "Salon";
  features: string[];
  price: number;
  imageUrl: string;
  availableSlots: string[]; // Ej: ["18:00", "19:00", "21:00"]
}

export default function CourtCard({ court }: { court: CourtProps }) {
  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col md:flex-row">
      
      <div className="relative h-48 md:h-auto md:w-72 bg-gray-200 shrink-0">
        <img 
          src={court.imageUrl} 
          alt={court.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold uppercase tracking-wide text-gray-700">
          {court.type}
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {court.name}
              </h3>
              <p className="text-sm text-gray-500">Sáenz Peña, Centro</p>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-bold text-gray-900">${court.price}</span>
              <span className="text-xs text-gray-500">por hora</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {court.features.map((feature, index) => (
              <span 
                key={index} 
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <span className="text-sm font-semibold text-gray-700 mb-2 block">
            Horarios disponibles para hoy:
          </span>
          <div className="flex flex-wrap gap-2">
            {court.availableSlots.length > 0 ? (
              court.availableSlots.map((time) => (
                <button
                  key={time}
                  className="px-4 py-2 bg-white border border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 hover:text-blue-700 rounded-lg text-sm font-medium transition-all"
                  // onClick 
                >
                  {time} hs
                </button>
              ))
            ) : (
              <span className="text-sm text-red-500 font-medium">
                No hay turnos disponibles para esta fecha.
              </span>
            )}
          </div>
        </div>
      </div>
      
      <div className="hidden md:flex flex-col justify-center border-l border-gray-100 px-6 bg-gray-50">
        <Link 
          href={`/reserva/${court.id}`}
          className="w-full text-center px-6 py-3 bg-gray-900 hover:bg-black text-white rounded-lg font-medium transition-colors whitespace-nowrap"
        >
          Ver detalles
        </Link>
      </div>
    </div>
  );
}