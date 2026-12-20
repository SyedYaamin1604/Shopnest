// import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'


const testUser = {
    id: "1",
    name: "Syed Ahmed",
    role: "admin", // change to "user" to test the other side
};


const ProtectedRoutes = ({ role }: { role: "user" | "admin" }) => {
    return testUser.role === role ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoutes;