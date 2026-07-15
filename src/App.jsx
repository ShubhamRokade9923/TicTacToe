import { useState } from 'react';

import Logo from './components/Logo.jsx';
import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx';
import GameOver from './components/GameOver.jsx';
import { WINNING_COMBINATIONS } from './winning-combinations.js';

const PLAYERS = {
  X: 'Player 1',
  O: 'Player 2'
};

const INITIAL_GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let currentPlayer = 'X';

  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    currentPlayer = 'O';
  }

  return currentPlayer;
}

function deriveGameBoard(gameTurns) {
  let gameBoard = [...INITIAL_GAME_BOARD.map((array) => [...array])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }

  return gameBoard;
}

function deriveWinner(gameBoard, players) {
  let winner;
  let winningCells = null;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol =
      gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =
      gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =
      gameBoard[combination[2].row][combination[2].column];

    if (
      firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
      winningCells = combination;
    }
  }

  return { winner, winningCells };
}

function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);

  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const { winner, winningCells } = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;
  const isGameOver = winner || hasDraw;

  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      const currentPlayer = deriveActivePlayer(prevTurns);

      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns,
      ];

      return updatedTurns;
    });
  }

  function handleRestart() {
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName) {
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]: newName
      };
    });
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <Logo />
        <h1>Tic-Tac-Toe</h1>
      </header>
      <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName={PLAYERS.X}
            symbol="X"
            isActive={activePlayer === 'X' && !isGameOver}
            onChangeName={handlePlayerNameChange}
          />
          <li className="players-vs" aria-hidden="true">
            VS
          </li>
          <Player
            initialName={PLAYERS.O}
            symbol="O"
            isActive={activePlayer === 'O' && !isGameOver}
            onChangeName={handlePlayerNameChange}
          />
        </ol>

        {!isGameOver && (
          <p id="turn-indicator" className={`turn-${activePlayer.toLowerCase()}`}>
            <span className="turn-dot" />
            {players[activePlayer]}&apos;s turn
            <span className={`turn-symbol symbol-${activePlayer.toLowerCase()}`}>
              {activePlayer}
            </span>
          </p>
        )}

        {isGameOver && (
          <GameOver winner={winner} hasDraw={hasDraw} onRestart={handleRestart} />
        )}
        <GameBoard
          onSelectSquare={handleSelectSquare}
          board={gameBoard}
          winningCells={winningCells}
          disabled={isGameOver}
        />
      </div>
      <Log turns={gameTurns} players={players} />
      </main>
    </div>
  );
}

export default App;
