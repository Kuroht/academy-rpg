# Dragon Academy

A turn-based magic academy management game. An ancient dragon, hiding as a human Sage,
runs a school of magic above the training dungeon in his lair.

See [DESIGN.md](DESIGN.md) for the full game design and build order.

## Run it

```bash
npm install
npm run dev      # start the game in the browser
npm test         # run the game rule tests
npm run build    # type check + production build
npm run lint     # lint
```

## Code layout

- `src/features/` — one folder per game system (calendar, economy, game...).
- Game rules live in each feature's `logic/` folder as plain TypeScript, with tests next to them.
- `src/features/game/` joins all systems together; `advanceDay` runs when the player presses **End Day**.
