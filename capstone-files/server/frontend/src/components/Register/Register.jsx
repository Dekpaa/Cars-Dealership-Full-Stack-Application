import React, { useState } from "react";

const FIELDS = [
  ["userName", "Username", "text"],
  ["firstName", "First Name", "text"],
  ["lastName", "Last Name", "text"],
  ["email", "Email", "email"],
  ["password", "Password", "password"],
];

const Register = () => {
  const [form, setForm] = useState({ userName: "", firstName: "", lastName: "", email: "", password: "" });
  const [error, setError] = useState("");

  const register = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${window.location.origin}/djangoapp/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (json.status) {
        sessionStorage.setItem("username", json.userName);
        window.location.href = window.location.origin;
      } else {
        setError(json.error === "Already Registered" ? "That username is already registered." : "Registration failed.");
      }
    } catch {
      setError("Could not reach the server. Try again.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "40px auto", padding: 20 }}>
      <h1>Sign-up</h1>
      <form onSubmit={register}>
        {FIELDS.map(([name, label, type]) => (
          <label key={name} style={{ display: "block", marginBottom: 12 }}>
            {label}
            <input
              name={name}
              type={type}
              required
              value={form[name]}
              onChange={(e) => setForm({ ...form, [name]: e.target.value })}
              style={{ display: "block", width: "100%", padding: 8 }}
            />
          </label>
        ))}
        {error && <p role="alert" style={{ color: "#b00020" }}>{error}</p>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
