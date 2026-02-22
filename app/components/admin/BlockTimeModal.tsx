"use client";

import { useState, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createTimeBlockAction } from "@/app/actions/time-blocks"; // <--- Importamos la action

interface BlockTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resources: { id: string; name: string }[];
}

export type BlockType = "maintenance" | "holiday" | "event";

const initialState = {
  message: null,
  success: false,
};

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="px-4 py-2 text-sm font-bold text-white bg-gray-900 rounded-lg hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center gap-2"
    >
      {pending && (
        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {pending ? "Guardando..." : "Confirmar Bloqueo"}
    </button>
  );
}

export default function BlockTimeModal({ isOpen, onClose, resources }: BlockTimeModalProps) {
  const [type, setType] = useState<BlockType>("maintenance");
  const [isAllDay, setIsAllDay] = useState(false);
  const [affectAllResources, setAffectAllResources] = useState(false);
  const [selectedResourceId, setSelectedResourceId] = useState(resources[0]?.id || "");
  
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("12:00");
  const [reason, setReason] = useState("");

  const [state, formAction] = useFormState(createTimeBlockAction, initialState);

  useEffect(() => {
    if (state.success) {
      setDate("");
      setReason("");
      onClose();
      state.success = false;
      state.message = null;
    }
  }, [state.success, onClose]);

  if (!isOpen) return null;

  const typeConfig = {
    maintenance: { color: "bg-red-50 text-red-700 border-red-200", icon: "🛠️", label: "Mantenimiento" },
    holiday: { color: "bg-purple-50 text-purple-700 border-purple-200", icon: "📅", label: "Feriado" },
    event: { color: "bg-gray-50 text-gray-700 border-gray-200", icon: "🔒", label: "Evento Privado" },
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      <form 
        action={formAction} // <--- Conectamos el form
        className="bg-white rounded-xl shadow-2xl w-full max-w-md flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
      >
        {/* INPUTS OCULTOS (Para enviar los estados de React al servidor) */}
        <input type="hidden" name="type" value={type} />
        <input type="hidden" name="isAllDay" value={isAllDay.toString()} />
        <input type="hidden" name="affectAllResources" value={affectAllResources.toString()} />
        {/* Si afecta a todos, podríamos enviar un flag o manejarlo en el server */}
        
        {/* HEADER */}
        <div className="px-5 py-4 border-b border-gray-100 flex justify-between items-center shrink-0">
          <h3 className="text-lg font-bold text-gray-900">Bloquear Horario</h3>
          <button type="button" onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* BODY */}
        <div className="p-5 overflow-y-auto space-y-5 custom-scrollbar">
          
          {/* Mensaje de Error Server */}
          {state.message && !state.success && (
             <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
               ⚠️ {state.message}
             </div>
          )}

          {/* Tipo de Bloqueo */}
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(typeConfig) as BlockType[]).map((t) => (
              <button
                key={t}
                type="button" // Importante: type button para no enviar el form
                onClick={() => setType(t)}
                className={`flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
                  type === t
                    ? `border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500`
                    : "border-gray-200 hover:bg-gray-50 text-gray-600"
                }`}
              >
                <span className="text-lg">{typeConfig[t].icon}</span>
                <span className="text-[10px] sm:text-xs font-bold uppercase mt-1 text-center leading-tight">
                    {typeConfig[t].label}
                </span>
              </button>
            ))}
          </div>

          {/* Toggle: Afecta a todo */}
          <div className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-100">
            <label className="text-sm font-medium text-gray-700">
              ¿Cerrar todo el complejo?
            </label>
            <button
              type="button"
              onClick={() => setAffectAllResources(!affectAllResources)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                affectAllResources ? 'bg-red-500' : 'bg-gray-200'
              }`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${affectAllResources ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          {/* Selector de Recurso */}
          {/* Si afecta a todos, ocultamos o deshabilitamos el select */}
          <div className={affectAllResources ? "opacity-50 pointer-events-none" : ""}>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Recurso</label>
            <select
              name="resourceId" // Este name es el que lee el formData
              value={selectedResourceId}
              onChange={(e) => setSelectedResourceId(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {resources.map((r) => (
                <option key={r.id} value={r.id}>{r.name}</option>
              ))}
            </select>
          </div>

          {/* Fecha y Hora */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fecha</label>
              <input
                type="date"
                name="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="col-span-2 flex items-center">
              <input
                id="allDay-modal"
                type="checkbox"
                checked={isAllDay}
                onChange={(e) => setIsAllDay(e.target.checked)}
                className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <label htmlFor="allDay-modal" className="ml-2 text-sm text-gray-700 font-medium">Todo el día</label>
            </div>

            {!isAllDay && (
              <>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Inicio</label>
                  <input
                    type="time"
                    name="startTime"
                    required={!isAllDay}
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fin</label>
                  <input
                    type="time"
                    name="endTime"
                    required={!isAllDay}
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm"
                  />
                </div>
              </>
            )}
          </div>

          {/* Motivo */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Motivo</label>
            <textarea
              name="reason"
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej: Mantenimiento anual..."
              className="w-full border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50 shrink-0 rounded-b-xl">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Cancelar
          </button>
          
          {/* Usamos el componente SubmitButton para mostrar loading */}
          <SubmitButton disabled={!date} />
        </div>

      </form>
    </div>
  );
}