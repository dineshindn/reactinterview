import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
    const isAuthendicated = localStorage.getItem("token");

    if(!isAuthendicated) {
        return <Navigate to="/login" />;
    }

    return children || <Outlet />;
}

export default ProtectedRoute;