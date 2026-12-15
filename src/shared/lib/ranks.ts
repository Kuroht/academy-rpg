// Ranks shared by students, teachers and (later) monsters, from weakest to strongest.
// Keeping one list means "B rank" means the same danger everywhere in the game.
export const RANKS = ["F", "E", "D", "C", "B", "A", "S", "SS", "SSS"] as const;

export type Rank = (typeof RANKS)[number];
