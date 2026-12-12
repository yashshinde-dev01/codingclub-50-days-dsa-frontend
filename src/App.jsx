import { useEffect, useMemo, useState } from "react";
import { X, ExternalLink } from "lucide-react";
import { PHASES, ROADMAP_DAYS } from "./data/roadmapData";
import Header from "./components/Header";
import Progress from "./components/Progress";
import PhaseSection from "./components/PhaseSection";
import ProblemCard from "./components/ProblemCard";
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
export default function App() {
  const [dark, setDark] = useState(() => read("cc_theme", "light") === "dark");
  const [done, setDone] = useState(() => read("cc_done", []));
  const [selected, setSelected] = useState(() => read("cc_selected", 1));
  const [video, setVideo] = useState(null);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("cc_theme", JSON.stringify(dark ? "dark" : "light"));
  }, [dark]);
  useEffect(
    () => localStorage.setItem("cc_done", JSON.stringify(done)),
    [done],
  );
  useEffect(
    () => localStorage.setItem("cc_selected", JSON.stringify(selected)),
    [selected],
  );
  const next = ROADMAP_DAYS.find((d) => !done.includes(d.day))?.day || null;
  const day = ROADMAP_DAYS.find((d) => d.day === selected) || ROADMAP_DAYS[0];
  const streak = useMemo(() => {
    let n = next ? next - 1 : 50,
      s = 0;
    while (n > 0 && done.includes(n)) {
      s++;
      n--;
    }
    return s;
  }, [done, next]);
  function select(n) {
    setSelected(n);
    if (window.innerWidth < 1000)
      setTimeout(
        () =>
          document
            .getElementById("problem")
            ?.scrollIntoView({ behavior: "smooth" }),
        80,
      );
  }
  function toggle(n) {
    setDone((d) => (d.includes(n) ? d.filter((x) => x !== n) : [...d, n]));
  }
  function nav(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }
  return (
    <div className="app">
      <Header dark={dark} onTheme={() => setDark((v) => !v)} navigate={nav} />
      <main>
        <section className="hero">
          <div>
            <div className="eyebrow">CODING CLUB · STUDENT CHALLENGE</div>
            <h1>50-Day DSA Foundation Challenge</h1>
            <p>
              Build your problem-solving habit. Learn one concept. Solve one
              compulsory problem every day.
            </p>
            <div className="tags">
              <span>50 Days</span>
              <span>Beginner to Medium</span>
              <span>Daily compulsory problem</span>
              <span>Optional extra practice</span>
            </div>
          </div>
          <button className="primary" onClick={() => select(next || 1)}>
            {done.length ? "Continue Challenge" : "Start Challenge"} →
          </button>
        </section>
        <Progress done={done} streak={streak} next={next} select={select} />
        <div id="roadmap" className="layout">
          <section>
            <h2>50-Day Roadmap</h2>
            <p className="muted">
              Choose a day to open its problem. Green tiles are completed.
            </p>
            {PHASES.map((p) => (
              <PhaseSection
                key={p.id}
                phase={p}
                days={ROADMAP_DAYS.filter((d) => d.phaseId === p.id)}
                done={done}
                selected={selected}
                select={select}
              />
            ))}
          </section>
          <div id="problem">
            <ProblemCard
              day={day}
              done={done.includes(day.day)}
              toggle={toggle}
              prev={() => select(Math.max(1, day.day - 1))}
              next={() => select(Math.min(50, day.day + 1))}
              video={(d) => setVideo(d)}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="footer-brand">CodingClub · Code to Evolve</div>

        <div className="footer-links">

          <a href="https://www.linkedin.com/company/coding-club-dypcet/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>

          <a href="https://www.instagram.com/codingclub_dypcet?jplx=MWt4cXk3Z3NiOWIwbQ==" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>

        <span>Progress saved locally in your browser</span>
      </footer>

      {video && (
        <div className="overlay">
          <div className="modal">
            <button className="close" onClick={() => setVideo(null)}>
              <X />
            </button>
            <small>
              DAY {video.day} · {video.topic}
            </small>
            <h2>Teaching walkthrough</h2>
            <p>
              Video URL not added yet. Add your own walkthrough link in{" "}
              <code>src/data/roadmapData.js</code>.
            </p>
            {video.videoUrl && (
              <a href={video.videoUrl} target="_blank" rel="noreferrer">
                Open video <ExternalLink />
              </a>
            )}
            <button onClick={() => setVideo(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
