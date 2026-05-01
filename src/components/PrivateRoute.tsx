import { Navigate } from "react-router-dom";

/*
Protege rotas privadas.
Se não estiver autenticado, volta para login.
*/

type Props = {
  children: React.ReactNode;
};

function PrivateRoute({ children }: Props) {
  const isAuthenticated = localStorage.getItem("auth");

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return <>{children}</>;
}

export default PrivateRoute;