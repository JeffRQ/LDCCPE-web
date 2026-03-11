"use client";

import { useEffect, useState } from "react";
import {
  getFields,
  createField,
  updateField,
  deleteField,
} from "@/services/fields";

type Field = {
  id: number;
  nombre: string;
  tipo: string;
  estado: string;
};

export default function FieldsPage() {
  const [fields, setFields] = useState<Field[]>([]);
  const [nombre, setNombre] = useState("");
  const [tipo, setTipo] = useState("");
  const [estado, setEstado] = useState("Disponible");
  const [mensaje, setMensaje] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const cargarCanchas = async () => {
    try {
      const data = await getFields();
      setFields(data.canchas || []);
    } catch (error) {
      console.error("Error al cargar canchas");
    }
  };

  useEffect(() => {
    cargarCanchas();
  }, []);

  const limpiarFormulario = () => {
    setNombre("");
    setTipo("");
    setEstado("Disponible");
    setEditandoId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editandoId) {
        await updateField(editandoId, { nombre, tipo, estado });
        setMensaje("Cancha actualizada correctamente");
      } else {
        await createField({ nombre, tipo, estado });
        setMensaje("Cancha creada correctamente");
      }

      limpiarFormulario();
      cargarCanchas();
    } catch (error: any) {
      setMensaje(
        error?.response?.data?.mensaje || "Error al guardar la cancha"
      );
    }
  };

  const handleEditar = (field: Field) => {
    setNombre(field.nombre);
    setTipo(field.tipo);
    setEstado(field.estado);
    setEditandoId(field.id);
    setMensaje("Editando cancha seleccionada");
  };

  const handleEliminar = async (id: number) => {
    const confirmar = confirm("¿Deseas eliminar esta cancha?");
    if (!confirmar) return;

    try {
      await deleteField(id);
      setMensaje("Cancha eliminada correctamente");
      cargarCanchas();
    } catch (error: any) {
      setMensaje(
        error?.response?.data?.mensaje || "Error al eliminar la cancha"
      );
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        Gestión de Canchas
      </h1>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">
          {editandoId ? "Editar cancha" : "Crear nueva cancha"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="text"
            placeholder="Nombre de la cancha"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          />

          <input
            type="text"
            placeholder="Tipo de cancha"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          />

          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
          >
            <option value="Disponible">Disponible</option>
            <option value="Ocupada">Ocupada</option>
            <option value="Mantenimiento">Mantenimiento</option>
            <option value="Inactiva">Inactiva</option>
          </select>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-[#14532d] hover:bg-green-800 text-white py-3 px-6 rounded-lg font-medium"
            >
              {editandoId ? "Actualizar cancha" : "Guardar cancha"}
            </button>

            {editandoId && (
              <button
                type="button"
                onClick={limpiarFormulario}
                className="bg-gray-300 hover:bg-gray-400 text-black py-3 px-6 rounded-lg font-medium"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        {mensaje && (
          <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 px-4 py-3">
            <p className="text-sm font-medium text-blue-700">{mensaje}</p>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">
          Listado de canchas
        </h2>

        {fields.length === 0 ? (
          <p className="text-gray-700">No hay canchas registradas.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {fields.map((field) => (
              <div
                key={field.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6"
              >
                <h3 className="text-xl font-bold text-gray-900">
                  {field.nombre}
                </h3>

                <div className="mt-2 space-y-1 text-gray-700">
                  <p>
                    <span className="font-semibold text-gray-900">Tipo:</span>{" "}
                    {field.tipo}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Estado:</span>{" "}
                    {field.estado}
                  </p>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEditar(field)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleEliminar(field.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}