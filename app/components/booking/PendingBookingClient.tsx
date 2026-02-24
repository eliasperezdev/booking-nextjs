"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { formatTime, formatDateFriendly } from "../../lib/dates";
import { createBookingUserAction } from "@/app/actions/bookings";
import { useRouter } from "next/navigation";

interface PendingBooking {
  expiresIn: number;
  from: string;
  to: string;
  resourceId: number;
  resourceName: string;
  resourceDescription: string;
}

interface Props {
  booking: PendingBooking;
  isLoggedIn: boolean;
}

export default function PendingBookingClient({ booking, isLoggedIn }: Props) {
  const [timeLeft, setTimeLeft] = useState(booking.expiresIn);
  const [isConfirming, setIsConfirming] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1)); 
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isExpired = timeLeft === 0;

  const timeDisplay = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

  const handleConfirm = async () => {
    const response = await createBookingUserAction(booking.from, booking.to, booking.resourceId);
    if (response.success) {
      router.push("/bookings");
    } else {
      alert(response.message || "Error al confirmar la reserva");
      setIsConfirming(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
      
      <div className="bg-gray-900 p-8 md:w-2/5 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-gray-400 font-bold tracking-widest text-xs uppercase mb-2">
            Resumen de tu turno
          </h2>
          <h3 className="text-2xl font-bold mb-1 text-white">
            {booking.resourceName}
          </h3>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            {booking.resourceDescription}
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-blue-500 mt-0.5">📅</span>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Fecha</p>
                <p className="font-medium text-lg capitalize">{formatDateFriendly(booking.from)}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <span className="text-blue-500 mt-0.5">⏰</span>
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold">Horario</p>
                <p className="font-medium text-lg">
                  {formatTime(booking.from)} a {formatTime(booking.to)} hs
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-800">
          <p className="text-sm text-gray-400 mb-2">Tiempo para confirmar:</p>
          <div className={`text-4xl font-mono font-bold tracking-wider ${isExpired ? 'text-red-500' : 'text-white'}`}>
            {timeDisplay}
          </div>
          {isExpired && <p className="text-red-400 text-sm mt-2 font-bold">¡Tu turno ha sido liberado!</p>}
        </div>
      </div>

      <div className="p-8 md:w-3/5 flex flex-col justify-center">
        
        {isExpired ? (
           <div className="text-center animate-in fade-in zoom-in duration-300">
             <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
               ⏳
             </div>
             <h3 className="text-xl font-bold text-gray-900 mb-2">Se acabó el tiempo</h3>
             <p className="text-gray-500 mb-6">El turno fue liberado para otros usuarios. Por favor, vuelve a realizar la búsqueda.</p>
             <Link href="/" className="bg-gray-900 text-white font-bold py-3 px-8 rounded-lg hover:bg-black transition">
               Buscar otro turno
             </Link>
           </div>
        ) : (
           <div className="animate-in fade-in duration-300">
              {isLoggedIn ? (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">¡Casi listo!</h3>
                  <p className="text-gray-600 mb-8">
                    Confirma tu reserva antes de que el contador llegue a cero.
                  </p>
                  
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8">
                    <p className="text-sm text-blue-800 font-medium">
                      ℹ️ Al confirmar, te comprometes a asistir al turno seleccionado.
                    </p>
                  </div>

                  <button
                    onClick={handleConfirm}
                    disabled={isConfirming}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isConfirming ? (
                      <span className="flex items-center gap-2">
                         <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                         Procesando...
                      </span>
                    ) : (
                      "Confirmar Reserva"
                    )}
                  </button>
                </div>
              ) : (
                <div className="text-center">
                   <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                     👤
                   </div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-2">Inicia sesión para continuar</h3>
                   <p className="text-gray-600 mb-8">
                     Necesitamos saber quién eres para asegurar tu lugar. Tu turno está guardado por los próximos minutos.
                   </p>
                   
                   <div className="flex flex-col gap-3">
                     <Link 
                       href="/login?callbackUrl=/booking" 
                       className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-xl transition-all shadow-md"
                     >
                       Iniciar Sesión
                     </Link>
                     <Link 
                       href="/register?callbackUrl=/booking" 
                       className="w-full bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 font-bold py-3 rounded-xl transition-all"
                     >
                       Crear una cuenta nueva
                     </Link>
                   </div>
                </div>
              )}
           </div>
        )}

      </div>
    </div>
  );
}