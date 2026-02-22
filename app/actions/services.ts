"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

export type ActionState = {
  message: string | null;
  success: boolean;
};

const CREATE_SERVICE_MUTATION = graphql(`
  mutation CreateService($data: CreateServiceInput!) {
    createService(data: $data) {
      id
      name
      duration_minutes
      price
      resourceId
    }
  }
`);

export async function createServiceAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  
  const name = formData.get("name") as string;
  const resourceId = parseInt(formData.get("resourceId") as string, 10);
  const durationValue = parseInt(formData.get("duration") as string, 10);
  const price = parseFloat(formData.get("price") as string);

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return { success: false, message: "No autorizado. Inicia sesión." };
  }

  try {
    await fetchGraphQL(
      CREATE_SERVICE_MUTATION,
      {
        data: {
          name,
          durationMinutes: durationValue,
          price,
          resourceId,
        },
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    revalidateTag("services", "default");

    return { success: true, message: "Servicio creado correctamente" };

  } catch (error: any) {
    console.error(error);
    return { success: false, message: error.message || "Error al crear el servicio" };
  }
}