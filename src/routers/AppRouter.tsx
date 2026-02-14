import {Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "../components/ProductedRoute"
import Login from "../pages/Login"
import Dashboard from "../pages/Dashboard"

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login /> } />
            <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute> } />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    )
}

export default AppRouter;