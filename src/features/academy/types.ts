// The rooms the Sage can build. Adding a room = adding its id here and an entry in logic/rooms.ts.
export type RoomId = "library" | "infirmary" | "dorms";

// What the academy has built so far: one level per room (0 = not built).
export type Academy = {
  roomLevels: Record<RoomId, number>;
};
