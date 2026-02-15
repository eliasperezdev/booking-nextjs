"use client";

import { useState, useEffect } from "react";
import type { Booking } from "../types/booking";

interface RescheduleModalProps {
  booking: Booking;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (bookingId: string, newDate: string, newTime: string) => void;
}

export default function RescheduleModal({ booking, isOpen, onClose, onConfirm }: RescheduleModalProps) {
  const [newDate, setNewDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);

  useEffect(() => {
    if (newDate) {
      setAvailableSlots(["14:00", "15:00", "18:00", "19:00", "21:00", "22:00"]);
      setSelectedTime(""); 
    }
  }, [newDate]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!newDate || !selectedTime) return;
    
    setIsLoading(true);
    // Simulamos delay de red
    setTimeout(() => {
      onConfirm(booking.id, newDate, selectedTime);
      setIsLoading(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Reprogramar Turno</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 text-sm text-blue-800">
            Estás cambiando tu reserva de <strong>{booking.courtName}</strong> del día 
            <span className="font-semibold block">
               {new Date(booking.date).toLocaleDateString('es-AR')} a las {booking.time}hs
            </span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Elige nueva fecha</label>
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]} 
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
          </div>

          {newDate && (
            <div className="animate-in slide-in-from-top-2 duration-300">
              <label className="block text-sm font-medium text-gray-700 mb-2">Horarios disponibles</label>
              <div className="grid grid-cols-4 gap-2">
                {availableSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-2 px-1 text-sm font-medium rounded-md transition-all ${
                      selectedTime === time
                        ? "bg-blue-600 text-white shadow-md transform scale-105"
                        : "bg-white border border-gray-200 text-gray-700 hover:border-blue-400 hover:text-blue-600"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t border-gray-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedTime || !newDate || isLoading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Guardando...
              </>
            ) : (
              "Confirmar Cambio"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}