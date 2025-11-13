import React, { useState } from "react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function sendEmail(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/auth/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (data.ok) {
        setMessage("Password reset link sent to your email!");
        setEmail("");
      } else {
        setError(data.error || "Failed to send reset link");
      }
    } catch (err) {
      setError("Network error: " + err.message);
    }
  }

  return (
    <div style={{ padding: "40px", maxWidth: "400px", margin: "100px auto" }}>
      <h2>Forgot Password</h2>
      {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}
      {message && <p style={{ color: "green", marginBottom: "10px" }}>{message}</p>}
      <form onSubmit={sendEmail} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "10px", fontSize: "16px" }}
        />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#ffc107", color: "black", border: "none", cursor: "pointer" }}>
          Send Reset Link
        </button>
      </form>
      <p style={{ marginTop: "15px" }}>
        <a href="/login">Back to Login</a>
      </p>
    </div>
  );
}
