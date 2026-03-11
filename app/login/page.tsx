"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginRequest } from "@/services/auth";
import { saveSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMensaje("");

    try {
      const data = await loginRequest(email, password);
      saveSession(data.token, data.usuario);
      router.push("/dashboard");
    } catch (error: any) {
      setMensaje(error?.response?.data?.mensaje || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-center justify-center px-4 bg-cover bg-center"
      style={{
        backgroundImage: "url('/f597001714.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <form
        onSubmit={handleLogin}
        className="relative z-10 bg-white/90 backdrop-blur-sm border border-gray-200 p-8 rounded-xl shadow-xl w-full max-w-md"
      >
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-900">
          Login LDCCPE
        </h1>

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border border-gray-300 text-gray-900 p-3 rounded-lg mb-4 bg-white"
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border border-gray-300 text-gray-900 p-3 rounded-lg mb-4 bg-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#14532d] hover:bg-green-800 text-white py-3 rounded-lg disabled:opacity-50 font-medium"
        >
          {loading ? "Ingresando..." : "Ingresar"}
        </button>

        {mensaje && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3">
            <p className="text-red-700 text-sm text-center">{mensaje}</p>
          </div>
        )}
      </form>
    </div>
  );
}