"use client";

export default function DashboardPage() {
  const usuario =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("usuario") || "{}")
      : {};

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        Panel Principal
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-2 text-[#14532d]">
            Usuario activo
          </h2>
          <p className="text-gray-800">{usuario?.nombre || "No autenticado"}</p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-2 text-[#14532d]">Rol</h2>
          <p className="text-gray-800">{usuario?.rol || "Sin rol"}</p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
          <h2 className="text-lg font-semibold mb-2 text-[#14532d]">
            Estado del sistema
          </h2>
          <p className="text-gray-800">Operativo</p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">
          Resumen general
        </h2>

        <p className="text-gray-700 leading-relaxed">
          Bienvenido al sistema web de gestión del Estadio LDCCPE. Desde este
          panel puedes administrar canchas, reservas y demás procesos
          operativos del estadio de manera organizada.
        </p>
      </div>
    </div>
  );
}