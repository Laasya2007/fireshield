// src/hooks/useAuth.js
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

/**
 * Returns { user, loading } and logs auth state changes.
 */
export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("useAuth: subscribing to onAuthStateChanged");
    const unsub = onAuthStateChanged(
      auth,
      (u) => {
        console.log("useAuth: onAuthStateChanged ->", u);
        setUser(u);
        setLoading(false);
      },
      (err) => {
        console.error("useAuth: onAuthStateChanged error", err);
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return { user, loading };
}
