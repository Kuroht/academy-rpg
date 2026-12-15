import { useState } from "react";
import { advanceDay, createNewGame } from "../logic/gameState";

// Holds the current game state and exposes the actions the player can take.
// The rules themselves live in logic/gameState.ts so they can be tested without React.
export function useGame() {
  const [game, setGame] = useState(createNewGame);

  function endDay() {
    setGame((currentGame) => advanceDay(currentGame));
  }

  return { game, endDay };
}
