"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { revalidateTag } from "next/cache";
import { cookies } from "next/headers";

const CREATE_RESOURCE_MUTATION = graphql(`
  mutation CreateResource($name: String!, $description: String, $capacity: Int!) {
    createResource(name: $name, description: $description, capacity: $capacity) {
      id
      name
      description
      capacity
    }
  }
`);


export async function createResourceAction(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const name = formData.get("name") as string;
  const description = formData.get("description") as string;
  const capacityRaw = formData.get("capacity");

  const capacity = capacityRaw ? parseInt(capacityRaw.toString(), 10) : 0;

  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return { message: "No estás autorizado. Inicia sesión nuevamente.", success: false };
  }

  if (!name || isNaN(capacity) || capacity <= 0) {
    return { 
      success: false, 
      message: "Por favor ingresa un nombre y una capacidad válida." 
    };
  }

  try {
    const response = await fetchGraphQL(
      CREATE_RESOURCE_MUTATION,
      {
        name,
        description,
        capacity,
      },
      {
        headers: {
          "Authorization": `Bearer ${token}`,
        },
        cache: 'no-store'
      }
    );

    revalidateTag("resources", "default");

    console.log(response);
    

return { 
      success: true, 
      message: "Recurso creado con éxito" 
    };

  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al crear el recurso" 
    };
  }
}

export type ActionState = {
  message: string | null;
  success: boolean;
  data?: any;
};


const GET_AVAILABILITY_RESOURCES_QUERY = graphql(`
  query GetAvailableResources($data: CheckAvailabilityInput!) {
  getAvailableResources(data: $data) {
    capacity
    description
    id
    name
    services {
      duration_minutes
      id
      name
      price
      resourceId
    }
  }
}`);


export async function getAvailabilityResourcesAction(date: string, time: string, resource: string): Promise<ActionState> {
  const from = date as string;
  const to = time as string;
  const resourceId = resource as string;
  
  if (!from || !to || !resourceId) {
    return { 
      success: false, 
      message: "Por favor ingresa una fecha, hora y recurso válidos." 
    };
  }
  try {
    const response = await fetchGraphQL(
      GET_AVAILABILITY_RESOURCES_QUERY,
      {
        data: {
          from,
          to,
          resourceId
        }
      }
    );
return { 
      success: true, 
      message: "Recursos disponibles obtenidos con éxito",
      data: response.getAvailableResources
    };

  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al obtener los recursos disponibles" 
    };
  }
}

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

export async function getAllResourcesAction(): Promise<ActionState> {
  
  try {
    const response = await fetchGraphQL(
      GET_ALL_RESOURCES,
    );
return { 
      success: true, 
      message: "Recursos disponibles obtenidos con éxito",
      data: response.getAllResources
    };

  } catch (error: any) {
    console.error(error);
    return { 
      success: false, 
      message: error.message || "Error al obtener los recursos disponibles" 
    };
  }
}