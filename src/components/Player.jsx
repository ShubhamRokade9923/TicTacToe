import { useState } from 'react';

export default function Player({
  initialName,
  symbol,
  isActive,
  onChangeName,
}) {
  const [playerName, setPlayerName] = useState(initialName);
  const [isEditing, setIsEditing] = useState(false);

  function handleEditClick() {
    setIsEditing((editing) => !editing);

    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function handleChange(event) {
    setPlayerName(event.target.value);
  }

  let editablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    editablePlayerName = (
      <input
        type="text"
        required
        value={playerName}
        onChange={handleChange}
        aria-label={`Edit name for player ${symbol}`}
      />
    );
  }

  return (
    <li className={`player-card ${isActive ? 'active' : ''} symbol-${symbol.toLowerCase()}`}>
      <span className={`player-badge symbol-${symbol.toLowerCase()}`} aria-hidden="true">
        {symbol}
      </span>
      <span className="player">
        {editablePlayerName}
      </span>
      <button onClick={handleEditClick} aria-label={isEditing ? 'Save name' : 'Edit name'}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
    </li>
  );
}
