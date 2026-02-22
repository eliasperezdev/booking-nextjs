import { cookies } from "next/headers";
import { fetchGraphQL } from "../../lib/graphql";
import { graphql } from "@/gql";
import ResourcesView from "../../components/admin/ResourcesView";

const GET_ALL_RESOURCES = graphql(`
    query GetAllResources {
    getAllResources {
        capacity
        description
        id
        name
    }
    }
`);

export default async function ResourcesPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return <p className="text-center text-red-500 mt-10">No estás autorizado. Por favor, inicia sesión.</p>;
  }

  let resources: any= [];
  try {
    const data = await fetchGraphQL(
      GET_ALL_RESOURCES,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { tags: ["resources"] }, 
      }
    );
    resources = data.getAllResources;
  } catch (error) {
    console.error("Error cargando recursos:", error);
  }

  return <ResourcesView resources={resources} />;
}