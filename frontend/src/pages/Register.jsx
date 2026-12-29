
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "attendee",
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
      const response = await api.register(form);

      if (response.user) {
        localStorage.setItem(
          "eventflow-user",
          JSON.stringify(response.user)
        );
      }

      navigate("/");
    } catch (err) {
      setError(err.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    height: "58px",
    padding: "0 18px",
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
            Create your account
          </h1>

          <p style={{ color: "#999", fontSize: "16px" }}>
            Join EventFlow and discover experiences.
          </p>
        </div>

        {/* FORM */}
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
          {/* NAME */}
          <div>
            <label style={labelStyle}>Full name</label>

            <div style={{ position: "relative" }}>
              <User
                size={21}
                color="#d0b58a"
                style={{
                  position: "absolute",
                  left: "18px",
                  top: "18px",
                }}
              />

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                autoComplete="name"
                required
                style={{ ...inputStyle, paddingLeft: "53px" }}
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label style={labelStyle}>Email address</label>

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
                style={{ ...inputStyle, paddingLeft: "53px" }}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label style={labelStyle}>Password</label>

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
                placeholder="Minimum 8 characters"
                minLength={8}
                autoComplete="new-password"
                required
                style={{ ...inputStyle, paddingLeft: "53px" }}
              />
            </div>
          </div>

          {/* ROLE */}
          <div>
            <label style={labelStyle}>Account type</label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{
                ...inputStyle,
                cursor: "pointer",
              }}
            >
              <option value="attendee">Attendee</option>
              <option value="organizer">Organizer</option>
            </select>
          </div>

          {/* ERROR */}
          {error && (
            <p style={{ color: "#f87171", fontSize: "14px" }}>
              {error}
            </p>
          )}

          {/* BUTTON */}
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
            {loading ? "Creating account..." : "Create Account"}
            {!loading && <ArrowRight size={21} />}
          </button>

          {/* LOGIN */}
          <p
            style={{
              textAlign: "center",
              fontSize: "15px",
              color: "#999",
              margin: 0,
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#d0b58a",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Sign in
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
