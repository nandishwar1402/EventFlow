
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await api.login(form);

      if (response.user) {
        localStorage.setItem(
          "eventflow-user",
          JSON.stringify(response.user)
        );
      }

      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    height: "58px",
    padding: "0 18px 0 53px",
    background: "#10110f",
    color: "#ffffff",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "12px",
    fontSize: "17px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "16px",
    color: "#d1d1d1",
    marginBottom: "11px",
    fontWeight: 500,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#10110f",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "55px 20px",
        boxSizing: "border-box",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          width: "100%",
          maxWidth: "650px",
        }}
      >
        {/* BRAND */}
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              marginBottom: "22px",
            }}
          >
            <Sparkles size={28} color="#d0b58a" />

            <span
              style={{
                fontSize: "25px",
                fontWeight: 700,
                letterSpacing: "5px",
              }}
            >
              EVENTFLOW
            </span>
          </div>

          <h1
            style={{
              fontSize: "38px",
              fontWeight: 700,
              marginBottom: "12px",
            }}
          >
            Welcome back
          </h1>

          <p style={{ color: "#999", fontSize: "16px" }}>
            Sign in to continue your event journey.
          </p>
        </div>

        {/* LOGIN FORM */}
        <form
          onSubmit={handleSubmit}
          style={{
            width: "100%",
            background: "#191a17",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "24px",
            padding: "42px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "25px",
            boxShadow: "0 25px 70px rgba(0,0,0,0.35)",
          }}
        >
          {/* EMAIL */}
          <div>
            <label style={labelStyle}>
              Email address
            </label>

            <div style={{ position: "relative" }}>
              <Mail
                size={21}
                color="#d0b58a"
                style={{
                  position: "absolute",
                  left: "18px",
                  top: "18px",
                }}
              />

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                required
                style={inputStyle}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label style={labelStyle}>
              Password
            </label>

            <div style={{ position: "relative" }}>
              <Lock
                size={21}
                color="#d0b58a"
                style={{
                  position: "absolute",
                  left: "18px",
                  top: "18px",
                }}
              />

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                style={inputStyle}
              />
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div
              style={{
                background: "rgba(248,113,113,0.1)",
                border: "1px solid rgba(248,113,113,0.2)",
                borderRadius: "12px",
                padding: "14px",
              }}
            >
              <p style={{ color: "#f87171", fontSize: "14px" }}>
                {error}
              </p>
            </div>
          )}

          {/* SIGN IN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              height: "58px",
              background: "#d0b58a",
              color: "#10110f",
              border: "none",
              borderRadius: "12px",
              fontSize: "17px",
              fontWeight: 700,
              cursor: loading ? "wait" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
            }}
          >
            {loading ? "Signing in..." : "Sign In"}

            {!loading && <ArrowRight size={21} />}
          </button>

          {/* REGISTER LINK */}
          <p
            style={{
              textAlign: "center",
              fontSize: "15px",
              color: "#999",
              margin: 0,
            }}
          >
            Don't have an account?{" "}

            <Link
              to="/register"
              style={{
                color: "#d0b58a",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Create account
            </Link>
          </p>
        </form>

        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            color: "#777",
            marginTop: "25px",
          }}
        >
          EVENTFLOW · Discover experiences that matter.
        </p>
      </motion.div>
    </div>
  );
}
