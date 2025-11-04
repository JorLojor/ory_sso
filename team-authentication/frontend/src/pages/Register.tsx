// team-authentication/frontend/src/pages/Register.tsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function Register() {
  const [csrfToken, setCsrfToken] = useState("");
  const [flowId, setFlowId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchFlow = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:4433/self-service/registration/browser", {
          withCredentials: true,
          headers: { Accept: "application/json" },
        });
        setCsrfToken(res.data.ui.nodes.find((n: any) => n.attributes.name === "csrf_token")?.attributes?.value || "");
        setFlowId(res.data.id);
      } catch (err) {
        console.error("Error when fetching flow:", err);
      }
    };
    fetchFlow();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("⏳ Registering...");

    try {
      const res = await axios.post(
        `http://127.0.0.1:4433/self-service/registration?flow=${flowId}`,
        {
          method: "password",
          csrf_token: csrfToken,
          "traits.email": email,
          password,
        },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.data?.session) {
        setMessage(`✅ Registered as ${res.data.session.identity.traits.email}`);
        setTimeout(() => {
          window.location.href = "/";
        }, 1500);
      } else {
        setMessage("⚠️ Registration completed, but no session detected.");
      }
    } catch (err: any) {
      console.error(err);
      setMessage(`❌ ${err.response?.data?.error?.message || "Registration failed"}`);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "4rem auto", textAlign: "center" }}>
      <h1>🧾 Register</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          Register
        </button>
      </form>
      {message && <p style={{ marginTop: "1rem" }}>{message}</p>}
    </div>
  );
}
