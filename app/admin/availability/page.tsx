import { cookies } from "next/headers";
import { fetchGraphQL } from "../../lib/graphql";
import { graphql } from "@/gql";
import AvailabilityView from "../../components/admin/AvailabilityView";

const GET_RESOURCES = graphql(`
  query GetAvailabilityResources {
    getAllResources {
      id
      name
    }
  }
`);

export default async function AvailabilityPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  let resources: any = [];

  try {
    const data = await fetchGraphQL(
      GET_RESOURCES,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { revalidate: 3600 } 
      }
    );
    resources = data.getAllResources;
  } catch (error) {
    console.error("Error loading resources:", error);
  }

  if (!resources.length) {
    return <div className="p-10 text-center">No hay recursos creados.</div>;
  }

  return <AvailabilityView resources={resources} />;
}