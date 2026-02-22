"use client";

import { useState, useCallback, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import esLocale from "@fullcalendar/core/locales/es";
import CreateBookingModal from "./CreateBookingModal";
import { getResourceEvents } from "@/app/actions/calendar";

interface ResourceCalendarProps {
  resources: { id: string; name: string }[];
}

export default function ResourceCalendar({ resources }: ResourceCalendarProps) {
  const [selectedResource, setSelectedResource] = useState(resources[0]?.id || "");
  const [events, setEvents] = useState<any[]>([]);
  const [businessHours, setBusinessHours] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectionData, setSelectionData] = useState<{ start: Date; end: Date; resourceId: string } | null>(null);

  const currentRangeRef = useRef<{ start: string; end: string } | null>(null);

  const fetchEventsRange = useCallback(async (resourceId: string, start: string, end: string) => {
    if (!resourceId || !start || !end) return;

    setIsLoading(true);
    try {
      const { events: newEvents, businessHours: newHours } = await getResourceEvents(resourceId, start, end);
      setEvents(newEvents);
      setBusinessHours(newHours);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDatesSet = (dateInfo: any) => {
    currentRangeRef.current = { start: dateInfo.startStr, end: dateInfo.endStr };
    fetchEventsRange(selectedResource, dateInfo.startStr, dateInfo.endStr);
  };

  const handleResourceChange = (newResourceId: string) => {
    setSelectedResource(newResourceId);
    if (currentRangeRef.current) {
      fetchEventsRange(newResourceId, currentRangeRef.current.start, currentRangeRef.current.end);
    }
  };

  const handleDateSelect = (selectInfo: any) => {
    setSelectionData({
      start: selectInfo.start,
      end: selectInfo.end,
      resourceId: selectedResource,
    });
    setIsModalOpen(true);
    selectInfo.view.calendar.unselect();
  };

  const handleCreateBookingSuccess = () => {
    setIsModalOpen(false);
    if (currentRangeRef.current) {
      fetchEventsRange(selectedResource, currentRangeRef.current.start, currentRangeRef.current.end);
    }
  };

  return (
    <div className="flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 h-[calc(100vh-8rem)]">
      
      <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-white rounded-t-xl shrink-0">
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1">
          {resources.map((resource) => (
            <button
              key={resource.id}
              onClick={() => handleResourceChange(resource.id)} // Usamos nuestro handler nuevo
              disabled={isLoading}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors whitespace-nowrap flex items-center gap-2 ${
                selectedResource === resource.id
                  ? "bg-gray-900 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {resource.name}
              {isLoading && selectedResource === resource.id && (
                <div className="animate-spin h-3 w-3 border-2 border-white border-t-transparent rounded-full"/>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className={`flex-1 overflow-hidden relative p-2 transition-opacity duration-200 ${isLoading ? 'opacity-60' : 'opacity-100'}`}>
        <style jsx global>{`
          .fc { height: 100%; width: 100%; }
          .fc-timegrid-slot { height: 3.5rem !important; }
          .fc-event { border-radius: 4px; border: none; font-size: 0.75rem; padding: 2px; }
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
          datesSet={handleDatesSet} 
          
          businessHours={businessHours} 
          selectConstraint="businessHours"
          
          height="100%"
          expandRows={true}
          nowIndicator={true}

          selectable={true}
          selectMirror={true} 
          select={handleDateSelect} 
          
          selectOverlap={(event) => {
            if (event.extendedProps.type === 'block') {
              return false;
            }
            return true;
          }}

          eventClick={(info) => {
             if (info.event.extendedProps.type === 'block') return;
             alert(`Reserva de: ${info.event.title}\nEstado: ${info.event.extendedProps.status}`);
          }}
        />
      </div>

      <CreateBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleCreateBookingSuccess}
        initialData={selectionData}
        resources={resources} 
        selectedResourceId={selectedResource}
      />
    </div>
  );
}