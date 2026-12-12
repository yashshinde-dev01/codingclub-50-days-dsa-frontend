import { ExternalLink, CheckCircle, PlayCircle } from "lucide-react";
import SimilarProblems from "./SimilarProblems";

export default function ProblemCard({ day, done, toggle, prev, next, video }) {
  return (
    <aside className="problem">
      <div className="pill">{day.phaseTitle}</div>
      <small>DAY {day.day} / 50</small>

      <h2>{day.topic}</h2>
      <p>{day.objective}</p>

      <div className="problem-box">
        <small>COMPULSORY PROBLEM · {day.difficulty}</small>
        <h3>{day.title}</h3>
        <p>{day.problemDescription}</p>

        <a
          className="primary"
          href={day.url}
          target="_blank"
          rel="noreferrer"
        >
          Open problem <ExternalLink size={15} />
        </a>

        {/* Video solution link */}
        {day.videoUrl && (
          <a
            className="video"
            href={day.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <PlayCircle size={17} />
            Watch video solution
            <ExternalLink size={15} />
          </a>
        )}
      </div>

      <button
        className={`complete ${done ? "is-done" : ""}`}
        onClick={() => toggle(day.day)}
      >
        <CheckCircle size={17} />
        {done ? "Completed — undo" : "Mark Problem Solved"}
      </button>

      <SimilarProblems items={day.similar} />

      <div className="day-nav">
        <button disabled={day.day === 1} onClick={prev}>
          ← Previous
        </button>

        <button disabled={day.day === 50} onClick={next}>
          Next day →
        </button>
      </div>
    </aside>
  );
}