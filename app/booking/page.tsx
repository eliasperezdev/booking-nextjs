import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PendingBookingClient from "../components/booking/PendingBookingClient";
import { getMeBookingPendingAction } from "../actions/bookings"; 

export default async function BookingCheckoutPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("auth_token")?.value;
  const isLoggedIn = !!token;

  const pendingBooking = await getMeBookingPendingAction();

  console.log(pendingBooking);

  const allCookies = cookieStore.getAll();
console.log("Todas las cookies:", allCookies);
  console.log(pendingBooking.data);
  
  

  if (!pendingBooking.data || pendingBooking.data.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No hay reservas pendientes</h2>
        <p className="text-gray-500 mb-6">Tu tiempo expiró o aún no has seleccionado un turno.</p>
        <a href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">Volver a buscar</a>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <PendingBookingClient 
          booking={pendingBooking.data} 
          isLoggedIn={isLoggedIn} 
        />
      </div>
    </div>
  );
}