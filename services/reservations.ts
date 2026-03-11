import api from "./api";

export const getReservations = async (params?: {
  fecha?: string;
  field_id?: string | number;
}) => {
  const response = await api.get("/reservations", { params });
  return response.data;
};

export const createReservation = async (data: {
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  user_id: number;
  field_id: number;
}) => {
  const response = await api.post("/reservations", data);
  return response.data;
};

export const updateReservation = async (
  id: number,
  data: {
    fecha: string;
    hora_inicio: string;
    hora_fin: string;
    field_id: number;
    estado?: string;
  }
) => {
  const response = await api.put(`/reservations/${id}`, data);
  return response.data;
};

export const deleteReservation = async (id: number) => {
  const response = await api.delete(`/reservations/${id}`);
  return response.data;
};