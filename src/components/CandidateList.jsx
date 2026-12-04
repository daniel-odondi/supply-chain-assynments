
function getCandidateStatus(candidate) {
  if (candidate.status === "scoring") return "Scoring now";
  if (candidate.status === "pending") return "Not scored";
  return `Score: ${candidate.score}%`;
}

export default function CandidateList({
  candidates,
  selectedId,
  onSelect,
}) {
  return (
    <section className="candidate-card">
      <h2>Candidates</h2>

      <div className="candidate-list">
        {candidates.map((candidate) => {
          const selected = candidate.id === selectedId;

          return (
            <button
              type="button"
              key={candidate.id}
              className={`candidate-item ${
                selected ? "selected" : ""
              }`}
              onClick={() => onSelect(candidate.id)}
              aria-pressed={selected}
            >
              <span className="candidate-avatar">
                {candidate.initials}
              </span>

              <span className="candidate-information">
                <span className="candidate-name">
                  {candidate.name}
                </span>

                <span className="candidate-status">
                  <span>{candidate.time}</span>
                  <span className="meta-dot">·</span>
                  <span
                    className={
                      candidate.status === "scored"
                        ? "completed-score"
                        : ""
                    }
                  >
                    {getCandidateStatus(candidate)}
                  </span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
