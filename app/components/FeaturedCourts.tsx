import Link from "next/link";

const FEATURED_COURTS = [
  {
    id: "c1",
    name: "Cancha 1 - La Techada",
    slug: "cancha-1-techada",
    type: "Futbol 5",
    image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&q=80&w=800", // Foto de futbol sintético
    price: 18000,
    rating: 4.8,
    reviews: 124,
    location: "Sáenz Peña, Centro",
    features: ["Techada", "Césped FIFA", "Bar"],
    isPopular: true, 
  },
  {
    id: "c2",
    name: "Court Central - Cristal",
    slug: "court-central-padel",
    type: "Padel",
    image: "https://images.unsplash.com/photo-1620165074212-057d3896561e?auto=format&fit=crop&q=80&w=800", // Foto de padel
    price: 14000,
    rating: 4.9,
    reviews: 85,
    location: "Sáenz Peña, Zona Norte",
    features: ["Panorámica", "Outdoor", "Iluminación LED"],
    isPopular: false,
  },
  {
    id: "s1",
    name: "Salón VIP Eventos",
    slug: "salon-vip",
    type: "Eventos",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800", // Foto salón
    price: 50000,
    rating: 5.0,
    reviews: 32,
    location: "Sáenz Peña, Centro",
    features: ["A/C", "Cocina", "Proyector 4K"],
    isPopular: false,
  },
];

export default function FeaturedCourts() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
              Espacios Destacados
            </h2>
            <p className="mt-2 text-gray-600 text-lg">
              Las canchas y salones preferidos por nuestros jugadores en Sáenz Peña.
            </p>
          </div>
          <Link 
            href="/reservar" 
            className="hidden md:inline-flex items-center font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Ver disponibilidad completa
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_COURTS.map((court) => (
            <Link key={court.id} href={`/cancha/${court.slug}`} className="group">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 h-full flex flex-col">
                
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={court.image}
                    alt={court.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-gray-800 shadow-sm">
                    {court.type}
                  </div>

                  {court.isPopular && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      Más Reservada
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {court.name}
                    </h3>
                    <div className="flex items-center bg-gray-50 px-2 py-1 rounded-lg">
                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                      <span className="text-sm font-bold text-gray-800">{court.rating}</span>
                      <span className="text-xs text-gray-400 ml-1">({court.reviews})</span>
                    </div>
                  </div>

                  <div className="flex items-center text-gray-500 mb-4 text-sm">
                    <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {court.location}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {court.features.map((feature, i) => (
                      <span key={i} className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-semibold">Precio por hora</p>
                      <p className="text-xl font-bold text-gray-900">
                        ${court.price.toLocaleString("es-AR")}
                      </p>
                    </div>
                    <span className="bg-gray-900 text-white p-2 rounded-full group-hover:bg-blue-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>

                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Link 
            href="/reservar" 
            className="inline-block w-full bg-white border border-gray-300 text-gray-700 font-bold py-3 px-6 rounded-lg shadow-sm hover:bg-gray-50 transition-colors"
          >
            Ver todas las canchas
          </Link>
        </div>

      </div>
    </section>
  );
}