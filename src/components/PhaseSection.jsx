import { useState } from "react";
export default function PhaseSection({ phase, days, done, selected, select }) {
  const [open, setOpen] = useState(true);
  return (
    <section className="phase">
      <button className="phase-head" onClick={() => setOpen(!open)}>
        <span>
          <b>
            {phase.id}. {phase.title}
          </b>
          <small>
            {phase.range} · {phase.description}
          </small>
        </span>
        <small>
          {days.filter((d) => done.includes(d.day)).length}/{days.length}{" "}
          {open ? "⌄" : "›"}
        </small>
      </button>
      {open && (
        <div className="tiles">
          {days.map((d) => (
            <button
              key={d.day}
              className={`tile ${done.includes(d.day) ? "solved" : ""} ${selected === d.day ? "selected" : ""}`}
              onClick={() => select(d.day)}
              title={d.topic}
            >
              {done.includes(d.day) ? "✓" : d.day}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
