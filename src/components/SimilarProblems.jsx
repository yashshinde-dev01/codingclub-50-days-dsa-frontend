
import { useState } from "react";
import { ExternalLink, PlayCircle } from "lucide-react";

export default function SimilarProblems({ items }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="similar">
      <button className="similar-head" onClick={() => setOpen(!open)}>
        Similar problems ({items.length} optional){" "}
        <span>{open ? "⌃" : "⌄"}</span>
      </button>

      {open && (
        <div className="similar-list">
          {items.map((p) => (
            <div className="similar-item" key={p.id}>
              <span>
                {p.title}
                <small>
                  {p.platform} · {p.difficulty}
                </small>
              </span>

              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <a href={p.url} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} />
                </a>

                {p.videoUrl && (
                  <a
                    href={p.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Watch video solution"
                  >
                    <PlayCircle size={18} />
                  </a>
                )}
              </div>
            </div>
          ))}

          <small>
            Optional practice does not affect daily completion or streak.
          </small>
        </div>
      )}
    </section>
  );
}
