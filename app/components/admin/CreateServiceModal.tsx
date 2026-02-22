"use client";

import { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { createServiceAction } from "../../actions/services";

interface ResourceOption {
  id: string;
  name: string;
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  resources: ResourceOption[];
}

const initialState = {
  message: null,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
    >
      {pending ? "Guardando..." : "Crear Servicio"}
    </button>
  );
}

export default function CreateServiceModal({ isOpen, onClose, resources }: ModalProps) {
  const [state, formAction] = useFormState(createServiceAction, initialState);

  useEffect(() => {
    if (state.success) {
      alert("¡Servicio creado!");
      state.success=false; 
      state.message=null;
      onClose();
    }
  }, [state.success, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Nuevo Servicio / Tarifa</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <form action={formAction} className="p-6 space-y-4">
          
          {state.message && !state.success && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
              ⚠️ {state.message}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Ej: Turno Noche (1hr)"
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Asignar a Recurso</label>
            <select
              name="resourceId"
              required
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border bg-white"
            >
              <option value="">-- Seleccionar Cancha/Salón --</option>
              {resources.map((res) => (
                <option key={res.id} value={res.id}>
                  {res.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duración (min)</label>
              <div className="relative">
                <input
                  type="number"
                  name="duration"
                  required
                  min={15}
                  step={15}
                  defaultValue={60}
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border pr-8"
                />
                <span className="absolute right-3 top-2 text-gray-400 text-sm">min</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Precio ($)</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500">$</span>
                <input
                  type="number"
                  name="price"
                  required
                  min={0}
                  step={100}
                  placeholder="0.00"
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border pl-7"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Cancelar
            </button>
            <SubmitButton />
          </div>
        </form>
      </div>
    </div>
  );
}