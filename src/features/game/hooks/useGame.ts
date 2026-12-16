import { useState } from "react";
import {
  acceptCandidate,
  appraiseCandidateAction,
  assignStudentToClass,
  rejectCandidate,
  sendSageOnExpedition,
} from "../logic/gameActions";
import { digFloor, dismissMonster, setFloorDangerLevel, summonMonster } from "../logic/dungeonActions";
import { advanceDay, createNewGame } from "../logic/gameState";
import {
  castHeal as castHealAction,
  castRaise as castRaiseAction,
  castRevive as castReviveAction,
  castTeleportGuard as castTeleportGuardAction,
} from "../logic/spellActions";
import { buildRoom as buildRoomAction } from "../logic/academyActions";
import { setSageClassSubject } from "../logic/sageActions";
import { cancelRaid as cancelRaidAction, planRaid as planRaidAction } from "../logic/raidActions";
import type { DangerLevel, FloorTheme } from "../../dungeon";
import type { TeacherSubject } from "../../teachers";

// Everything useGame gives the screen: the game state plus the actions. Used to pass it down.
export type GameController = ReturnType<typeof useGame>;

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

  function setSageSubject(subject: TeacherSubject | null) {
    setGame((currentGame) => setSageClassSubject(currentGame, subject));
  }

  function dig(theme: FloorTheme) {
    setGame((currentGame) => digFloor(currentGame, theme));
  }

  function summon(floorNumber: number, speciesId: string) {
    setGame((currentGame) => summonMonster(currentGame, floorNumber, speciesId));
  }

  function dismiss(floorNumber: number, speciesId: string) {
    setGame((currentGame) => dismissMonster(currentGame, floorNumber, speciesId));
  }

  function setDanger(floorNumber: number, dangerLevel: DangerLevel) {
    setGame((currentGame) => setFloorDangerLevel(currentGame, floorNumber, dangerLevel));
  }

  function planRaid(floorNumber: number, studentIds: string[]) {
    setGame((currentGame) => planRaidAction(currentGame, floorNumber, studentIds));
  }

  function cancelRaid(floorNumber: number) {
    setGame((currentGame) => cancelRaidAction(currentGame, floorNumber));
  }

  function buildRoom(roomId: string) {
    setGame((currentGame) => buildRoomAction(currentGame, roomId));
  }

  function castHeal(studentId: string) {
    setGame((currentGame) => castHealAction(currentGame, studentId));
  }

  function castRevive(studentId: string) {
    setGame((currentGame) => castReviveAction(currentGame, studentId));
  }

  function castRaise(studentId: string) {
    setGame((currentGame) => castRaiseAction(currentGame, studentId));
  }

  function castTeleportGuard(floorNumber: number) {
    setGame((currentGame) => castTeleportGuardAction(currentGame, floorNumber));
  }

  return {
    game,
    endDay,
    travelTo,
    appraise,
    accept,
    reject,
    assignClass,
    setSageSubject,
    dig,
    summon,
    dismiss,
    setDanger,
    planRaid,
    cancelRaid,
    buildRoom,
    castHeal,
    castRevive,
    castRaise,
    castTeleportGuard,
  };
}
