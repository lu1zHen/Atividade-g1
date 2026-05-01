import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/login");
  };

  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", padding: "18px 0", borderBottom: "1px solid #ddd" }}>
      <nav style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <Link to="/home" style={{ textDecoration: "none", color: "#5a2d82", fontWeight: 600 }}>
          Início
        </Link>
        <Link to="/novo" style={{ textDecoration: "none", color: "#5a2d82", fontWeight: 600 }}>
          Novo cliente
        </Link>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #5a2d82", background: "white", color: "#5a2d82", cursor: "pointer" }}
      >
        Logout
      </button>
    </header>
  );
}

export default Header;
