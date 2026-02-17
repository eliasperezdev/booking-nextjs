import LoginForm from "../components/auth/LoginForm"; // Asumo que tienes un form de login similar al de registro
import Link from "next/link";

export default function LoginPage({
  searchParams,
}: {
  searchParams: { registered?: string };
}) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Inicia sesión
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* --- ALERTA DE ÉXITO --- */}
        {/* Solo se muestra si vienes del registro exitoso */}
        {searchParams.registered === "true" && (
          <div className="mb-4 bg-green-50 border-l-4 border-green-400 p-4 rounded-md shadow-sm animate-in slide-in-from-top-2">
            <div className="flex">
              <div className="flex-shrink-0">
                {/* Icono Check */}
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700 font-medium">
                  ¡Cuenta creada correctamente!
                </p>
                <p className="text-xs text-green-600 mt-1">
                  Por favor, ingresa tus credenciales para continuar.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tu formulario de Login existente */}
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
             {/* <LoginForm />  <-- Aquí iría tu form de login */}
             <LoginForm />
        </div>
        
      </div>
    </div>
  );
}