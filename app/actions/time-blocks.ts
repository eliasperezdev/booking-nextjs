"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

export type ActionState = {
  message: string | null;
  success: boolean;
};

const CREATE_TIME_BLOCK_MUTATION = graphql(`
  mutation CreateTimeBlock($data: CreateTimeBlockInput!) {
    createTimeBlock(data: $data) {
      id
      from
      to
      reason
      resourceId
    }
  }
`);

export async function createTimeBlockAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return { success: false, message: "No autorizado" };

  const resourceId = parseInt(formData.get("resourceId") as string, 10);
  const date = formData.get("date") as string;
  const reason = formData.get("reason") as string;
  
  const isAllDay = formData.get("isAllDay") === "true";
  
  let fromISO = "";
  let toISO = "";

  if (isAllDay) {
    fromISO = `${date}T00:00:00.000Z`;
    toISO = `${date}T23:59:59.999Z`;
  } else {
    const startTime = formData.get("startTime") as string;
    const endTime = formData.get("endTime") as string;
    
    fromISO = `${date}T${startTime}:00.000Z`;
    toISO = `${date}T${endTime}:00.000Z`;
  }

  try {
    await fetchGraphQL(
      CREATE_TIME_BLOCK_MUTATION,
      {
        data: {
          resourceId: resourceId,
          from: fromISO,
          to: toISO,
          reason,
        },
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    revalidateTag("calendar", "default");

    return { success: true, message: "Bloqueo creado con éxito" };

  } catch (error: any) {
    console.error(error);
    return { success: false, message: error.message || "Error al crear bloqueo" };
  }
}