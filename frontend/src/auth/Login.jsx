import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      nav("/", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-wrapper">
      <h2>Login</h2>

      {error && <div style={{ color: "red", marginBottom: 10 }}>{error}</div>}

      <form onSubmit={onSubmit} style={{ display: "inline-block" }}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Password"
          style={{ marginLeft: 10 }}
        />
        <button className="btn-primary" style={{ marginLeft: 12 }}>
          Login
        </button>
      </form>

      <div style={{ marginTop: 20 }}>
        <strong>New user?</strong>{" "}
        <Link to="/signup" style={{ fontSize: 22 }}>
          Create an account →
        </Link>
      </div>
    </div>
  );
}
