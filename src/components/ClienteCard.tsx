import type { Cliente } from "../types/Cliente";

function ClienteCard({ cliente }: { cliente: Cliente }) {
  return (
    <article style={{ border: "1px solid #e0dfe5", borderRadius: 12, padding: 18, marginBottom: 18, background: "#faf8ff", textAlign: "left" }}>
      <h2 style={{ margin: "0 0 6px" }}>{cliente.nome}</h2>
      <p style={{ margin: "4px 0" }}><strong>E-mail:</strong> {cliente.email}</p>
      <p style={{ margin: "4px 0" }}><strong>Idade:</strong> {cliente.idade}</p>
      <p style={{ margin: "4px 0" }}><strong>Tipo:</strong> {cliente.tipoCliente}</p>
      <p style={{ margin: "4px 0" }}><strong>Status:</strong> {cliente.status}</p>
      <p style={{ margin: "4px 0" }}><strong>Data de nascimento:</strong> {cliente.dataNascimento}</p>
      <p style={{ margin: "4px 0" }}><strong>Interesses:</strong> {cliente.interesses.length > 0 ? cliente.interesses.join(", ") : "Nenhum"}</p>
      <p style={{ marginTop: 10 }}><strong>Observações:</strong> {cliente.observacoes || "Sem observações"}</p>
    </article>
  );
}

export default ClienteCard;
