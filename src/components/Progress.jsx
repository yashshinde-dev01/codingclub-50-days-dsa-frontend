export default function Progress({ done, streak, next, select }) {
  let pct = Math.round((done.length / 50) * 100);
  return (
    <section id="progress" className="stats">
      <article>
        <label>Completed days</label>
        <h2>
          {done.length}
          <small> / 50</small>
        </h2>
        <div className="track">
          <div style={{ width: pct + "%" }} />
        </div>
        <small>{pct}% complete</small>
      </article>
      <article>
        <label>Current roadmap streak</label>
        <h2>
          {streak}
          <small> days</small>
        </h2>
        <small>Consecutive completed days from the latest day</small>
      </article>
      <article>
        <label>Next challenge</label>
        <h2>{next ? `Day ${next}` : "All complete!"}</h2>
        {next && (
          <button className="link" onClick={() => select(next)}>
            Continue →
          </button>
        )}
      </article>
    </section>
  );
}
