import { getAllResourcesAction } from "./actions/resources";
import FeaturedCourts from "./components/FeaturedCourts";
import HeroSearch from "./components/HeroSearch";

export default async function Home() {

    const resources = await getAllResourcesAction();
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative bg-blue-900 text-white pt-16 pb-32 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900 to-blue-800 opacity-90 z-0"></div>
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 z-0"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Tu cancha, a un click.
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Reserva canchas de Fútbol 5, Pádel y Vóley o nuestro salón de eventos al instante.
          </p>
        </div>
      </section>

      <div className="-mt-24 mb-12">
         <HeroSearch resources={resources} />
      </div>

      <FeaturedCourts />

      <section className="bg-blue-600 py-16 text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">¿Tienes un torneo? Organízalo con nosotros</h2>
          <p className="text-blue-100 mb-8 text-lg">Te ayudamos con la gestión de llaves, árbitros y premios.</p>
          <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all">
            Contactar Organización
          </button>
        </div>
      </section>
    </div>
  );
}