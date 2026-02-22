"use client";

import { useState, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createBookingAction } from "@/app/actions/bookings"; // <--- Importar la action

// Tipos para las props
interface BookingData {
  start: Date;
  end: Date;
  resourceId: string;
}

interface CreateBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void; // Cambiamos esto a void, ya que la action se encarga
  initialData: BookingData | null;
  resources: { id: string; name: string; price: number | string }[]; // price puede venir como string del back
}

const initialState = {
  message: null,
  success: false,
};

// Botón de Submit
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
    >
      {pending && <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />}
      {pending ? "Creando..." : "Crear Reserva"}
    </button>
  );
}

export default function CreateBookingModal({
  isOpen,
  onClose,
  onConfirm,
  initialData,
  resources,
}: CreateBookingModalProps) {
  
  // --- ESTADOS LOCALES ---
  const [clientName, setClientName] = useState("");
  const [price, setPrice] = useState(0);
  const [status, setStatus] = useState("pending");
  const [notes, setNotes] = useState("");
  
  // Fechas y Recurso
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedResourceId, setSelectedResourceId] = useState("");

  // --- SERVER ACTION ---
  const [state, formAction] = useFormState(createBookingAction, initialState);

  // 1. Efecto: Cargar datos iniciales al abrir
  useEffect(() => {
    if (isOpen && initialData) {
      // Convertir fechas de JS a strings para inputs (YYYY-MM-DD)
      const start = initialData.start;
      const end = initialData.end;
      
      // Ajuste de zona horaria simple para que no se reste un día al mostrar
      const localDate = start.toLocaleDateString('en-CA'); // Formato YYYY-MM-DD local
      const startH = start.getHours().toString().padStart(2, '0');
      const startM = start.getMinutes().toString().padStart(2, '0');
      const endH = end.getHours().toString().padStart(2, '0');
      const endM = end.getMinutes().toString().padStart(2, '0');

      setDate(localDate);
      setStartTime(`${startH}:${startM}`);
      setEndTime(`${endH}:${endM}`);
      setSelectedResourceId(initialData.resourceId);
      
      // Calcular precio
      const res = resources.find(r => r.id === initialData.resourceId);
      const resPrice = res ? Number(res.price) : 0;
      setPrice(resPrice);
      
      // Reset
      setClientName("");
      setStatus("pending");
      setNotes("");
    }
  }, [isOpen, initialData, resources]);

  // 2. Efecto: Manejar éxito de la Server Action
  useEffect(() => {
    if (state.success) {
      onConfirm(); // Refrescar calendario
      onClose();   // Cerrar modal
      // alert("Reserva creada"); 
    }
  }, [state.success, onConfirm, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <form 
        action={formAction} // <--- Conectado a Server Action
        className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center shrink-0 bg-gray-50 rounded-t-xl">
          <h3 className="text-lg font-bold text-gray-900">Nueva Reserva</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        {/* BODY */}
        <div className="p-5 overflow-y-auto space-y-4 custom-scrollbar">
          
          {/* Mensaje de Error */}
          {state.message && !state.success && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
              ⚠️ {state.message}
            </div>
          )}

          {/* Recurso */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cancha / Salón</label>
            <select
              name="resourceId" // Importante para formData
              value={selectedResourceId}
              onChange={(e) => setSelectedResourceId(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-2 border bg-gray-50 font-medium"
            >
              {resources.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          {/* Cliente (Visual - No se guarda aun en DB) */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">
              Nombre del Cliente <span className="text-gray-400 font-normal">(Nota visual)</span>
            </label>
            <input
              type="text"
              name="clientName" // Enviamos aunque el back lo ignore por ahora
              required
              autoFocus
              placeholder="Ej: Juan Perez"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-3 text-lg font-semibold border focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Fecha y Hora */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha</label>
              <input
                type="date"
                name="date"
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
                name="startTime"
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
                name="endTime"
                required
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full border-gray-300 rounded-lg p-2 border"
              />
            </div>
          </div>

          {/* Precio (Visual) */}
          <div className="grid grid-cols-2 gap-3 pt-2">
             <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Precio Estimado</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-500">$</span>
                  <input
                    type="number"
                    value={price}
                    readOnly // Solo lectura por ahora
                    className="w-full border-gray-300 rounded-lg pl-7 p-2 border font-mono font-bold text-gray-800 bg-gray-50"
                  />
                </div>
             </div>
             <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Estado</label>
                 <div className="p-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-bold border border-yellow-200">
                   🟡 Pendiente
                 </div>
             </div>
          </div>

          {/* Notas (Visual) */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Notas Internas</label>
            <textarea
              name="notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-2 border resize-none text-sm"
              placeholder="Ej: Seña pagada..."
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
          
          <SubmitButton />
        </div>
      </form>
    </div>
  );
}