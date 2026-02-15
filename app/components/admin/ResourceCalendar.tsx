"use client";

import { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import esLocale from "@fullcalendar/core/locales/es";
import CreateBookingModal from "./CreateBookingModal";

const RESOURCES = [
  { id: "c1", name: "⚽ Cancha 1 (F5)", color: "blue", price: 50 },
  { id: "c2", name: "⚽ Cancha 2 (F5)", color: "cyan", price: 50 },
  { id: "p1", name: "🎾 Padel Central", color: "green", price: 60 },
  { id: "s1", name: "🎉 Salón Eventos", color: "purple", price: 100 },
];

const ALL_EVENTS: Record<string, any[]> = {
  c1: [
    { title: "Juan Perez", start: "2026-02-13T18:00:00", end: "2026-02-13T19:00:00", color: "#FBBF24", textColor: "#000" },
    { title: "Torneo", start: "2026-02-13T20:00:00", end: "2026-02-13T23:00:00", color: "#2563EB" },
  ],
  c2: [],
  p1: [],
  s1: [],
};

export default function ResourceCalendar() {
  const [selectedResource, setSelectedResource] = useState(RESOURCES[0].id);
  const [events, setEvents] = useState<any[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectionData, setSelectionData] = useState<{ start: Date; end: Date; resourceId: string } | null>(null);

  useEffect(() => {
    setEvents(ALL_EVENTS[selectedResource] || []);
  }, [selectedResource]);

  const handleDateSelect = (selectInfo: any) => {
    // Guardamos los datos de la selección
    setSelectionData({
      start: selectInfo.start,
      end: selectInfo.end,
      resourceId: selectedResource,
    });
    
    // Abrimos el modal
    setIsModalOpen(true);

    // IMPORTANTE: Des-seleccionamos visualmente en el calendario para que no quede "azul" de fondo
    selectInfo.view.calendar.unselect();
  };

  const handleCreateBooking = (newBooking: any) => {
    // En una app real: await api.createBooking(newBooking)
    
    // Añadimos el evento al estado local para verlo al instante
    setEvents((prev) => [...prev, newBooking]);
    
    alert(`Reserva creada para: ${newBooking.title} ($${newBooking.extendedProps.price})`);
  };

  return (
    // 1. CONTENEDOR PRINCIPAL: Altura fija calculada.
    // Restamos ~8rem (header + padding del layout) para que no se salga de la pantalla.
    <div className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 h-[calc(100vh-8rem)]">
      
      {/* 2. HEADER DEL CALENDARIO (Fijo, no scrollea) */}
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-white rounded-t-xl shrink-0">
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1">
          {RESOURCES.map((resource) => (
            <button
              key={resource.id}
              onClick={() => setSelectedResource(resource.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap ${
                selectedResource === resource.id
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {resource.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3. CUERPO DEL CALENDARIO (Flexible) */}
      {/* 'flex-1' toma el espacio restante. 'overflow-hidden' es CLAVE para contener a FullCalendar */}
      <div className="flex-1 overflow-hidden relative p-2">
        <style jsx global>{`
          .fc { height: 100%; width: 100%; } /* Fuerza al calendario a respetar el div padre */
          .fc-timegrid-slot { height: 3.5rem !important; }
          .fc-col-header-cell-cushion { padding-top: 10px; padding-bottom: 10px; font-size: 0.85rem; }
          .fc-header-toolbar { margin-bottom: 1rem !important; }
          .fc-toolbar-title { font-size: 1.1rem !important; }
          .fc-button { font-size: 0.75rem !important; padding: 0.25rem 0.5rem !important; }
        `}</style>
        
        <FullCalendar
          plugins={[timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          locale={esLocale}
          firstDay={1}
          slotMinTime="08:00:00"
          slotMaxTime="23:59:00"
          allDaySlot={false}
          slotDuration="00:30:00"
          
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'timeGridWeek,timeGridDay'
          }}
          
          events={events}
          
          // IMPORTANTE: height="100%" le dice "ocupa lo que te de tu padre (flex-1)"
          height="100%"
          expandRows={true}
          nowIndicator={true}

          selectable={true}       // Permite arrastrar/seleccionar
          selectMirror={true}     // Muestra una "sombra" mientras arrastras
          select={handleDateSelect} // Dispara nuestro handler
          
          eventClick={(info) => alert(`Editar reserva de: ${info.event.title}`)}
        
        />
      </div>
      <CreateBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleCreateBooking}
        initialData={selectionData}
        resources={RESOURCES}
      />
    </div>
  );
}