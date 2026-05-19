import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";


import Header from "./components/Header";
import Dashboard from "./Dashboard";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import VerifyEmail from "./auth/VerifyEmail";
import ProtectedRoute from "./ProtectedRoute";


export default function App() {
return (
<BrowserRouter>
<Header />


<div style={{ maxWidth: 1200, margin: "12px auto", padding: "0 12px" }}>
<Routes>
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/verify" element={<VerifyEmail />} />


{/* Protected dashboard — requires authenticated and email-verified user */}
<Route
path="/"
element={
<ProtectedRoute>
<Dashboard />
</ProtectedRoute>
}
/>


{/* simple 404 fallback */}
<Route path="*" element={<div style={{ padding: 24 }}>Page not found.</div>} />
</Routes>
</div>
</BrowserRouter>
);
}