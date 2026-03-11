import api from "./api";

export const getFields = async () => {
  const response = await api.get("/fields");
  return response.data;
};

export const createField = async (data: {
  nombre: string;
  tipo: string;
  estado: string;
}) => {
  const response = await api.post("/fields", data);
  return response.data;
};

export const updateField = async (
  id: number,
  data: {
    nombre: string;
    tipo: string;
    estado: string;
  }
) => {
  const response = await api.put(`/fields/${id}`, data);
  return response.data;
};

export const deleteField = async (id: number) => {
  const response = await api.delete(`/fields/${id}`);
  return response.data;
};