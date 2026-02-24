import Link from "next/link";
import BookingCard from "../components/BookingCard";
import { getMeBookingAction } from "../actions/bookings";
import RescheduleModal from "../components/RescheduleModal";

type Resource = {
  id: string;
  name: string;
  capacity: number;
};

type Booking = {
  id: string;
  from: string;
  to: string;
  status: string;
  resource: Resource;
};

export default async function MeBookingsPage() {

  const  mebookings = await getMeBookingAction();

  const bookings = mebookings.data.getUserBookings || [];
  

  console.log(bookings);
  

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {bookings.length > 0 ? (
          <div className="space-y-4">
          {bookings.map((booking: Booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
            />
          ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-200 border-dashed">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
              <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No tienes reservas activas</h3>
            <p className="mt-1 text-sm text-gray-500">¿Sale partido? Busca una cancha y empieza a jugar.</p>
            <div className="mt-6">
              <Link
                href="/"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none"
              >
                Buscar Cancha
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}