const ROW_LABELS = ['Top', 'Middle', 'Bottom'];
const COL_LABELS = ['Left', 'Center', 'Right'];

export default function Log({ turns, players }) {
  if (turns.length === 0) {
    return (
      <section id="log-section" aria-label="Move history">
        <h2>Move History</h2>
        <p className="log-empty">Moves will appear here as you play.</p>
      </section>
    );
  }

  return (
    <section id="log-section" aria-label="Move history">
      <h2>Move History</h2>
      <ol id="log">
        {turns.map((turn, index) => (
          <li
            key={`${turn.square.row}-${turn.square.col}-${index}`}
            className={`log-entry symbol-${turn.player.toLowerCase()}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <span className={`log-symbol symbol-${turn.player.toLowerCase()}`}>
              {turn.player}
            </span>
            <span className="log-text">
              <strong>{players[turn.player]}</strong> placed{' '}
              {turn.player} on {ROW_LABELS[turn.square.row]}{' '}
              {COL_LABELS[turn.square.col]}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
