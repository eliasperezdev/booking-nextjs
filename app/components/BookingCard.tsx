"use client";

import { formatDateFriendly, formatTime } from "../lib/dates";
import { useState } from "react";

type Resource = {
  id: string;
  name: string;
  capacity: number;
};

type Booking = {
  id: string;
  from: string;
  to: string;
  status: string;
  resource: Resource;
};

export default function BookingCard( { booking }: { booking: Booking }) {
  const [isCancelling, setIsCancelling] = useState(false);

  console.log(booking);
  

  const typeConfig = {
    futbol: { color: "border-blue-500", icon: "⚽", label: "Fútbol 5", bg: "bg-blue-50 text-blue-700" },
    padel: { color: "border-green-500", icon: "🎾", label: "Pádel", bg: "bg-green-50 text-green-700" },
    voley: { color: "border-yellow-500", icon: "🏐", label: "Vóley", bg: "bg-yellow-50 text-yellow-700" },
    eventos: { color: "border-purple-500", icon: "🎉", label: "Evento", bg: "bg-purple-50 text-purple-700" },
  };

  const handleCancelClick = () => {
    return
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row mb-4 transition-all hover:shadow-md border-l-4`}>
      
      <div className="p-4 md:w-48 bg-gray-50 flex flex-row md:flex-col justify-between md:justify-center items-center md:border-r border-gray-100 shrink-0">
          <div className="text-center">
          <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Lugar</span>
          <span className="block text-lg font-bold text-gray-900">
            {booking.resource.name}
          </span>
        </div>
        <div className="text-center">
          <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Fecha</span>
          <span className="block text-lg font-bold text-gray-900">
            {formatDateFriendly(booking.from)}
          </span>
        </div>
        <div className="text-center md:mt-2">
           <span className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Hora</span>
           <span className="block text-2xl font-black text-gray-800">{formatTime(booking.from)} a {formatTime(booking.to)}  hs</span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-center">
        <div className="flex justify-between items-start mb-2">
          {booking.status === 'confirmed' && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
              Confirmada
            </span>
          )}
          {booking.status === 'pending' && (
             <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800">
               Pendiente de Pago
             </span>
          )}
        </div>
        
        <h3 className="text-lg font-bold text-gray-900">{}</h3>
      </div>

      <div className="p-4 md:p-6 flex flex-row md:flex-col gap-3 justify-center items-center md:border-l border-gray-100 bg-white">
        <button 
          onClick={handleCancelClick}
          disabled={isCancelling}
          className="w-full md:w-auto px-4 py-2 text-sm font-medium text-red-600 bg-white hover:bg-red-50 rounded-lg focus:outline-none transition-colors disabled:opacity-50"
        >
          {isCancelling ? "Cancelando..." : "Cancelar"}
        </button>
      </div>
    </div>
  );
}