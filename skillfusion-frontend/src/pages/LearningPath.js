import { useState } from "react";

const API_URL = "https://api.anthropic.com/v1/messages";

export default function LearningPath() {
  const [skill, setSkill]                   = useState("");
  const [level, setLevel]                   = useState("beginner");
  const [goal, setGoal]                     = useState("");
  const [path, setPath]                     = useState(null);
  const [loading, setLoading]               = useState(false);
  const [completedSteps, setCompletedSteps] = useState({});

  const generatePath = async () => {
    setLoading(true);
    setPath(null);
    setCompletedSteps({});

    const prompt = `Create a detailed learning path for:
Skill: ${skill}
Current level: ${level}
Goal: ${goal || "Get job-ready"}

Respond ONLY in JSON (no markdown, no backticks):
{
  "title": "Learning Path Title",
  "totalWeeks": 10,
  "phases": [
    {
      "phase": 1,
      "title": "Phase name",
      "weeks": "Weeks 1-3",
      "color": "#6366f1",
      "steps": [
        {
          "id": "1-1",
          "title": "Step title",
          "type": "video",
          "resource": "YouTube - Channel name",
          "duration": "3 hrs",
          "description": "What you will learn"
        }
      ]
    }
  ],
  "finalProject": "Capstone project description",
  "jobReadySkills": ["skill1", "skill2", "skill3"]
}`;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.REACT_APP_ANTHROPIC_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data.content[0].text.replace(/```json|```/g, "").trim();
      setPath(JSON.parse(text));
    } catch (e) {
      setPath({ error: "Failed to generate. Try again." });
    }
    setLoading(false);
  };

  const toggleStep = (id) => setCompletedSteps(prev => ({ ...prev, [id]: !prev[id] }));
  const totalSteps = path?.phases?.reduce((acc, p) => acc + p.steps.length, 0) || 0;
  const doneSteps  = Object.values(completedSteps).filter(Boolean).length;
  const progress   = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
  const typeIcon   = { video: "🎥", reading: "📖", project: "🏗️", practice: "💻" };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", maxWidth: 860, margin: "0 auto", padding: 24, background: "#f8fafc", minHeight: "100vh" }}>

      <div style={{ background: "linear-gradient(135deg, #0ea5e9, #6366f1)", borderRadius: 16, padding: 28, color: "white", marginBottom: 24 }}>
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>🗺️ Learning Path Generator</h1>
        <p style={{ margin: "8px 0 0", opacity: 0.85 }}>AI-powered personalized roadmap for any skill</p>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: 24, marginBottom: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Skill to Learn</label>
            <input value={skill} onChange={e => setSkill(e.target.value)}
              placeholder="e.g. React, Python, Docker..."
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ fontWeight: 600, display: "block", marginBottom: 8 }}>Current Level</label>
            <select value={level} onChange={e => setLevel(e.target.value)}
              style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, background: "white" }}>
              <option value="beginner">🌱 Beginner</option>
              <option value="intermediate">📈 Intermediate</option>
              <option value="advanced">🚀 Advanced</option>
            </select>
          </div>
        </div>

        <input value={goal} onChange={e => setGoal(e.target.value)}
          placeholder="Your goal — e.g. get a job, build a project, pass interview..."
          style={{ width: "100%", padding: "12px", border: "2px solid #e5e7eb", borderRadius: 8, fontSize: 14, boxSizing: "border-box", marginBottom: 16 }} />

        <button onClick={generatePath} disabled={loading || !skill.trim()}
          style={{ width: "100%", padding: "14px", background: loading ? "#9ca3af" : "linear-gradient(135deg, #0ea5e9, #6366f1)", color: "white", border: "none", borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "⏳ Generating your roadmap..." : "✨ Generate Learning Path"}
        </button>
      </div>

      {path && !path.error && (
        <div>
          {/* Progress */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <h3 style={{ margin: 0 }}>{path.title}</h3>
              <span style={{ fontWeight: 700, color: "#6366f1", fontSize: 18 }}>{progress}%</span>
            </div>
            <div style={{ background: "#f3f4f6", borderRadius: 8, height: 10, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #0ea5e9, #6366f1)", borderRadius: 8, transition: "width 0.5s" }} />
            </div>
            <div style={{ fontSize: 13, color: "#6b7280", marginTop: 8 }}>
              ⏱ {path.totalWeeks} weeks &nbsp;·&nbsp; ✅ {doneSteps}/{totalSteps} steps done
            </div>
          </div>

          {/* Phases */}
          {path.phases?.map(phase => (
            <div key={phase.phase} style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", borderTop: `4px solid ${phase.color || "#6366f1"}` }}>
              <h3 style={{ margin: "0 0 4px" }}>Phase {phase.phase}: {phase.title}</h3>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 16px" }}>📅 {phase.weeks}</p>
              {phase.steps.map(step => (
                <div key={step.id} onClick={() => toggleStep(step.id)}
                  style={{ display: "flex", gap: 12, padding: 12, background: completedSteps[step.id] ? "#f0fdf4" : "#f8fafc", borderRadius: 8, marginBottom: 8, cursor: "pointer", border: `1px solid ${completedSteps[step.id] ? "#86efac" : "#e5e7eb"}` }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", border: `2px solid ${completedSteps[step.id] ? "#10b981" : "#d1d5db"}`, background: completedSteps[step.id] ? "#10b981" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                    {completedSteps[step.id] && <span style={{ color: "white", fontSize: 12 }}>✓</span>}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: 600, color: completedSteps[step.id] ? "#9ca3af" : "#1f2937", textDecoration: completedSteps[step.id] ? "line-through" : "none" }}>
                        {typeIcon[step.type] || "📌"} {step.title}
                      </span>
                      <span style={{ fontSize: 12, color: "#9ca3af" }}>⏱ {step.duration}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "#6b7280" }}>{step.description}</div>
                    <span style={{ fontSize: 11, color: "#6366f1", fontWeight: 600 }}>📚 {step.resource}</span>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* Capstone */}
          <div style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 12, padding: 20, marginBottom: 16, border: "2px solid #fbbf24" }}>
            <h3 style={{ margin: "0 0 8px", color: "#92400e" }}>🏆 Capstone Project</h3>
            <p style={{ margin: 0, color: "#78350f" }}>{path.finalProject}</p>
          </div>

          {/* Job Ready Skills */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
            <h3 style={{ margin: "0 0 12px" }}>💼 Job-Ready Skills After Completing</h3>
            {path.jobReadySkills?.map(s => (
              <span key={s} style={{ display: "inline-block", background: "#ede9fe", color: "#7c3aed", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600, margin: "3px" }}>{s}</span>
            ))}
          </div>
        </div>
      )}

      {path?.error && (
        <div style={{ background: "#fef2f2", border: "2px solid #fca5a5", borderRadius: 12, padding: 20, color: "#991b1b", textAlign: "center" }}>{path.error}</div>
      )}
    </div>
  );
}