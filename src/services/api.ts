import type { Cliente } from "../types/Cliente";

const API_BASE_URL = "http://localhost:3001";

export async function getClientes(): Promise<Cliente[]> {
  const response = await fetch(`${API_BASE_URL}/clientes`);

  if (!response.ok) {
    throw new Error("Não foi possível buscar os clientes.");
  }

  return response.json();
}

export async function createCliente(cliente: Omit<Cliente, "id">): Promise<Cliente> {
  const response = await fetch(`${API_BASE_URL}/clientes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(cliente),
  });

  if (!response.ok) {
    throw new Error("Não foi possível salvar o cliente.");
  }

  return response.json();
}
