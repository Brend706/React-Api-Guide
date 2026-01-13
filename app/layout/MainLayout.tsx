import { Outlet, Link } from "react-router";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen">
      {/* Menú lateral */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-4">
          Guía React
        </h2>

        <nav className="flex flex-col gap-2">
          <span className="text-gray-300 font-semibold mt-2">
            DOG API
          </span>

          <Link to="/dogs/random" className="hover:bg-gray-700 p-2 rounded">
            Perrito Aleatorio
          </Link>

          <Link to="/dogs/breeds" className="hover:bg-gray-700 p-2 rounded">
            Razas de Perros
          </Link>

          <Link to="/dogs/breedsfilter" className="hover:bg-gray-700 p-2 rounded">
            Filtro de Razas
          </Link>

          <span className="text-gray-300 font-semibold mt-4">
            POKEMON API
          </span>

          <Link to="/pokemon/search" className="hover:bg-gray-700 p-2 rounded">
            Buscador Pokémon
          </Link>

          <Link to="/pokemon/gallery" className="hover:bg-gray-700 p-2 rounded">
            Galería de Pokémons
          </Link>

          <Link to="/pokemon/list" className="hover:bg-gray-700 p-2 rounded">
            Paginación de Pokémons
          </Link>

          <Link to="/pokemon/team" className="hover:bg-gray-700 p-2 rounded">
            Equipo Pokémon
          </Link>

        </nav>
      </aside>

      {/* Contenido de las rutas */}
      <main className="flex-1 bg-gray-100 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
