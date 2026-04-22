import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = "http://127.0.0.1:8000";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submission, setSubmission] = useState("");
  const [summaryInput, setSummaryInput] = useState("");
  const [summaryResult, setSummaryResult] = useState("");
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
        if (data.role !== "student") navigate("/welcome");
        else setUser(data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
  }, [token, navigate]);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE}/assignments/all`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAssignments(data))
      .catch(() => {});
  }, [token]);

  const handleSubmit = async () => {
    if (!selectedAssignment || !submission) return;
    try {
      const res = await fetch(`${API_BASE}/assignments/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          assignment_id: selectedAssignment,
          content: submission,
        }),
      });
      if (!res.ok) throw new Error("Submit failed");
      setSubmission("");
      setSelectedAssignment(null);
      alert("Assignment submitted successfully");
    } catch {
      alert("Failed to submit assignment");
    }
  };

  const handleSummarize = async () => {
    try {
      const res = await fetch(`${API_BASE}/ai/summarize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ text: summaryInput }),
      });
      const data = await res.json();
      setSummaryResult(data.summary || "");
    } catch {
      setSummaryResult("Failed to summarize.");
    }
  };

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
          Student Dashboard — Access course materials, submit assignments, and use the AI summarizer.
        </p>

        {/* Assignments */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 mb-8">
          <h2
            className="text-xl font-body text-white mb-4"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Available Assignments
          </h2>

          <ul className="space-y-2">
            {assignments.map((a) => (
              <li
                key={a._id}
                className={`p-4 border rounded-lg cursor-pointer transition ${
                  selectedAssignment === a._id
                    ? "border-amber-500 bg-zinc-800"
                    : "border-zinc-700 hover:bg-zinc-800"
                }`}
                onClick={() => setSelectedAssignment(a._id)}
              >
                <span
                  className="font-body text-white"
                  style={{ fontFamily: "Times New Roman, Times, serif" }}
                >
                  {a.title}
                </span>
                <p
                  className="text-sm text-gray-500 mt-1 font-body"
                  style={{ fontFamily: "Times New Roman, Times, serif" }}
                >
                  {a.description}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Submission */}
        {selectedAssignment && (
          <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6 mb-8">
            <h2
              className="text-xl font-body text-white mb-4"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
            >
              Submit Assignment
            </h2>

            <textarea
              rows="5"
              className="w-full bg-zinc-800 border border-zinc-600 rounded-lg p-3 text-white placeholder-gray-500 font-body mb-4"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
              placeholder="Write your assignment here..."
              value={submission}
              onChange={(e) => setSubmission(e.target.value)}
            />

            <button
              onClick={handleSubmit}
              className="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2 rounded-lg font-body"
              style={{ fontFamily: "Times New Roman, Times, serif" }}
            >
              Submit
            </button>
          </div>
        )}

        {/* AI Summarizer */}
        <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-6">
          <h2
            className="text-xl font-body text-white mb-4"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            AI Course Material Summarizer
          </h2>

          <textarea
            rows="5"
            className="w-full bg-zinc-800 border border-zinc-600 rounded-lg p-3 text-white placeholder-gray-500 font-body mb-4"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
            placeholder="Paste course material here..."
            value={summaryInput}
            onChange={(e) => setSummaryInput(e.target.value)}
          />

          <button
            onClick={handleSummarize}
            className="bg-amber-600 hover:bg-amber-500 text-white px-6 py-2 rounded-lg font-body"
            style={{ fontFamily: "Times New Roman, Times, serif" }}
          >
            Summarize
          </button>

          {summaryResult && (
            <div className="mt-4 p-4 bg-zinc-800 rounded-lg border border-zinc-600">
              <h3
                className="font-body text-white mb-2"
                style={{ fontFamily: "Times New Roman, Times, serif" }}
              >
                Summary:
              </h3>
              <p
                className="text-gray-300 font-body whitespace-pre-wrap"
                style={{ fontFamily: "Times New Roman, Times, serif" }}
              >
                {summaryResult}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;
