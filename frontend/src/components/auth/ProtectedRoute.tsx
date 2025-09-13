import { Navigate } from "react-router";
import useAuthStore from "../../store/authStore";
import React from "react";

interface Props {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {

    const { user } = useAuthStore();
    
    if (!user) {
        return <Navigate to="/auth/login" replace />
    }

    return (
        <>{children}</>
    )
}

export default ProtectedRoute