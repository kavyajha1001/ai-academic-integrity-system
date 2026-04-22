import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

function AuthPage() {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("Logging in...");

    try {
      const res = await fetch(`${API_BASE}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Invalid credentials");
      }

      const data = await res.json();
      localStorage.setItem("token", data.access_token);

      const payload = JSON.parse(atob(data.access_token.split(".")[1]));
      if (payload.role === "student") navigate("/welcome");
      else if (payload.role === "teacher") navigate("/welcome");
      else if (payload.role === "admin") navigate("/welcome");
      else navigate("/welcome");
    } catch (err) {
      setMessage(err.message || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("Registering...");

    try {
      const res = await fetch(`${API_BASE}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Registration failed");
      }

      setMessage("Registration successful. You can now log in.");
      setMode("login");
      setPassword("");
    } catch (err) {
      setMessage(err.message || "Registration failed");
    }
  };

  const handleSubmit = mode === "login" ? handleLogin : handleRegister;

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <h1
        className="text-4xl md:text-5xl font-title italic text-white mb-2 text-center"
        style={{ fontFamily: "system-ui, sans-serif", fontStyle: "italic" }}
      >
        AI-Enabled Academic Integrity System
      </h1>

      <p className="text-gray-400 text-center mb-10 max-w-xl font-body" style={{ fontFamily: "Times New Roman, Times, serif" }}>
        Ensuring originality, fairness, and ethical academic submissions using Artificial Intelligence
      </p>

      <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-8 w-full max-w-md shadow-2xl">
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setMessage("");
            }}
            className={`flex-1 py-2 rounded-lg font-body transition ${
              mode === "login"
                ? "bg-amber-600 text-white"
                : "bg-zinc-800 text-gray-400 hover:text-white"
            }`}
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setMessage("");
            }}
            className={`flex-1 py-2 rounded-lg font-body transition ${
              mode === "register"
                ? "bg-amber-600 text-white"
                : "bg-zinc-800 text-gray-400 hover:text-white"
            }`}
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Register
          </button>
        </div>

        <h2 className="text-xl font-body text-white mb-6 text-center" style={{ fontFamily: "Times New Roman, Times, serif" }}>
          {mode === "login" ? "User Authentication" : "Create Account"}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 font-body"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 bg-zinc-800 border border-zinc-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500 font-body"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          />

          {mode === "register" && (
            <div>
              <label className="block text-gray-400 text-sm mb-2 font-body" style={{ fontFamily: "Times New Roman, Times, serif" }}>
                I want to register as:
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-800 border border-zinc-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500 font-body"
                style={{ fontFamily: "Times New Roman, Times, serif" }}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-500 text-white py-3 rounded-lg font-body transition font-semibold"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            {mode === "login" ? "Login" : "Register"}
          </button>
        </form>

        {message && (
          <p
            className={`text-center mt-4 text-sm font-body ${
              message.includes("success") ? "text-green-400" : "text-amber-400"
            }`}
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
