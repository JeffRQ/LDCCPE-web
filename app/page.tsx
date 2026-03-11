import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-900 via-green-800 to-red-800 px-6 text-white">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
        Sistema de Gestión del Estadio LDCCPE
      </h1>

      <p className="text-yellow-200 mb-8 text-center max-w-2xl">
        Plataforma web para administrar canchas, reservas, usuarios y control
        operativo del estadio.
      </p>

      <div className="flex gap-4 flex-wrap justify-center">
        <Link
          href="/login"
          className="bg-[#b22222] hover:bg-red-800 text-white px-6 py-3 rounded-lg font-semibold"
        >
          Iniciar sesión
        </Link>

        <Link
          href="/fields"
          className="bg-[#facc15] hover:bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold"
        >
          Ver canchas
        </Link>
      </div>
    </main>
  );
}