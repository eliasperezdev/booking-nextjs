
import { getAvailabilityResourcesAction } from "../actions/resources";
import { buildDateRange } from "../lib/dates";
import ReserveButton from "../components/booking/ReserveButton";

type SearchParams = {
  date?: string;
  time?: string;
  resourceId?: string;
};

type SearchPageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { date, resourceId, time } = await searchParams;


  if (!date || !time) {
    return (
      <div className="max-w-5xl mx-auto py-20 text-center">
        <h1 className="text-2xl font-bold">Faltan datos de búsqueda</h1>
        <p className="text-gray-500 mt-2">
          Volvé al inicio y seleccioná fecha y hora.
        </p>
      </div>
    );
  }

  const { from, time: timeISO } = buildDateRange(date, time);

  console.log("recurso:", resourceId);
  console.log("desde:", from);
  console.log("hora: ",timeISO);
  

  const resources = await getAvailabilityResourcesAction(from, timeISO, resourceId);

  return (
    <div className="max-w-5xl mx-auto py-16 px-4">
      
      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          Disponibles el {date} a las {time}:00 hs
        </h1>
        <p className="text-gray-500 mt-2">
          Duración estimada: 1 hora
        </p>
      </div>

      {resources.data.length === 0 && (
        <div className="bg-gray-100 p-8 rounded-xl text-center">
          <h2 className="text-xl font-semibold">
            No hay disponibilidad en ese horario
          </h2>
          <p className="text-gray-500 mt-2">
            Probá con otra hora o fecha.
          </p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {resources.data.map((resource: any) => (
          <div
            key={resource.id}
            className="border rounded-xl p-6 shadow-sm hover:shadow-md transition"
          >
            <h2 className="text-xl font-bold">{resource.name}</h2>

            <p className="text-gray-500 mt-2">
              Capacidad: {resource.capacity} personas
            </p>

              <ReserveButton 
                resourceId={resource.id}
                from={from}
                to={timeISO}
              />
          </div>
        ))}
      </div>
    </div>
  );
}


