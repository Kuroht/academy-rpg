import { describe, expect, it } from "vitest";
import { digFloor, dismissMonster, setFloorDangerLevel, summonMonster } from "./dungeonActions";
import { createNewGame } from "./gameState";
import type { GameState } from "./gameState";

function withMana(state: GameState, mana: number): GameState {
  return { ...state, resources: { ...state.resources, mana } };
}

function away(state: GameState): GameState {
  return { ...state, expedition: { locationId: "ashvale", daysLeft: 1 } };
}

describe("digFloor", () => {
  it("adds floor 2 at the bottom and pays 200 mana", () => {
    const start = createNewGame();
    const next = digFloor(start, "Fire Cave");
    expect(next.dungeon.floors.map((floor) => floor.number)).toEqual([1, 2]);
    expect(next.dungeon.floors[1].theme).toBe("Fire Cave");
    expect(next.resources.mana).toBe(start.resources.mana - 200);
  });

  it("does nothing while the Sage is away", () => {
    const start = away(createNewGame());
    expect(digFloor(start, "Cave")).toBe(start);
  });

  it("does nothing without enough mana", () => {
    const start = withMana(createNewGame(), 199);
    expect(digFloor(start, "Cave")).toBe(start);
  });
});

describe("summonMonster", () => {
  it("adds a monster, pays its mana and bumps the id number", () => {
    const start = createNewGame();
    const next = summonMonster(start, 1, "giant-rat");
    expect(next.dungeon.floors[0].monsters).toEqual([{ id: "monster-1", speciesId: "giant-rat" }]);
    expect(next.resources.mana).toBe(start.resources.mana - 20);
    expect(next.nextMonsterNumber).toBe(2);
  });

  it("gives every monster a unique id", () => {
    const first = summonMonster(createNewGame(), 1, "giant-rat");
    const second = summonMonster(first, 1, "giant-rat");
    const ids = second.dungeon.floors[0].monsters.map((monster) => monster.id);
    expect(new Set(ids).size).toBe(2);
  });

  it("does nothing while the Sage is away", () => {
    const start = away(createNewGame());
    expect(summonMonster(start, 1, "giant-rat")).toBe(start);
  });

  it("does nothing without enough mana", () => {
    const start = withMana(createNewGame(), 19);
    expect(summonMonster(start, 1, "giant-rat")).toBe(start);
  });

  it("does nothing when the floor is full", () => {
    let state = createNewGame();
    for (let count = 0; count < 10; count += 1) state = summonMonster(state, 1, "giant-rat");
    expect(state.dungeon.floors[0].monsters).toHaveLength(10);
    expect(summonMonster(state, 1, "giant-rat")).toBe(state);
  });

  it("does nothing for a species of a deeper tier", () => {
    const start = createNewGame();
    expect(summonMonster(start, 1, "goblin")).toBe(start);
  });

  it("does nothing for a missing floor or species", () => {
    const start = createNewGame();
    expect(summonMonster(start, 9, "giant-rat")).toBe(start);
    expect(summonMonster(start, 1, "dragon")).toBe(start);
  });
});

describe("dismissMonster", () => {
  it("removes exactly one monster of that species with no refund", () => {
    let state = createNewGame();
    state = summonMonster(state, 1, "giant-rat");
    state = summonMonster(state, 1, "giant-rat");
    state = summonMonster(state, 1, "slime");
    const next = dismissMonster(state, 1, "giant-rat");
    expect(next.dungeon.floors[0].monsters.map((monster) => monster.speciesId)).toEqual([
      "giant-rat",
      "slime",
    ]);
    expect(next.resources.mana).toBe(state.resources.mana);
  });

  it("does nothing for a missing floor or species", () => {
    const start = summonMonster(createNewGame(), 1, "giant-rat");
    expect(dismissMonster(start, 5, "giant-rat")).toBe(start);
    expect(dismissMonster(start, 1, "slime")).toBe(start);
  });
});

describe("setFloorDangerLevel", () => {
  it("changes the danger level of one floor", () => {
    const start = digFloor(createNewGame(), "Cave");
    const next = setFloorDangerLevel(start, 2, "Hard");
    expect(next.dungeon.floors[0].dangerLevel).toBe("Normal");
    expect(next.dungeon.floors[1].dangerLevel).toBe("Hard");
  });

  it("does nothing for a missing floor", () => {
    const start = createNewGame();
    expect(setFloorDangerLevel(start, 7, "Hard")).toBe(start);
  });
});
