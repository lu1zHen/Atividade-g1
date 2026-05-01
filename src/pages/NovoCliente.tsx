import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { createCliente } from "../services/api";
import type { Cliente } from "../types/Cliente";

type NovoClienteForm = {
  nome: string;
  email: string;
  idade: string;
  tipoCliente: string;
  status: string;
  dataNascimento: string;
  interesses: string[];
  observacoes: string;
};

function NovoCliente() {
  const navigate = useNavigate();
  const [form, setForm] = useState<NovoClienteForm>({
    nome: "",
    email: "",
    idade: "",
    tipoCliente: "Pessoa Física",
    status: "Ativo",
    dataNascimento: "",
    interesses: [],
    observacoes: "",
  });
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleInteresses = (interest: string) => {
    setForm((prev) => {
      const possui = prev.interesses.includes(interest);
      const interesses = possui
        ? prev.interesses.filter((item) => item !== interest)
        : [...prev.interesses, interest];

      return {
        ...prev,
        interesses,
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErro("");

    if (!form.nome.trim() || !form.email.trim() || !form.dataNascimento.trim() || !form.idade.trim()) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    const novoCliente: Omit<Cliente, "id"> = {
      ...form,
      idade: Number(form.idade),
    };

    try {
      setSalvando(true);
      await createCliente(novoCliente);
      navigate("/home");
    } catch (error) {
      setErro(error instanceof Error ? error.message : "Falha ao salvar cliente.");
    } finally {
      setSalvando(false);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: 860, margin: "0 auto" }}>
      <Header />

      <section style={{ textAlign: "left", marginTop: 24 }}>
        <h1>Novo cliente</h1>
        <p>Preencha os dados abaixo para cadastrar um novo cliente.</p>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16, marginTop: 24 }}>
          <label style={{ display: "grid", gap: 8 }}>
            Nome completo *
            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              required
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 8 }}>
            E-mail *
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 8 }}>
            Idade *
            <input
              type="number"
              name="idade"
              value={form.idade}
              onChange={handleChange}
              min={0}
              required
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </label>

          <label style={{ display: "grid", gap: 8 }}>
            Tipo de cliente
            <select
              name="tipoCliente"
              value={form.tipoCliente}
              onChange={handleChange}
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            >
              <option value="Pessoa Física">Pessoa Física</option>
              <option value="Pessoa Jurídica">Pessoa Jurídica</option>
            </select>
          </label>

          <fieldset style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16 }}>
            <legend>Status</legend>
            <label>
              <input
                type="radio"
                name="status"
                value="Ativo"
                checked={form.status === "Ativo"}
                onChange={handleChange}
              />
              Ativo
            </label>
            <label style={{ marginLeft: 16 }}>
              <input
                type="radio"
                name="status"
                value="Inativo"
                checked={form.status === "Inativo"}
                onChange={handleChange}
              />
              Inativo
            </label>
          </fieldset>

          <label style={{ display: "grid", gap: 8 }}>
            Data de nascimento *
            <input
              type="date"
              name="dataNascimento"
              value={form.dataNascimento}
              onChange={handleChange}
              required
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </label>

          <fieldset style={{ border: "1px solid #ccc", borderRadius: 8, padding: 16 }}>
            <legend>Interesses</legend>
            {[
              "Newsletter",
              "Promoções",
              "Suporte",
            ].map((interest) => (
              <label key={interest} style={{ display: "block", marginTop: 8 }}>
                <input
                  type="checkbox"
                  checked={form.interesses.includes(interest)}
                  onChange={() => handleInteresses(interest)}
                />
                <span style={{ marginLeft: 8 }}>{interest}</span>
              </label>
            ))}
          </fieldset>

          <label style={{ display: "grid", gap: 8 }}>
            Observações
            <textarea
              name="observacoes"
              value={form.observacoes}
              onChange={handleChange}
              rows={5}
              style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </label>

          {erro && <p style={{ color: "red" }}>{erro}</p>}

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={salvando}
              style={{ padding: "12px 18px", borderRadius: 8, border: "none", background: "#5a2d82", color: "white", cursor: "pointer" }}
            >
              {salvando ? "Salvando..." : "Salvar cliente"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/home")}
              style={{ padding: "12px 18px", borderRadius: 8, border: "1px solid #ccc", background: "white", cursor: "pointer" }}
            >
              Voltar para lista
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default NovoCliente;