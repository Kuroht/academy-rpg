import { useState } from "react";
import {
  acceptCandidate,
  appraiseCandidateAction,
  assignStudentToClass,
  rejectCandidate,
  sendSageOnExpedition,
} from "../logic/gameActions";
import { advanceDay, createNewGame } from "../logic/gameState";

// Holds the current game state and exposes the actions the player can take.
// The rules themselves live in logic/ so they can be tested without React.
export function useGame() {
  const [game, setGame] = useState(createNewGame);

  // Note: advanceDay uses Math.random. In development, React StrictMode runs this updater
  // twice and keeps one result, so recruits are rolled twice. That's harmless because
  // advanceDay has no side effects; just never add side effects (saving, sounds) inside it.
  function endDay() {
    setGame((currentGame) => advanceDay(currentGame));
  }

  function travelTo(locationId: string) {
    setGame((currentGame) => sendSageOnExpedition(currentGame, locationId));
  }

  function appraise(candidateId: string) {
    setGame((currentGame) => appraiseCandidateAction(currentGame, candidateId));
  }

  function accept(candidateId: string) {
    setGame((currentGame) => acceptCandidate(currentGame, candidateId));
  }

  function reject(candidateId: string) {
    setGame((currentGame) => rejectCandidate(currentGame, candidateId));
  }

  function assignClass(studentId: string, teacherId: string | null) {
    setGame((currentGame) => assignStudentToClass(currentGame, studentId, teacherId));
  }

  return { game, endDay, travelTo, appraise, accept, reject, assignClass };
}
