import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("Logging in...");

    try {
      const res = await fetch("http://127.0.0.1:8000/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await res.json();
      localStorage.setItem("token", data.access_token);

      const payload = JSON.parse(atob(data.access_token.split(".")[1]));

      if (payload.role === "student") {
        navigate("/student");
      } else if (payload.role === "teacher") {
        navigate("/teacher");
      } else {
        navigate("/");
      }

    } catch (err) {
      setMessage("❌ Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-serif italic text-blue-900 mb-2 text-center">
        AI-Enabled Academic Integrity System
      </h1>

      <p className="text-gray-600 text-center mb-8 max-w-xl">
        Ensuring originality, fairness, and ethical academic submissions using Artificial Intelligence
      </p>

      <div className="bg-white shadow-lg rounded-xl p-8 max-w-md w-full">
        <h2 className="text-xl font-semibold mb-6 text-center">
          User Authentication
        </h2>

        <form className="space-y-4" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-900 text-white py-2 rounded-lg"
          >
            Login
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-sm">{message}</p>
        )}
      </div>
    </div>
  );
}

export default Login;