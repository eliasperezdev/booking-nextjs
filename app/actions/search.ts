"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { combineDateAndTimeUTC, generateDailySlots } from "../lib/dates";
import { redirect } from "next/navigation";

// Definimos queries individuales (ya que no tenemos una "Global" aún)
const GET_RESOURCES_AND_SERVICES = graphql(`
  query GetResourcesForSearch {
    getAllResources {
      id
      name
      services {
        id
        duration_minutes
        price
      }
    }
  }
`);

// Traer reservas de un rango (Asumiendo que agregaste esta query o usas un loop)
// IMPORTANTE: Si no tienes getAllBookings, tendremos que ser creativos.
// Por ahora, usemos una query hipotética o asumamos que lo implementas.
/*
const GET_DAY_DATA = graphql(`
  query GetDayData($from: DateTimeISO!, $to: DateTimeISO!) {
    getAllBookings(from: $from, to: $to) { ... }
    getAllTimeBlocks(from: $from, to: $to) { ... }
  }
`);
*/

// --- VERSIÓN PRÁCTICA (Redirección) ---
// Como calcular disponibilidad en el HeroSearch (Home) puede ser pesado si no muestra resultados ahí mismo,
// la mejor práctica UX es redirigir a la página de resultados y que ELLA haga el cálculo.

export async function searchAction(formData: FormData) {
  const activity = formData.get("activity") as string;
  const date = formData.get("date") as string;
  const time = formData.get("time") as string; // Opcional

  // Validaciones básicas
  if (!date) {
    // Retornar error o manejarlo
    return;
  }

  // Construimos la URL de búsqueda
  const params = new URLSearchParams();
  params.set("date", date);
  if (activity) params.set("activity", activity);
  if (time) params.set("time", time);

  // Redirigimos a la página de resultados
  redirect(`/search?${params.toString()}`);
}