"use server";

import { fetchGraphQL } from "../lib/graphql";
import { graphql } from "@/gql";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const REGISTER_MUTATION = graphql(`
  mutation Register($data: RegisterInput!) {
    register(data: $data) {
      id
      firstName
      lastName
      email
    }
  }
`);

const LOGIN_MUTATION = graphql(`
  mutation Login($data: LoginInput!) {
    login(data: $data) {
      token
      user {
        id
        firstName
      }
    }
  }
`);

export async function registerAction(prevState: any, formData: FormData) {
  const firstName = formData.get("firstName") as string;
  const lastName = formData.get("lastName") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await fetchGraphQL(REGISTER_MUTATION, {
      data: {
        firstName,
        lastName,
        email,
        password,
      },
    });


  } catch (error: any) {
    return { error: error.message || "Error al registrar usuario" };
  }

  redirect("/login?registered=true");
}

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    const data = await fetchGraphQL(LOGIN_MUTATION, {
      data: {
        email,
        password,
      },
    });

    const { token } = data.login;

    if (!token) {
      throw new Error("Credenciales inválidas o falta el token.");
    }

    (await cookies()).set("auth_token", token, {
      httpOnly: true, 
      secure: process.env.NODE_ENV === "production", 
      maxAge: 60 * 60 * 24 * 7, 
      path: "/", 
      sameSite: "lax",
    });

  } catch (error: any) {
    return { error: "Email o contraseña incorrectos." };
  }

  redirect("/dashboard");
}

export async function logoutAction() {
  (await cookies()).delete("auth_token");

  redirect("/login");
}