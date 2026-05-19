// src/components/Header.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Header() {
  const { user } = useAuth();
  const nav = useNavigate();

  async function onSignOut() {
    try {
      await signOut(auth);
      nav("/login", { replace: true });
    } catch (e) {
      console.error("signOut failed", e);
      alert("Sign out failed: " + e.message);
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", padding: 8, borderBottom: "1px solid #eee" }}>
      <div style={{ fontWeight: 700, marginRight: 12 }}>FireShield Dashboard</div>
      <div style={{ marginLeft: "auto" }}>
        {!user ? (
          <>
            <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
            <Link to="/signup">Sign up</Link>
          </>
        ) : (
          <>
            <span style={{ marginRight: 8 }}>{user.email}</span>
            <button onClick={onSignOut} style={{ padding: '6px 10px' }}>Sign out</button>
          </>
        )}
      </div>
    </div>
  );
}
