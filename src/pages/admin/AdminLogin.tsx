import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { isAdminAuthenticated, loginAdmin } from "@/lib/adminAuth";
import "@/styles/admin.css";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const result = loginAdmin({ email, password });
    setLoading(false);
    if (result.ok === false) {
      setError(result.error);
      toast.error(result.error);
      return;
    }
    toast.success("Connexion réussie");
    navigate("/admin", { replace: true });
  };

  return (
    <div className="admin-login">
      <motion.div
        className="admin-login-card"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <div className="admin-login-brand">
          <div className="admin-login-mark">MZ</div>
          <div>
            <h1>Manzili</h1>
            <p>Connexion administrateur</p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="admin-login-form">
          <label htmlFor="admin-email">E-mail</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            autoFocus
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="email@example.com"
            required
          />
          <label htmlFor="admin-pass">Mot de passe</label>
          <input
            id="admin-pass"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="••••••••"
            required
          />
          {error && <p className="admin-login-error">{error}</p>}
          <button
            type="submit"
            className="admin-btn admin-btn-primary"
            style={{ width: "100%", marginTop: 6 }}
            disabled={loading}
          >
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <Link to="/" className="admin-back-link" style={{ display: "inline-block", marginTop: 18 }}>
          ← Retour au site
        </Link>
      </motion.div>
    </div>
  );
}
