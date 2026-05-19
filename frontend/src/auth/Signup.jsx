// src/auth/Signup.jsx
import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState(""), [password, setPassword] = useState(""), [error, setError] = useState("");
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // optionally send verification email here or navigate to /verify
      nav("/verify");
    } catch (err) {
      setError(err.message || String(err));
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: 40 }}>
      <h3>Create account</h3>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <form onSubmit={onSubmit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="form-control mb-2" />
        <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="form-control mb-2" />
        <button className="btn btn-primary">Sign up</button>
      </form>
    </div>
  );
}
