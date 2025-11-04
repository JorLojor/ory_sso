import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Session from "./pages/Sessions";


export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: "flex", gap: 20, justifyContent: "center", margin: 20 }}>
        <Link to="/">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/session">Session</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/sessions" element={<Session />} />
      </Routes>
    </BrowserRouter>
  );
}
