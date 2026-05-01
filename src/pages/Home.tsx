import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import ClienteCard from "../components/ClienteCard";
import { getClientes } from "../services/api";
import type { Cliente } from "../types/Cliente";

function Home() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError("");

    getClientes()
      .then((data) => {
        setClientes(data);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Falha ao carregar clientes.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "24px", maxWidth: 960, margin: "0 auto" }}>
      <Header />

      <section style={{ marginTop: "24px", textAlign: "left" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <div>
            <h1>Clientes</h1>
            <p>Listagem de clientes cadastrados na API.</p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/novo")}
            style={{ padding: "12px 18px", borderRadius: 8, border: "none", background: "#5a2d82", color: "white", cursor: "pointer" }}
          >
            Novo cliente
          </button>
        </div>

        <div style={{ marginTop: "24px" }}>
          {loading ? (
            <p>Carregando clientes...</p>
          ) : error ? (
            <p style={{ color: "red" }}>{error}</p>
          ) : clientes.length === 0 ? (
            <p>Nenhum cliente cadastrado. Cadastre um novo cliente para começar.</p>
          ) : (
            clientes.map((cliente) => <ClienteCard key={cliente.id} cliente={cliente} />)
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;