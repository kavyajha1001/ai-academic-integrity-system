import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

function TeacherDashboard() {
  const [user, setUser] = useState(null);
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
        if (!res.ok) throw new Error("Unauthorized");
        return res.json();
      })
      .then((data) => {
        if (data.role !== "teacher" && data.role !== "admin") navigate("/welcome");
        else setUser(data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, [token, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black p-6 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1
            className="text-3xl md:text-4xl font-title italic text-white"
            style={{ fontFamily: "system-ui, sans-serif", fontStyle: "italic" }}
          >
            Welcome, {user.username}
          </h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate("/welcome")}
              className="px-4 py-2 bg-zinc-800 text-gray-300 rounded-lg font-body hover:bg-zinc-700"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
            >
              Home
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-zinc-800 text-gray-300 rounded-lg font-body hover:bg-zinc-700"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
            >
              Logout
            </button>
          </div>
        </div>

        <p
          className="text-gray-400 mb-8 font-body"
          style={{ fontFamily: "Times New Roman, Times, serif" }}
        >
          Teacher Dashboard — Create assignments and course materials. More features coming soon.
        </p>

        <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6">
          <h2
            className="text-xl font-body text-white mb-4"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Teacher Controls
          </h2>
          <p
            className="text-gray-500 font-body"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Assignment creation and material management will be available in the next phase.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;
