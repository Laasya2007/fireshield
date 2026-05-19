// src/auth/VerifyEmail.jsx
import React, { useState } from "react";
import { getAuth, sendEmailVerification, signOut } from "firebase/auth";

export default function VerifyEmail() {
  const auth = getAuth();
  const user = auth.currentUser;

  const [msg, setMsg] = useState("");

  async function resend() {
    await sendEmailVerification(user);
    setMsg("Verification email sent again!");
  }

  async function handleRefresh() {
    await user.reload();
    window.location.reload();
  }

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto" }}>
      <h2>Verify your email</h2>
      <p>A verification email was sent to: <b>{user?.email}</b></p>

      {msg && <div style={{ color: "green" }}>{msg}</div>}

      <button className="btn btn-primary me-2" onClick={resend}>
        Resend Email
      </button>

      <button className="btn btn-secondary" onClick={handleRefresh}>
        I Verified, Refresh
      </button>

      <div style={{ marginTop: "20px" }}>
        <button className="btn btn-danger" onClick={() => signOut(auth)}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
