'use client';

import Link from "next/link";
import { useState } from "react";
import BlockTimeModal from "../components/admin/BlockTimeModal";

const RESOURCES = [
  { id: "c1", name: "Cancha 1 - Fútbol" },
  { id: "c2", name: "Cancha 2 - Fútbol" },
  { id: "p1", name: "Pádel Central" },
  { id: "s1", name: "Salón Eventos" },
];

export default function AdminDashboard() {
  const [isBlockModalOpen, setIsBlockModalOpen] = useState(false);
  const weeklyRevenue = [40, 65, 50, 85, 90, 100, 75]; 

  const handleBlockConfirm = (data: any) => {
    console.log("Datos de bloqueo:", data);
    // Aquí llamarías a tu API: await createTimeBlock(data);
    alert(`Bloqueo creado: ${data.reason} (${data.isAllDay ? 'Todo el día' : data.startTime})`);
  };

  return (
    <div className="space-y-8">
      
      {/* HEADER SIMPLE */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Resumen de actividad para hoy, 13 de Febrero</p>
        </div>
        <div className="flex gap-3">
        <button 
            onClick={() => setIsBlockModalOpen(true)}
            className="bg-white border border-gray-300 text-red-600 hover:bg-red-50 hover:border-red-300 px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
            </svg>
            Bloquear Horario
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm flex items-center">
            <span className="text-lg mr-1 leading-none">+</span> Nueva Reserva
          </button>
        </div>
      </div>

      {/* 1. SECCIÓN DE KPIs (Tarjetas Superiores) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI: Ingresos Hoy */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Ingresos Hoy</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">$145.000</h3>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-0.5 rounded-full mt-2 inline-block">
              +12% vs ayer
            </span>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* KPI: Por Cobrar (Pendiente) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Pendiente de Cobro</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">$32.000</h3>
            <p className="text-xs text-gray-400 mt-1">Señas pendientes o pago en cancha</p>
          </div>
          <div className="p-3 bg-orange-50 rounded-lg">
            <svg className="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* KPI: Ocupación */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Ocupación</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">78%</h3>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
              <div className="bg-green-500 h-1.5 rounded-full" style={{ width: "78%" }}></div>
            </div>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* KPI: Reservas Activas */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Jugando Ahora</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-2">3 / 4</h3>
            <p className="text-xs text-green-600 mt-1 font-semibold">Canchas ocupadas</p>
          </div>
          <div className="p-3 bg-purple-50 rounded-lg">
            <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. SECCIÓN PRINCIPAL (Gráfico y Live Feed) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* GRÁFICO DE INGRESOS SEMANALES */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-900">Ingresos Semanales</h3>
            <select className="text-sm border-gray-300 rounded-lg text-gray-600 focus:ring-blue-500">
              <option>Esta Semana</option>
              <option>Mes Pasado</option>
            </select>
          </div>
          
          {/* Gráfico CSS Puro */}
          <div className="h-64 flex items-end justify-between space-x-2 px-2">
            {weeklyRevenue.map((height, index) => (
              <div key={index} className="flex flex-col items-center flex-1 group">
                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 mb-2 bg-gray-900 text-white text-xs rounded py-1 px-2 transition-opacity">
                  ${height * 1000}
                </div>
                {/* Barra */}
                <div 
                  className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 hover:bg-blue-600 ${
                    index === 6 ? 'bg-blue-600' : 'bg-blue-100' // Resaltar "Hoy"
                  }`}
                  style={{ height: `${height}%` }}
                ></div>
                {/* Etiqueta */}
                <span className={`text-xs mt-2 ${index === 6 ? 'font-bold text-gray-900' : 'text-gray-400'}`}>
                  {['L', 'M', 'M', 'J', 'V', 'S', 'D'][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* LIVE FEED (Qué está pasando ahora) */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Estado Actual</h3>
          <div className="space-y-4">

            <div className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100 opacity-75 grayscale-[0.2]">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 mr-3">
                🛠️
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-sm font-bold text-gray-800">Cancha 2</p>
                  <span className="text-xs font-mono text-red-600 bg-white px-2 rounded border border-red-200">Todo el día</span>
                </div>
                <p className="text-xs text-red-500 font-medium">Mantenimiento: Pintura piso</p>
              </div>
            </div>
            
            {/* Cancha 1: Ocupada */}
            <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mr-3">
                ⚽
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-sm font-bold text-gray-900">Cancha 1</p>
                  <span className="text-xs font-mono text-gray-500 bg-white px-2 rounded border border-gray-200">19:00 - 20:00</span>
                </div>
                <p className="text-xs text-gray-500">Reservado por: <strong>Juan Perez</strong></p>
                <div className="mt-2 w-full bg-gray-200 h-1 rounded-full">
                  <div className="bg-green-500 h-1 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <p className="text-[10px] text-gray-400 text-right mt-0.5">Quedan 35 min</p>
              </div>
            </div>

            {/* Cancha 2: Libre */}
            <div className="flex items-center p-3 bg-white rounded-lg border border-dashed border-gray-300">
              <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mr-3">
                ⚽
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-500">Cancha 2</p>
                <p className="text-xs text-green-600 font-medium">Disponible ahora</p>
              </div>
              <button className="text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-md hover:bg-blue-100 font-medium">
                Reservar
              </button>
            </div>

            {/* Padel: Ocupada */}
             <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mr-3">
                🎾
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <p className="text-sm font-bold text-gray-900">Padel Central</p>
                  <span className="text-xs font-mono text-gray-500 bg-white px-2 rounded border border-gray-200">18:30 - 20:00</span>
                </div>
                <p className="text-xs text-gray-500">Torneo Local</p>
                <div className="mt-2 w-full bg-gray-200 h-1 rounded-full">
                  <div className="bg-blue-500 h-1 rounded-full" style={{ width: '90%' }}></div>
                </div>
                <p className="text-[10px] text-red-500 font-bold text-right mt-0.5">Finaliza en 5 min</p>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* 3. ÚLTIMAS RESERVAS (Tabla simplificada) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Últimas Reservas</h3>
            <Link href="/admin/bookings" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                Ver todas
            </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th className="px-6 py-3">Cliente</th>
                <th className="px-6 py-3">Cancha</th>
                <th className="px-6 py-3">Hora</th>
                <th className="px-6 py-3">Estado</th>
                <th className="px-6 py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Marta López</td>
                <td className="px-6 py-4">Salón de Eventos</td>
                <td className="px-6 py-4">Sáb, 15 Feb - 21:00</td>
                <td className="px-6 py-4">
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">Pendiente Seña</span>
                </td>
                <td className="px-6 py-4">$50.000</td>
              </tr>
              <tr className="bg-white border-b hover:bg-gray-50">
                <td className="px-6 py-4 font-medium text-gray-900">Carlos Tevez</td>
                <td className="px-6 py-4">Cancha 1</td>
                <td className="px-6 py-4">Hoy, 22:00</td>
                <td className="px-6 py-4">
                  <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Confirmada</span>
                </td>
                <td className="px-6 py-4">$15.000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    <BlockTimeModal
        isOpen={isBlockModalOpen}
        onClose={() => setIsBlockModalOpen(false)}
        onConfirm={handleBlockConfirm}
        resources={RESOURCES}
      />
    </div>
  );
}