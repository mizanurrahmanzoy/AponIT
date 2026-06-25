import { Navigate } from "react-router-dom";

interface Props {
    children: JSX.Element;
}

export default function ProtectedRoute({ children }: Props) {

    const token = localStorage.getItem("apon_admin_token");

    return token ? children : <Navigate to="/admin-login" replace />;
}