"use client";

import { useState, useEffect, useActionState } from "react";
import {  useFormStatus } from "react-dom";
import { createResourceAction } from "../../actions/resources";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
    >
      {pending ? "Creando..." : "Crear Recurso"}
    </button>
  );
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialState = {
  message: null,
  success: false,
};

export default function CreateResourceModal({ isOpen, onClose }: ModalProps) {
const [state, formAction] = useActionState(createResourceAction, initialState);

  useEffect(() => {
    if (state.success) {
      alert("¡Recurso creado con éxito!");
      onClose();
    }
  }, [state.success, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-gray-900">Nuevo Recurso</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        <form action={formAction} className="p-6 space-y-4">
          
          {state.message && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">
              ⚠️ {state.message}
            </div>
          )}

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Recurso
            </label>
            <input
              type="text"
              name="name"
              id="name"
              required
              placeholder="Ej: Cancha 1 - Techada"
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
          </div>

          <div>
            <label htmlFor="capacity" className="block text-sm font-medium text-gray-700 mb-1">
              Capacidad (Personas)
            </label>
            <input
              type="number"
              name="capacity"
              id="capacity"
              required
              min={1}
              defaultValue={10}
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Descripción (Opcional)
            </label>
            <textarea
              name="description"
              id="description"
              rows={3}
              placeholder="Detalles adicionales..."
              className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2 border"
            />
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