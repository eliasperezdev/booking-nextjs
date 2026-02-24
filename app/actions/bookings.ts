"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

export type ActionState = {
  message: string | null;
  success: boolean;
};

const ME_QUERY = graphql(`
  query GetMeForBooking {
    me {
      id
    }
  }
`);

const CREATE_BOOKING_MUTATION = graphql(`
  mutation CreateBooking($data: CreateBookingInput!) {
    createBooking(data: $data) {
      id
      status
    }
  }
`);

export async function createBookingAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  const headers = { Authorization: `Bearer ${token}` };

  if (!token) return { success: false, message: "Sesión expirada" };

  try {
    const userRes = await fetchGraphQL(ME_QUERY, {}, { headers });
    const myUserId = parseInt(userRes.me.id, 10);

    const resourceId = parseInt(formData.get("resourceId") as string, 10);
    const date = formData.get("date") as string;
    const startTime = formData.get("startTime") as string;
    const endTime = formData.get("endTime") as string;

    const fromISO = `${date}T${startTime}:00.000Z`;
    const toISO = `${date}T${endTime}:00.000Z`;

    await fetchGraphQL(
      CREATE_BOOKING_MUTATION,
      {
        data: {
          resourceId: resourceId,
          from: fromISO,
          to: toISO,
        },
      },
      {
        headers,
      }
    );

    revalidateTag("calendar", "default");
    revalidateTag("bookings", "default");

    return { success: true, message: "Reserva creada con éxito" };

  } catch (error: any) {
    console.error("Booking Error:", error);
    return { success: false, message: error.message || "Error al crear reserva" };
  }
}

const ME_BOOKING_PENDING = graphql(`
query MeBookingPending {
  meBookingPending {
    resourceId
    resourceName
    resourceDescription
    from
    to
    expiresIn
  }
}
`);

export async function getMeBookingPendingAction(): Promise<ActionState> {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get("sessionId");
    console.log("sessionCookie:", sessionCookie);
  try {
    const response = await fetchGraphQL(
      ME_BOOKING_PENDING,
      {},
      {
        headers: {
          Cookie: `sessionId=${sessionCookie?.value}`,
        },
      }
    );
    console.log("lo que devuelve me booking pendo",response);
    console.log("Enviando cookie:", `sessionId=${sessionCookie?.value}`);
    return { 
      success: true, 
      message: "Datos de reserva pendiente obtenidos con éxito",
      data: response.meBookingPending
    };
  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al obtener los datos de reserva pendiente" 
    };
  }
}

const HOLD_BOOKING_SLOT = graphql(`
    mutation HoldBookingSlot($to: DateTimeISO!, $from: DateTimeISO!, $resourceId: ID!) {
      holdBookingSlot(to: $to, from: $from, resourceId: $resourceId)
    }
`);

export async function holdBookingSlotAction(date: string, time: string, resource: string): Promise<ActionState> {

  const from = date as string;
  const to = time as string;
  const resourceId = resource as string;

  console.log("booking action:",from, to, resourceId);
  
  
  if (!from || !to || !resourceId) {
    return { 
      success: false, 
      message: "Por favor ingresa una fecha, hora y recurso válidos." 
    };
  }

  console.log("Hold Booking Slot - Input:", { from, to, resourceId });  
  try {
    const response = await fetchGraphQL(
      HOLD_BOOKING_SLOT,
      {
          from,
          to,
          resourceId
        }
    );
return { 
      success: true, 
      message: "Slot reservado con éxito",
      data: response.holdBookingSlot
    };

  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al reservar el slot" 
    };
  }
}

export async function createBookingUserAction(date:string, time: string, resourceId: number): Promise<ActionState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  const sessionCookie = cookieStore.get("sessionId")?.value;

  if (!token) return { success: false, message: "Sesión expirada" };

  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };

  if (sessionCookie) {
    headers.Cookie = `sessionId=${sessionCookie}`;
  }

  try {
    const startTime = date as string;
    const endTime = time as string;
    const resourceIdNum = resourceId as number;
    console.log(sessionCookie);
    

    await fetchGraphQL(
      CREATE_BOOKING_MUTATION,
      {
        data: {
          resourceId: resourceIdNum,
          from: startTime,
          to: endTime,
        },
      },
      {
      headers
      }
    );

    return { success: true, message: "Reserva creada con éxito" };

  } catch (error: any) {
    console.error("Booking Error:", error);
    return { success: false, message: error.message || "Error al crear reserva" };
  }
}

const ME_BOOKING = graphql(`
  query GetUserBookings($futureOnly: Boolean, $status: BookingStatus) {
    getUserBookings(futureOnly: $futureOnly, status: $status) {
      id
      from
      to
      status
      resource {
        id
        name
        capacity
      }
    }
  }
`);


export async function getMeBookingAction(): Promise<ActionState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) return { success: false, message: "No autorizado" };
  try {
    const response = await fetchGraphQL(
      ME_BOOKING,
      {},
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return { 
      success: true, 
      message: "Datos de reserva pendiente obtenidos con éxito",
      data: response
    };
  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al obtener los datos de reserva pendiente" 
    };
  }
}