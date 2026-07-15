function isWinningCell(rowIndex, colIndex, winningCells) {
  if (!winningCells) return false;
  return winningCells.some(
    (cell) => cell.row === rowIndex && cell.column === colIndex
  );
}

export default function GameBoard({
  onSelectSquare,
  board,
  winningCells,
  disabled,
}) {
  return (
    <div id="game-board">
      {board.map((row, rowIndex) =>
        row.map((playerSymbol, colIndex) => {
          const isWinner = isWinningCell(rowIndex, colIndex, winningCells);
          const symbolClass = playerSymbol
            ? `symbol-${playerSymbol.toLowerCase()}`
            : '';

          return (
            <button
              key={`${rowIndex}-${colIndex}`}
              className={`cell ${symbolClass} ${isWinner ? 'winning' : ''}`}
              onClick={() => onSelectSquare(rowIndex, colIndex)}
              disabled={playerSymbol !== null || disabled}
              aria-label={
                playerSymbol
                  ? `Cell ${rowIndex + 1}, ${colIndex + 1}: ${playerSymbol}`
                  : `Empty cell ${rowIndex + 1}, ${colIndex + 1}`
              }
            >
              {playerSymbol && (
                <span className="cell-symbol" aria-hidden="true">
                  {playerSymbol}
                </span>
              )}
            </button>
          );
        })
      )}
    </div>
  );
}
