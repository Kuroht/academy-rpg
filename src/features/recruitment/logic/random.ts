// Tiny helpers for random choices. They never call Math.random themselves:
// the caller passes in `random` (returns a number from 0 up to, but not including, 1),
// so tests can give a fixed sequence of numbers.
export type RandomFunction = () => number;

// A whole number from min to max, both included.
export function randomInt(min: number, max: number, random: RandomFunction): number {
  return min + Math.floor(random() * (max - min + 1));
}

// One random item from a list that is not empty.
export function pickRandom<Item>(list: readonly Item[], random: RandomFunction): Item {
  return list[randomInt(0, list.length - 1, random)];
}
