import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

function Welcome() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/");
      return;
    }

    fetch(`${API_BASE}/users/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Session expired");
        return res.json();
      })
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      })
      .finally(() => setLoading(false));
  }, [token, navigate]);

  const goToDashboard = () => {
    if (!user) return;
    if (user.role === "student") navigate("/student");
    else if (user.role === "teacher") navigate("/teacher");
    else if (user.role === "admin") navigate("/admin");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-gray-400 font-body" style={{ fontFamily: "Times New Roman, Times, serif" }}>
          Loading...
        </p>
      </div>
    );
  }

  const displayName = user?.username || "User";
  const roleLabel = user?.role === "student" ? "Student" : user?.role === "teacher" ? "Teacher" : "Admin";

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1
          className="text-4xl md:text-6xl font-title italic text-white mb-4"
          style={{ fontFamily: "system-ui, sans-serif", fontStyle: "italic" }}
        >
          Welcome, {displayName}!
        </h1>

        <p
          className="text-gray-400 text-xl mb-2 font-body"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          You are logged in as <span className="text-amber-400">{roleLabel}</span>.
        </p>

        <p
          className="text-gray-500 mb-10 font-body"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          AI-Enabled Academic Integrity System
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={goToDashboard}
            className="px-8 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-body transition font-semibold"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Go to Dashboard
          </button>
          <button
            onClick={handleLogout}
            className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 text-gray-300 rounded-lg font-body transition border border-zinc-600"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Welcome;
