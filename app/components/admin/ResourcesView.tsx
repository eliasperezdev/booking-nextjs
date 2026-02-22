"use client";

import { useState } from "react";
import CreateResourceModal from "./CreateResourceModal";
import ResourceCard from "./ResourceCard";
import BlockTimeModal from "./BlockTimeModal";

interface ResourcesViewProps {
  resources: any[]; 
}

export default function ResourcesView({ resources }: ResourcesViewProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Mis Recursos</h1>
           <p className="text-sm text-gray-500">Gestiona tus canchas y salones</p>
        </div>
          <button 
            onClick={() => setIsBlockModalOpen(true)}
            className="bg-white border border-gray-300 text-red-600 hover:bg-red-50 hover:border-red-300 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            Bloquear Horario
          </button>
        
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm flex items-center gap-2 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Crear Recurso
        </button>
      </div>

      {resources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
           <p className="text-gray-500 mb-2">No tienes recursos creados aún.</p>
           <button onClick={() => setIsModalOpen(true)} className="text-blue-600 font-medium hover:underline">
             Crear el primero
           </button>
        </div>
      )}

      <CreateResourceModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      <BlockTimeModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        resources={resources}
      />
    </div>
  );
}