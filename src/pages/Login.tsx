import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

/*
Este componente representa a tela de login da aplicação.
Ele valida credenciais simuladas e redireciona para Home
quando o login for realizado com sucesso.
*/

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (localStorage.getItem("auth") === "true") {
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const emailCorreto = "admin@teste.com";
    const senhaCorreta = "123456";

    if (email === emailCorreto && senha === senhaCorreta) {
      localStorage.setItem("auth", "true");
      navigate("/home");
    } else {
      setErro("E-mail ou senha inválidos.");
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: 420, margin: "0 auto" }}>
      <h1>Login</h1>

      <form onSubmit={handleLogin} style={{ display: "grid", gap: "16px" }}>
        <label style={{ textAlign: "left" }}>
          E-mail
          <input
            type="email"
            placeholder="admin@teste.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", marginTop: 8, padding: "10px", borderRadius: 6, border: "1px solid #ccc" }}
          />
        </label>

        <label style={{ textAlign: "left" }}>
          Senha
          <input
            type="password"
            placeholder="123456"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            style={{ width: "100%", marginTop: 8, padding: "10px", borderRadius: 6, border: "1px solid #ccc" }}
          />
        </label>

        {erro && <p style={{ color: "red", margin: 0 }}>{erro}</p>}

        <button
          type="submit"
          style={{ padding: "12px", borderRadius: 8, border: "none", background: "#5a2d82", color: "white", cursor: "pointer" }}
        >
          Entrar
        </button>
      </form>
    </div>
  );
}

export default Login;