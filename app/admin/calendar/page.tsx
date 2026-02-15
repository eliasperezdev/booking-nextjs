import ResourceCalendar from "../../components/admin/ResourceCalendar";

export default function CalendarPage() {
  return (
    <div className="h-full"> {/* h-full es importante para que el calendario se expanda */}
      <ResourceCalendar />
    </div>
  );
}