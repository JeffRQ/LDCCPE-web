"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { getUser, logout } from "@/lib/auth";

export default function Navbar() {
  const router = useRouter();
  const usuario = getUser();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="w-full bg-[#14532d] text-white px-6 py-4 shadow flex items-center justify-between border-b-4 border-[#facc15]">
      <div className="flex items-center gap-4">
        
        <Image
          src="/1772952003690.png"
          alt="Logo LDCCPE"
          width={180}
          height={180}
          className="object-contain"
        />

        <div className="leading-tight">
          <h1 className="text-2xl font-extrabold">
            LDCCPE - Sistema del Estadio
          </h1>
          <p className="text-sm text-yellow-200">
            Gestión de canchas, reservas y control deportivo
          </p>
        </div>

      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium">
          {usuario?.nombre ? `Usuario: ${usuario.nombre}` : "Sin sesión"}
        </span>

        <button
          onClick={handleLogout}
          className="bg-[#b22222] hover:bg-red-800 text-white px-4 py-2 rounded-lg text-sm font-semibold"
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
}