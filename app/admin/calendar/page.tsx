import { cookies } from "next/headers";
import { fetchGraphQL } from "../../lib/graphql";
import { graphql } from "@/gql";
import ResourceCalendar from "../../components/admin/ResourceCalendar";

const GET_RESOURCES = graphql(`
  query GetCalendarResources {
    getAllResources {
      id
      name
    }
  }
`);

export default async function CalendarPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let resources:any = [];

  try {
    const data = await fetchGraphQL(
      GET_RESOURCES,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
        // Cacheamos los recursos por 1 día, rara vez cambian los nombres de las canchas
        next: { revalidate: 86400 } 
      }
    );
    resources = data.getAllResources;
  } catch (error) {
    console.error("Error cargando recursos:", error);
  }

  // Si no hay recursos, mostramos mensaje
  if (resources.length === 0) {
    return <div className="p-10">No hay recursos configurados. Ve a Configuración para crear canchas.</div>;
  }

  return (
    <div className="p-4 md:p-6 h-screen flex flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Calendario de Reservas</h1>
      </div>
      
      {/* Renderizamos el componente cliente pasándole los datos iniciales */}
      <ResourceCalendar resources={resources} />
    </div>
  );
}