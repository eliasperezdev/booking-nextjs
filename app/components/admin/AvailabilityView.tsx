"use client";

import { useState, useEffect } from "react";
import { getAvailabilityAction } from "@/app/actions/availability";
import CreateAvailabilityModal from "./CreateAvailabilityModal";

interface AvailabilityViewProps {
  resources: { id: string; name: string }[];
}

const DAYS = [
  { id: 1, name: "Lunes" },
  { id: 2, name: "Martes" },
  { id: 3, name: "Miércoles" },
  { id: 4, name: "Jueves" },
  { id: 5, name: "Viernes" },
  { id: 6, name: "Sábado" },
  { id: 0, name: "Domingo" },
];

export default function AvailabilityView({ resources }: AvailabilityViewProps) {
  const [selectedResource, setSelectedResource] = useState(resources[0]?.id || "");
  const [availability, setAvailability] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 1. FUNCIÓN SIMPLE (Sin useCallback para evitar datos viejos)
  const fetchAvailability = async (resourceId: string | number) => {
    if (!resourceId) return;
    
    setIsLoading(true);
    const data = await getAvailabilityAction(resourceId);
    setAvailability(data);
    setIsLoading(false);
  };

  // 2. Efecto de Carga Inicial (Solo una vez al montar)
  useEffect(() => {
    if (resources[0]?.id) {
      fetchAvailability(resources[0].id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  // 3. Handler de Cambio de Pestaña
  const handleResourceChange = (id: string) => {
    setSelectedResource(id);
    fetchAvailability(id);
  };

  // 4. Handler de Éxito (Al guardar en el modal)
  // Al ser una función normal, SIEMPRE lee el 'selectedResource' actual.
  const handleSuccess = () => {
    fetchAvailability(selectedResource);
  };

  const getHoursForDay = (dayId: number) => {
    return availability
      .filter((a) => a.day_of_week === dayId)
      .sort((a, b) => a.from_time.localeCompare(b.from_time));
  };

  const formatTime = (time: string) => time.slice(0, 5);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      
      {/* HEADER RESPONSIVO: Flex-col en móvil, Flex-row en escritorio */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-900">Horarios de Apertura</h1>
          <p className="text-xs md:text-sm text-gray-500">Configura cuándo están disponibles tus canchas.</p>
        </div>

        {/* SELECTOR RESPONSIVO: Scroll horizontal en móviles */}
        <div className="w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0">
          <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-gray-200 shadow-sm min-w-max">
            {resources.map((res) => (
              <button
                key={res.id}
                onClick={() => handleResourceChange(res.id)}
                disabled={isLoading}
                className={`px-3 py-2 md:px-4 rounded-md text-xs md:text-sm font-bold transition-all whitespace-nowrap ${
                  selectedResource === res.id
                    ? "bg-gray-900 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                } ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
              >
                {res.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* BOTÓN CREAR (Alineado a la derecha siempre) */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2 transition-colors text-sm md:text-base"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Agregar Horario
        </button>
      </div>

      {/* GRID RESPONSIVO: 1 col móvil -> 2 tablet -> 3 desktop -> 4 wide */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 transition-opacity duration-200 ${isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
        {DAYS.map((day) => {
          const slots = getHoursForDay(day.id);
          const isOpen = slots.length > 0;

          return (
            <div 
              key={day.id} 
              className={`border rounded-xl p-4 flex flex-col h-full transition-shadow hover:shadow-md ${
                isOpen ? "bg-white border-gray-200 shadow-sm" : "bg-gray-50 border-gray-100 border-dashed"
              }`}
            >
              <div className="flex justify-between items-center mb-3 border-b border-gray-100 pb-2">
                <span className={`font-bold text-base md:text-lg ${isOpen ? "text-gray-900" : "text-gray-400"}`}>
                  {day.name}
                </span>
                {isOpen ? (
                  <span className="text-[10px] uppercase font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    Abierto
                  </span>
                ) : (
                  <span className="text-[10px] uppercase font-bold bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">
                    Cerrado
                  </span>
                )}
              </div>

              <div className="flex-1 space-y-2">
                {isOpen ? (
                  slots.map((slot) => (
                    <div key={slot.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-lg group hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
                      <div className="flex items-center gap-2">
                         <span className="text-xs md:text-sm font-mono font-medium text-gray-700">
                          {formatTime(slot.from_time)} - {formatTime(slot.to_time)}
                        </span>
                      </div>
                      <div className="flex gap-1 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                         {/* En móvil la papelera siempre visible (opacity-100), en PC solo al hover */}
                        <button 
                          title="Eliminar" 
                          onClick={() => alert("Función eliminar pendiente: " + slot.id)} 
                          className="text-red-400 hover:text-red-600 p-1"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 py-6">
                    <span className="text-xl opacity-50">😴</span>
                    <span className="text-xs mt-1">Cerrado</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Renderizado condicional para forzar reinicio del Modal */}
      {isModalOpen && (
        <CreateAvailabilityModal 
          isOpen={true}
          onClose={() => setIsModalOpen(false)}
          resourceId={selectedResource}
          onSuccess={handleSuccess}
        />
      )}
      
    </div>
  );
}