"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createAvailabilityAction } from "@/app/actions/availability";

interface CreateAvailabilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  resourceId: string | number; // El ID del recurso seleccionado
  onSuccess: () => void; // Callback para refrescar la lista manualmente si hace falta
}

const initialState = {
  message: null,
  success: false,
};

// Días de la semana para el Select (Mismo orden que en la vista)
const DAYS = [
  { id: 1, name: "Lunes" },
  { id: 2, name: "Martes" },
  { id: 3, name: "Miércoles" },
  { id: 4, name: "Jueves" },
  { id: 5, name: "Viernes" },
  { id: 6, name: "Sábado" },
  { id: 0, name: "Domingo" },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="px-6 py-2 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md disabled:opacity-50 flex items-center gap-2"
    >
      {pending && <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />}
      {pending ? "Guardando..." : "Guardar Horario"}
    </button>
  );
}

export default function CreateAvailabilityModal({
  isOpen,
  onClose,
  resourceId,
  onSuccess,
}: CreateAvailabilityModalProps) {
  
  const [state, formAction] = useFormState(createAvailabilityAction, initialState);

  // Efecto: Éxito
  useEffect(() => {
    if (state.success) {
      onSuccess(); // Disparar recarga en el padre
      onClose();   // Cerrar modal
    }
  }, [state.success, onSuccess, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <form 
        action={formAction}
        className="bg-white rounded-xl shadow-2xl w-full max-w-sm flex flex-col animate-in zoom-in-95 duration-200"
      >
        
        {/* INPUT OCULTO: ID del Recurso */}
        <input type="hidden" name="resourceId" value={resourceId} />

        {/* HEADER */}
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-xl">
          <h3 className="text-lg font-bold text-gray-900">Nuevo Horario</h3>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-4">
          
          {/* Mensaje de Error */}
          {state.message && !state.success && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm">
              ⚠️ {state.message}
            </div>
          )}

          {/* Día de la Semana */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Día</label>
            <select
              name="dayOfWeek"
              required
              className="w-full border-gray-300 rounded-lg p-2.5 border bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {DAYS.map((day) => (
                <option key={day.id} value={day.id}>{day.name}</option>
              ))}
            </select>
          </div>

          {/* Horas (Grid) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Abre</label>
              <input
                type="time"
                name="fromTime"
                required
                className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Cierra</label>
              <input
                type="time"
                name="toTime"
                required
                className="w-full border-gray-300 rounded-lg p-2.5 border focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          
          <p className="text-xs text-gray-400 mt-2">
            * Este horario se repetirá todas las semanas para este recurso.
          </p>
        </div>

        {/* FOOTER */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 rounded-b-xl">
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