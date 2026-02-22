"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { cookies } from "next/headers";

// 1. Agregamos getResourceAvailability a la Query
const GET_CALENDAR_DATA = graphql(`
  query GetCalendarData($resourceId: Int!, $blockResourceId: ID!, $from: DateTimeISO!, $to: DateTimeISO!) {
      getBookingsByResource(resourceId: $resourceId) {
      id
      from
      to
      status
      user {
        firstName
        lastName
      }
    }
    getTimeBlocks(resourceId: $blockResourceId) {
      id
      from
      to
      reason
    }
    getResourceAvailability(resourceId: $resourceId) {
      id
      day_of_week # 0=Domingo, 1=Lunes...
      from_time   # "08:00"
      to_time     # "23:00"
    }
  }
`);

export async function getResourceEvents(
  resourceId: string | number, 
  startStr: string, 
  endStr: string
) {
   const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  try {
    const idInt = Number(resourceId);
    const idString = String(resourceId);

    const data = await fetchGraphQL(
      GET_CALENDAR_DATA,
      { 
        resourceId: idInt,
        blockResourceId: idString,
        from: startStr,
        to: endStr
      },
      {
        headers: { Authorization: `Bearer ${token}` },
        next: { tags: ["calendar"] } 
      }
    );

    // --- A. PROCESAR EVENTOS (Reservas + Bloqueos) ---
    const events: any = [];

    // Reservas
    (data.getBookingsByResource || []).forEach((b: any) => {
      events.push({
        id: `booking-${b.id}`,
        title: `${b.user.firstName} ${b.user.lastName}`,
        start: b.from,
        end: b.to,
        backgroundColor: b.status === 'CANCELLED' ? '#EF4444' : '#2563EB',
        extendedProps: { type: 'booking', status: b.status }
      });
    });

    // Bloqueos de tiempo
    (data.getTimeBlocks || []).forEach((block: any) => {
      events.push({
        id: `block-${block.id}`,
        title: block.reason || "Cerrado",
        start: block.from,
        end: block.to,
        display: 'background',
        backgroundColor: '#9CA3AF',
        extendedProps: { type: 'block' }
      });
    });

    // --- B. PROCESAR BUSINESS HOURS (Disponibilidad) ---
    // FullCalendar espera: { daysOfWeek: [1, 2], startTime: '10:00', endTime: '18:00' }
    const availabilities = data.getResourceAvailability || [];
    
    const businessHours = availabilities.map((a: any) => ({
      daysOfWeek: [a.day_of_week], // El back devuelve un Int (0-6)
      startTime: a.from_time,      // El back devuelve string "HH:mm" o "HH:mm:ss"
      endTime: a.to_time,
    }));

    // Retornamos ambas cosas separadas
    return { events, businessHours };

  } catch (error) {
    console.error("Error fetching calendar data:", error);
    return { events: [], businessHours: [] };
  }
}