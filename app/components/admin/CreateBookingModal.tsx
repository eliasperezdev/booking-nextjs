"use client";

import { useState, useEffect } from "react";

// Tipos para las props
interface BookingData {
  start: Date;
  end: Date;
  resourceId: string;
}

interface CreateBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (booking: any) => void;
  initialData: BookingData | null;
  resources: { id: string; name: string; price: number }[]; // Añadimos precio base al recurso
}

export default function CreateBookingModal({
  isOpen,
  onClose,
  onConfirm,
  initialData,
  resources,
}: CreateBookingModalProps) {
  // Estados del Formulario
  const [clientName, setClientName] = useState("");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState<"confirmed" | "pending">("pending");
  const [notes, setNotes] = useState("");
  
  // Estados de Fecha/Hora (Desglosamos la fecha para los inputs)
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedResourceId, setSelectedResourceId] = useState("");

  // Efecto: Cuando se abre el modal con datos, pre-llenamos todo
  useEffect(() => {
    if (isOpen && initialData) {
      // 1. Formatear fechas para los inputs HTML (YYYY-MM-DD y HH:mm)
      const start = initialData.start;
      const end = initialData.end;
      
      setDate(start.toISOString().split("T")[0]); // 2026-02-13
      setStartTime(start.toTimeString().slice(0, 5)); // 14:00
      setEndTime(end.toTimeString().slice(0, 5));     // 15:00
      setSelectedResourceId(initialData.resourceId);
      
      // 2. Calcular Precio Estimado (Ej: 1 hora = 1 precio base)
      const durationHours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
      const resourcePrice = resources.find(r => r.id === initialData.resourceId)?.price || 15000;
      setPrice(Math.round(resourcePrice * durationHours));
      
      // Resetear campos manuales
      setClientName("");
      setStatus("pending");
    }
  }, [isOpen, initialData, resources]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Armamos el objeto final
    const newBooking = {
      resourceId: selectedResourceId,
      title: clientName, // FullCalendar usa 'title'
      start: `${date}T${startTime}:00`,
      end: `${date}T${endTime}:00`,
      color: status === "confirmed" ? "#2563EB" : "#FBBF24", // Azul o Amarillo
      textColor: status === "confirmed" ? "#FFF" : "#000",
      extendedProps: { price, status, notes } // Datos extra para tu backend
    };
    
    onConfirm(newBooking);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <form 
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center shrink-0 bg-gray-50 rounded-t-xl">
          <h3 className="text-lg font-bold text-gray-900">Nueva Reserva</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        {/* BODY SCROLLABLE */}
        <div className="p-5 overflow-y-auto space-y-4 custom-scrollbar">
          
          {/* Recurso */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cancha / Salón</label>
            <select
              value={selectedResourceId}
              onChange={(e) => setSelectedResourceId(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-2 border bg-gray-50 font-medium"
            >
              {resources.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          {/* Cliente (Input Grande) */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Nombre del Cliente</label>
            <input
              type="text"
              required
              autoFocus
              placeholder="Ej: Juan Perez"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-3 text-lg font-semibold border focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Fecha y Hora (Grid) */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border-gray-300 rounded-lg p-2 border"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Desde</label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full border-gray-300 rounded-lg p-2 border"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Hasta</label>
              <input
                type="time"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full border-gray-300 rounded-lg p-2 border"
              />
            </div>
          </div>

          {/* Precio y Estado */}
          <div className="grid grid-cols-2 gap-3 pt-2">
             <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Precio Total</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full border-gray-300 rounded-lg pl-7 p-2 border font-mono font-bold text-gray-800"
                  />
                </div>
             </div>
             <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Estado Pago</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className={`w-full rounded-lg p-2 border font-bold ${
                    status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                  }`}
                >
                  <option value="pending">🟡 Pendiente</option>
                  <option value="confirmed">🔵 Pagado / Seña</option>
                </select>
             </div>
          </div>

          {/* Notas */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Notas Internas</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-2 border resize-none text-sm"
              placeholder="Ej: Trae pelota propia, pide pechera..."
            />
          </div>

        </div>

        {/* FOOTER */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-xl shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-6 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md"
          >
            Crear Reserva
          </button>
        </div>
      </form>
    </div>
  );
}