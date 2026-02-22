import { cookies } from "next/headers";
import { fetchGraphQL } from "../../lib/graphql";
import { graphql } from "@/gql";
import ServicesView from "../../components/admin/ServicesView";

const GET_ALL_SERVICES = graphql(`
  query GetAllServices {
    getAllServices {
      id
      name
      duration_minutes
      price
      resourceId
    }
  }
`);

const GET_RESOURCES_LIST = graphql(`
  query GetResourcesList {
    getAllResources {
      id
      name
    }
  }
`);

export default async function ServicesPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  const headers = { Authorization: `Bearer ${token}` };

  const [servicesData, resourcesData] = await Promise.all([
    fetchGraphQL(GET_ALL_SERVICES, {}, { headers, next: { tags: ["services"] } }).catch(() => ({ getAllServices: [] })),
    fetchGraphQL(GET_RESOURCES_LIST, {}, { headers, next: { tags: ["resources"] } }).catch(() => ({ getAllResources: [] })),
  ]);

  return (
    <ServicesView 
      services={servicesData.getAllServices} 
      resources={resourcesData.getAllResources}
    />
  );
}