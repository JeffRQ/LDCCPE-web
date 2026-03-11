"use client";

import { useEffect, useState } from "react";
import {
  createReservation,
  deleteReservation,
  getReservations,
  updateReservation,
} from "@/services/reservations";
import { getFields } from "@/services/fields";

type Field = {
  id: number;
  nombre: string;
  tipo: string;
  estado: string;
};

type Reservation = {
  id: number;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  estado: string;
  user_id: number;
  field_id: number;
  User?: {
    nombre: string;
    email: string;
  };
  Field?: {
    nombre: string;
    tipo: string;
  };
};

export default function ReservationsPage() {
  const [fecha, setFecha] = useState("");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFin, setHoraFin] = useState("");
  const [fieldId, setFieldId] = useState("");
  const [fields, setFields] = useState<Field[]>([]);
  const [reservas, setReservas] = useState<Reservation[]>([]);
  const [mensaje, setMensaje] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [filtroFecha, setFiltroFecha] = useState("");
  const [filtroCancha, setFiltroCancha] = useState("");

  const cargarCanchas = async () => {
    try {
      const data = await getFields();
      setFields(data.canchas || []);
    } catch {
      console.error("Error al cargar canchas");
    }
  };

  const cargarReservas = async () => {
    try {
      const data = await getReservations({
        fecha: filtroFecha || undefined,
        field_id: filtroCancha || undefined,
      });
      setReservas(data.reservas || []);
    } catch {
      console.error("Error al cargar reservas");
    }
  };

  useEffect(() => {
    cargarCanchas();
  }, []);

  useEffect(() => {
    cargarReservas();
  }, [filtroFecha, filtroCancha]);

  const limpiarFormulario = () => {
    setFecha("");
    setHoraInicio("");
    setHoraFin("");
    setFieldId("");
    setEditandoId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const usuario =
        typeof window !== "undefined"
          ? JSON.parse(localStorage.getItem("usuario") || "{}")
          : {};

      if (editandoId) {
        await updateReservation(editandoId, {
          fecha,
          hora_inicio: horaInicio,
          hora_fin: horaFin,
          field_id: Number(fieldId),
          estado: "activa",
        });
        setMensaje("Reserva actualizada correctamente");
      } else {
        await createReservation({
          fecha,
          hora_inicio: horaInicio,
          hora_fin: horaFin,
          user_id: usuario.id,
          field_id: Number(fieldId),
        });
        setMensaje("Reserva creada correctamente");
      }

      limpiarFormulario();
      cargarReservas();
    } catch (error: any) {
      setMensaje(
        error?.response?.data?.mensaje || "Error al guardar la reserva"
      );
    }
  };

  const handleEditar = (reserva: Reservation) => {
    setFecha(reserva.fecha);
    setHoraInicio(reserva.hora_inicio);
    setHoraFin(reserva.hora_fin);
    setFieldId(String(reserva.field_id));
    setEditandoId(reserva.id);
    setMensaje("Editando reserva seleccionada");
  };

  const handleEliminar = async (id: number) => {
    const confirmar = confirm("¿Deseas eliminar esta reserva?");
    if (!confirmar) return;

    try {
      await deleteReservation(id);
      setMensaje("Reserva eliminada correctamente");
      cargarReservas();
    } catch (error: any) {
      setMensaje(
        error?.response?.data?.mensaje || "Error al eliminar la reserva"
      );
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-900">
        Gestión de Reservas
      </h1>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">
          {editandoId ? "Editar reserva" : "Crear nueva reserva"}
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          />

          <input
            type="time"
            value={horaInicio}
            onChange={(e) => setHoraInicio(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          />

          <input
            type="time"
            value={horaFin}
            onChange={(e) => setHoraFin(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          />

          <select
            value={fieldId}
            onChange={(e) => setFieldId(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
            required
          >
            <option value="">Seleccione una cancha</option>
            {fields.map((field) => (
              <option key={field.id} value={field.id}>
                {field.nombre} - {field.tipo}
              </option>
            ))}
          </select>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-[#14532d] hover:bg-green-800 text-white py-3 px-6 rounded-lg font-medium"
            >
              {editandoId ? "Actualizar reserva" : "Guardar reserva"}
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

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">Filtros</h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="date"
            value={filtroFecha}
            onChange={(e) => setFiltroFecha(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
          />

          <select
            value={filtroCancha}
            onChange={(e) => setFiltroCancha(e.target.value)}
            className="border border-gray-300 rounded-lg p-3 text-gray-900 bg-white"
          >
            <option value="">Todas las canchas</option>
            {fields.map((field) => (
              <option key={field.id} value={field.id}>
                {field.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <h2 className="text-xl font-semibold mb-4 text-[#14532d]">
          Listado de reservas
        </h2>

        {reservas.length === 0 ? (
          <p className="text-gray-700">No hay reservas registradas.</p>
        ) : (
          <div className="grid gap-4">
            {reservas.map((reserva) => (
              <div
                key={reserva.id}
                className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900">
                  {reserva.Field?.nombre || `Cancha #${reserva.field_id}`}
                </h3>

                <div className="mt-2 space-y-1 text-gray-700">
                  <p>
                    <span className="font-semibold text-gray-900">Fecha:</span>{" "}
                    {reserva.fecha}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Hora:</span>{" "}
                    {reserva.hora_inicio} - {reserva.hora_fin}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Estado:</span>{" "}
                    {reserva.estado}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-900">Usuario:</span>{" "}
                    {reserva.User?.nombre || `ID ${reserva.user_id}`}
                  </p>
                </div>

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => handleEditar(reserva)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-2 rounded-lg font-medium"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleEliminar(reserva.id)}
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