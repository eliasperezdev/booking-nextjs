"use client";

import { useState } from "react";
import Link from "next/link";
import BookingCard from "../components/BookingCard";
// Importamos la interfaz definida anteriormente
import type { Booking } from "../types/booking";
import RescheduleModal from "../components/RescheduleModal";

// Mock Data Inicial
const INITIAL_BOOKINGS: Booking[] = [
  {
    id: "1",
    courtName: "Cancha 1 - La Techada",
    sportType: "futbol",
    date: "2026-02-14",
    time: "20:00",
    price: 15000,
    status: "confirmed",
    location: "Sáenz Peña, Centro",
  },
  {
    id: "2",
    courtName: "Cancha Central - Cristal",
    sportType: "padel",
    date: "2026-02-20",
    time: "18:00",
    price: 12000,
    status: "confirmed",
    location: "Sáenz Peña, Centro",
  },
];

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const handleRescheduleClick = (id: string) => {
    const bookingToEdit = bookings.find((b) => b.id === id);
    if (bookingToEdit) {
      setSelectedBooking(bookingToEdit);
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedBooking(null);
  };

  const handleConfirmReschedule = (id: string, newDate: string, newTime: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, date: newDate, time: newTime } : b
      )
    );
    
    alert(`¡Listo! Tu reserva ahora es el ${newDate} a las ${newTime}`);
  };

  const handleCancel = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
    // Aquí podrías mostrar un "Toast" de éxito
  };

  const handleReschedule = (id: string) => {
    // Redirigir al usuario al flujo de reserva con los datos precargados
    // router.push(`/reserva/${id}/reprogramar`);
    alert(`Redirigiendo para reprogramar la reserva ${id}...`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Mis Reservas</h1>
            <p className="text-gray-500">Gestiona tus próximos partidos y eventos</p>
          </div>
          <Link 
            href="/"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-sm"
          >
            + Nueva Reserva
          </Link>
        </div>

        {bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingCard 
                key={booking.id} 
                booking={booking} 
                onCancel={handleCancel}
                onReschedule={handleRescheduleClick}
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

        {bookings.length > 0 && (
          <div className="mt-8 text-center">
            <button className="text-sm text-gray-500 hover:text-gray-900 font-medium underline">
              Ver historial de reservas pasadas
            </button>
          </div>
        )}

        {selectedBooking && (
        <RescheduleModal
          booking={selectedBooking}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onConfirm={handleConfirmReschedule}
            />
        )}
      </div>
    </div>
  );
}