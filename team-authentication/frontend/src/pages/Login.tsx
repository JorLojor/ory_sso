// team-authentication/frontend/src/pages/Login.tsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Login() {
  const [csrfToken, setCsrfToken] = useState("");
  const [flowId, setFlowId] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

useEffect(() => {
  const checkSession = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:4433/sessions/whoami", {
        withCredentials: true,
        headers: { Accept: "application/json" },
      });

      if (res.data?.active) {
        console.log("✅ Session aktif:", res.data.identity.traits.email);
        window.location.href = "/sessions";
        return;
      }
    } catch (err) {
      console.log("ℹ️ No active session, continue to login...");
    }

    initFlow();
  };

  const initFlow = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:4433/self-service/login/browser", {
        withCredentials: true,
        headers: { Accept: "application/json" },
      });

      setFlowId(res.data.id);
      setCsrfToken(
        res.data.ui.nodes.find(
          (n: any) => n.attributes.name === "csrf_token"
        )?.attributes?.value || ""
      );

      window.history.pushState({}, "", `/login?flow=${res.data.id}`);
    } catch (err) {
      console.error("❌ Error initializing login flow:", err);
    }
  };

  checkSession();
}, []);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!flowId) {
      setMessage("⚠️ Flow belum siap, refresh halaman dulu bro.");
      return;
    }

    setMessage("⏳ Logging in...");

    try {
      const res = await axios.post(
        `http://127.0.0.1:4433/self-service/login?flow=${flowId}`,
        {
          method: "password",
          csrf_token: csrfToken,
          identifier,
          password,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.data?.session) {
        setMessage(`✅ Logged in as ${res.data.session.identity.traits.email}`);
        setTimeout(() => {
          window.location.href = "/";
        }, 1500);
      } else {
        setMessage("⚠️ Login completed, but no session found.");
      }
    } catch (err: any) {
      console.error("Login Error:", err.response?.data || err);
      setMessage(`❌ ${err.response?.data?.error?.message || "Login failed"}`);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "4rem auto", textAlign: "center" }}>
      <h1>🔐 Login</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          type="email"
          placeholder="Email"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" style={{ padding: "0.5rem", cursor: "pointer" }}>
          Login
        </button>
      </form>
      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
