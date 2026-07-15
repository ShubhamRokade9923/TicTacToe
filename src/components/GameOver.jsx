export default function GameOver({ winner, hasDraw, onRestart }) {
  return (
    <div id="game-over" role="dialog" aria-labelledby="game-over-title">
      <div className="game-over-content">
        <h2 id="game-over-title">
          {hasDraw ? "It's a Draw!" : 'Victory!'}
        </h2>
        {winner && (
          <p className="game-over-winner">
            <span className="trophy" aria-hidden="true">
              🏆
            </span>
            {winner} wins!
          </p>
        )}
        {hasDraw && (
          <p className="game-over-draw">
            A perfect match — nobody wins this round.
          </p>
        )}
        <button className="rematch-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}
