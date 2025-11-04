// team-authentication/frontend/src/pages/Sessions.tsx
import { useEffect, useState } from "react";
import axios from "axios";
import { clearCookies } from "../utils/clearCookies";

export default function Sessions() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:4433/sessions/whoami", {
          withCredentials: true,
          headers: { Accept: "application/json" },
        });

        

        setSession(res.data);
        setLoading(false);
      } catch (err: any) {
        console.error("❌ Error fetching session:", err.response?.data || err);
        setMessage("⚠️ Belum login atau session expired.");
        setLoading(false);
      }
    };

    fetchSession();
  }, []);

  const handleLogout = async () => {
  try {
    const res = await axios.get("http://127.0.0.1:4433/self-service/logout/browser", {
      withCredentials: true,
      headers: { Accept: "application/json" },
    });
    const logoutUrl = res.data.logout_url;

    if (logoutUrl) {
      
      await axios.get(logoutUrl, { withCredentials: true });
      clearCookies();

      setSession(null);
      setMessage("👋 Logout berhasil dan session dihapus.");
      setTimeout(() => {
        window.location.href = "/login";
      }, 1000);
    } else {
      setMessage("⚠️ Logout URL tidak ditemukan.");
    }
  } catch (err: any) {
    console.error("Error logging out:", err.response?.data || err);
    setMessage("Gagal logout.");
  }
};

  if (loading) return <p style={{ textAlign: "center" }}>⏳ Loading session...</p>;

  return (
    <div style={{ maxWidth: 500, margin: "3rem auto", textAlign: "center" }}>
      <h1>Session Info</h1>

      {session ? (
        <>
          <p>
            <strong>Email:</strong> {session.identity.traits.email}
          </p>
          <p>
            <strong>Session ID:</strong> {session.id}
          </p>
          <p>
            <strong>Status:</strong> ✅ Active
          </p>
          <button
            onClick={handleLogout}
            style={{
              marginTop: "1rem",
              padding: "0.5rem 1rem",
              cursor: "pointer",
              background: "#dc2626",
              color: "white",
              border: "none",
              borderRadius: "6px",
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <p>{message || "Belum ada session aktif."}</p>
      )}
    </div>
  );
}
