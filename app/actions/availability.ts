"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

const GET_AVAILABILITY_QUERY = graphql(`
  query GetResourceAvailability($resourceId: Int!) {
    getResourceAvailability(resourceId: $resourceId) {
      id
      day_of_week
      from_time
      to_time
      resourceId
    }
  }
`);

const CREATE_AVAILABILITY_MUTATION = graphql(`
  mutation CreateAvailability($data: CreateAvailabilityInput!) {
    createAvailability(data: $data) {
      id
      day_of_week
      from_time
      to_time
    }
  }
`);

export async function getAvailabilityAction(resourceId: string | number) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  try {
    const data = await fetchGraphQL(
      GET_AVAILABILITY_QUERY,
      { resourceId: Number(resourceId) },
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { tags: ["availability"] } 
      }
    );
    return data.getResourceAvailability;
  } catch (error) {
    console.error("Error fetching availability:", error);
    return [];
  }
}

export async function createAvailabilityAction(prevState: any, formData: FormData) {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return { success: false, message: "No autorizado" };

  const resourceId = parseInt(formData.get("resourceId") as string, 10);
  const dayOfWeek = parseInt(formData.get("dayOfWeek") as string, 10);
  const fromTime = formData.get("fromTime") as string;
  const toTime = formData.get("toTime") as string;

  try {
    await fetchGraphQL(
      CREATE_AVAILABILITY_MUTATION,
      {
        data: {
          resourceId,
          dayOfWeek,
          fromTime,
          toTime,
        },
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    revalidateTag("availability", "default");
    revalidateTag("calendar", "default"); 

    return { success: true, message: "Horario agregado correctamente" };

  } catch (error: any) {
    console.error("Create Availability Error:", error);
    return { success: false, message: error.message || "Error al crear horario" };
  }
}