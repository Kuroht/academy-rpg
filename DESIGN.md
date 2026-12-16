# Dragon Academy — Game Design

> Working title. This is a living document: add ideas anywhere, mark open questions with **TODO**.

## 1. Pitch

An ancient, immortal dragon — reborn long ago from another world with cheat skills — has mastered every kind of magic and grown bored of the world. Hiding in human form as a wise old **Sage**, he founds a magic academy above his ancient lair. He recruits students and teachers, builds a training dungeon beneath the school, and grows the academy from a tiny gathering of misfits into the most famous school in the land — while keeping his true nature secret.

**Genre:** management sim + dungeon building + light RPG
**Platform:** browser (desktop first)
**Time:** turn-based — the player presses **End Day**

## 2. Story

- **The isekai:** the Sage came from another world and was reborn as a dragon with cheat skills.
- **The boredom:** after centuries of mastery, nothing challenges him. Teaching becomes his new purpose.
- **The secret:** he runs the academy in human form. Nobody knows the headmaster is a dragon.
- **The lair:** the dungeon under the academy is his ancient dragon lair, rebuilt as a training ground.
- **Win condition:** the story is told in chapters with an ending. After the ending, the game continues in **endless mode**.
- **TODO:** main story arc, chapters, ending(s), what happens when the secret is revealed.

## 3. Core Loop

1. **Teach** — students attend classes, gain stats and learn spells.
2. **Build the dungeon** — dig floors, place monsters, traps and treasure.
3. **Send expeditions** — student parties go into the dungeon, fight, level up, bring back loot.
4. **Spend** — gold and mana pay for rooms, floors, teachers, monsters and upgrades.
5. **Grow fame** — better results attract better (and more demanding) students.

Balance tension: the dungeon must be hard enough to train students, but not so hard it kills them.

## 4. The Sage (Player)

### 4.0 Levels & Growth

- **No level cap and no stat cap** — for the Sage or anyone else.
- The Sage **starts extremely strong** and can still grow stronger.
- He gains XP from **actions**: casting spells, teaching, expeditions, solving crises.
- Because he is already so strong, each level matters less and less. His power is rarely the problem —
  the real progression of the game is the **academy, students and dungeon**.

### 4.1 Cheat Skills

| Cheat skill | Effect |
|---|---|
| **Appraisal / True Sight** | See a recruit's hidden talent and traits that others can't. |
| **Infinite Library** | Unlock new class subjects and spells to teach. |
| **Dragon Mana** | Huge daily mana pool for spells. |
| **Shapeshift** | Change form: human, disguise, or dragon. |
| **Dragon Hoard** | The treasury: gold and rare items. |

### 4.2 Forms & the Secret Meter

| Form | Use | Risk |
|---|---|---|
| **Human** | Normal headmaster life | None |
| **Disguise** | Travel incognito on world expeditions | Low |
| **Dragon** | Emergency power: solve almost any crisis | Raises the **Secret** meter |

- Each time someone sees the dragon form, **Secret** rises.
- Reactions: students awed, nobles scared, church/kingdom suspicious.
- If the secret fully leaks → major story event (some students leave, others become fiercely loyal).

### 4.3 Magic Schools (Sage Powers)

Spells cost mana. Mana is limited each day, so every cast is a choice.

| School | Role | Example spells |
|---|---|---|
| **Summoning** | Fill the dungeon | Summon Slime, Summon Golem, Summon Familiar |
| **Healing** | Keep students alive | Heal Student, Cure Curse, Mass Heal |
| **Teleport** | Move people instantly | Rescue Party, Send Party to Floor X, Fetch Teacher |
| **Necromancy** | Turn death into resources | Raise Skeletons, Speak with the Dead, Revive Student |

- Necromancy lowers **reputation** when used ("Is the headmaster... a necromancer?").
- Each school has a **mastery level**. The Sage starts "rusty" and unlocks spells over time.
- Students can later learn these schools in class.

**Spells (step 7 rules)** — all cost mana and can only be cast while the Sage is at the academy:
- **Heal** (Healing, 150 mana) — fully heals one injured student.
- **Revive** (Healing, 1000 mana) — brings a fallen student back exactly as they were; takes all of a day's mana.
- **Raise** (Necromancy, 200 mana) — raises a fallen student as undead; −5 fame (never below 0).
- **Teleport Guard** (Teleport, 300 mana) — cast on a planned raid. If the party loses, nobody is hurt or killed (gains are still halved). On a victory the mana is simply spent.
- **Undead students** need no food (no upkeep) and learn 25% slower.
- **Decided 2026-12-16 (not built yet):**
  - **Revive cures undead:** Revive can be cast on a living undead student to make them fully alive again (same 1000 mana).
  - **Undead only hurt reputation near the church:** Raise will no longer cost fame by itself. Undead students lose fame only when the church is near them. **TODO:** decide what "near" means (church inspectors visiting the academy, undead students travelling near a church, a church built nearby...). This ties into the church in Phase 3 (step 10).

### 4.4 Death & Revival

- **Permanent death is possible** for students (mostly on Hard dungeon floors).
- The Sage can bring them back in two ways:
  - **Revive** (Healing) — returns the student as they were. Very expensive in mana.
  - **Raise** (Necromancy) — returns them as undead. Cheap in mana, but changes the student and hurts reputation.
- **Revive is limited**: it costs a lot of mana, so the Sage can't revive everyone.

### 4.5 More Sage Mechanics

- **Boredom meter** — the Sage needs interesting things to happen. If the school runs too smoothly,
  boredom rises and his daily mana drops. Pushes the player to take on challenges.
- **Old dragon rivals** — other ancient dragons who knew him long ago. Visitors, threats or comedy.
- **Earth knowledge** — his past life gives "strange" ideas: exams, school uniforms, a cafeteria menu,
  sports day. Unlocking them gives bonuses and surprises the world.
- **Sage teaches classes** (step 7b) — the player picks a subject on the Sage tab (or "Not teaching"). His class teaches at SSS level but has only 3 seats. At End Day he teaches only if he is home, it is not Restday, and at least 100 mana per student is still unspent (before the nightly refill; mana is not deducted, the cost is keeping it unspent). Otherwise his students study alone and the day report says why. He pays no salary. Clearing the subject moves his students to self-study.
- *No dragon instincts:* he was human in his past life, so he thinks like a human, not a beast.

## 5. Academy Growth Phases

### Phase 1 — Wandering Sage (early game)
- The Sage travels the **world map** on his own expeditions.
- He personally **finds and recruits** students: orphans with hidden talent, runaway apprentices, cursed kids.
- He finds **teachers**: retired knights, hermit alchemists, exiled mages.
- Small school, every person has a story.

### Phase 2 — Rising Academy (mid game)
- **Fame** grows from student achievements, dungeon results and events.
- Students start **applying on their own**: accept or reject applications.
- More classes, more teachers, a bigger dungeon.

### Phase 3 — Famous Academy (late game)
- **Nobility** arrive. They know (or suspect) the Sage is probably the strongest being alive, so they
  **never confront him openly** — they fear him, want him on their side, and work around him instead:
  - **Indirect pressure** — through their children, money, rumours, spies, the church and the court.
  - **Trying to bind him** — offering titles, land, marriages, royal positions.
  - **Using students** — bribing or threatening students and teachers, since they can't touch the Sage.
- They still bring new problems:
  - **Demands** — special classes, separate rooms, special treatment.
  - **Money & politics** — big donations with strings attached, bribes, family influence.
  - **Rivalries** — nobles vs commoners, bullying, duels, factions.
  - **Danger** — a noble hurt in the dungeon means an angry family and a political crisis.
  - **Opportunities** — patrons unlock rare resources, land, royal requests.
- **Favour system** — each noble family has a favour score. Keep the powerful ones happy, or make enemies at court.
- **The church** — suspicious of necromancy and dragons. A constant threat to the secret.
- **Royal quests** — the king asks the academy for help (monster attack, missing heir). Big rewards.

## 5.1 Students in Depth

- **Hidden talents** — each recruit has a visible rank (F–S) and a hidden one. Appraisal reveals it:
  the "useless" F-rank orphan might secretly be an S-rank necromancer.
- **Personalities** — lazy, prideful, shy, reckless... They change behaviour in class and in the dungeon
  (a reckless student charges ahead and gets hurt).
- **Bonds** — friends perform better in the same party; rivals push harder but cause drama.
- **Requests** — "I want to learn necromancy." "Can my sister join?"
- **Graduation & alumni** — graduates become adventurers, court mages, knights. Famous alumni bring
  fame, donations and favours; some return as teachers.

## 5.2 Dungeon in Depth

- **Floor themes** — fire cave, flooded crypt, crystal maze, undead tomb... Each trains different magic
  and drops different loot.
- **Danger level** — each floor is set to Easy, Normal or Hard. Harder = more XP, more injuries and deaths.
  This is the core balancing choice.
- **Monster growth** — monsters that survive many fights level up and can become named mini-bosses.
- **Dungeon core** — the heart of the lair. Upgrading it unlocks deeper floors.
- **Intruders** — outside adventurers and thieves sneak in looking for the Dragon Hoard.

### Raids (step 6 rules)

Student dungeon trips are called **raids** in code and UI (the Sage's world trips are "expeditions").

- **Planning:** during the day, 1–4 healthy students are planned onto a floor (one raid per floor, a student in one raid at a time). Allowed while the Sage is away. Raids run when the day ends, in floor order.
- **Strength:** student combat power = power + magic + (mind + agility) / 2. Monster power = floor power × danger multiplier (Easy 0.7, Normal 1, Hard 1.5). An empty floor means no battle.
- **Result:** luck = 0.75 + random × 0.5; victory if (party power / monster power) × luck ≥ 1.
- **Gains:** each member gets 0.02 × monster power × talent multiplier in power, magic and agility (half on defeat). The floor theme's stat gets 50% extra (Cave power, Fire Cave and Undead Tomb magic, Flooded Crypt and Crystal Maze mind, Forest Field agility).
- **Loot:** victory gives gold equal to the monster power (rounded); defeat gives none.
- **Injuries:** each member is injured with 5% (Easy), 15% (Normal) or 30% (Hard), doubled on defeat. Injury lasts 3 days (5 on Hard). Injured students skip classes and raids and heal one day per End Day.
- **Death:** only on Hard AND defeat: an injured student dies with 25% chance. The dead appear under "Fallen" on the Students tab.
- **End Day order:** heal, economy, classes (healthy, non-raiding students only), raids, Sage expedition. Report in that order.

### Fame (step 8 rules)

- **Victory:** fame depends on the floor's danger: Easy +0, Normal +1, Hard +2. A defeat gives no fame.
- **Deaths:** each student who dies in a raid costs 3 fame. A defeat saved by Teleport Guard changes nothing (nobody dies).
- Fame never goes below 0 (same rule as the Raise spell). It is applied once per End Day, after all raids.
- Report: `Raid on floor 3 (cave, Normal): Victory! +12 gold, +1 fame.` and `Lina fell on floor 3. (-3 fame)`.

### 5.2.1 Floors & Monsters

The dungeon has **many floors** (100+, and endless after that, since there is no level cap).
Deeper = stronger monsters. Each band of floors has its own monster types, from rats up to demons.

| Floors | Tier | Example monsters |
|---|---|---|
| 1–10 | F | Giant rats, slimes, cave bats, horned rabbits, kobolds |
| 11–20 | E | Goblins, goblin archers, goblin shamans, wolves, giant spiders |
| 21–30 | D | Hobgoblins, orcs, lizardmen, skeletons, zombies, giant ants |
| 31–40 | C | Orc warriors, ogres, trolls, harpies, gargoyles, mimics |
| 41–50 | B | Minotaurs, golems, wraiths, basilisks, wyverns, high orcs |
| 51–60 | A | Cyclops, chimeras, vampires, death knights, giant centipedes |
| 61–80 | S | Hydras, behemoths, lesser dragons (wyrms), greater demons |
| 81–100 | SS | Liches, arch-demons, elder golems, ancient beasts |
| 100+ | SSS | Endless — mutated and named monsters, scaling forever |

Classic isekai dungeon ideas to use:

- **Boss floor every 10 floors** — a guardian (e.g. Goblin King, Troll Chief, Minotaur Lord). Beating it unlocks the next band.
- **Monster evolution** — monsters evolve as they survive: goblin → hobgoblin → goblin general → goblin king.
- **Monster ranks** (F → SSS) — the same ranks as students, so it's easy to compare danger.
- **Field floors** — some floors are open areas inside the dungeon: forest, desert, lava field, frozen lake.
- **Labyrinth floors** — maze floors with traps and dead ends.
- **Safe floors** — rest areas with no monsters, where parties can heal and camp.
- **Mimics** — treasure chests that bite.
- **Monster drops** — magic stones/cores (currency and crafting), hides, fangs, rare materials.
- **Monster waves / stampedes** — sometimes monsters swarm up from deep floors and threaten the academy.
- **Mixed floors** — monsters "in between" tiers appear on border floors (e.g. a lone orc on floor 18).

## 5.3 Academy Life

- **Exams each term** — results affect fame. Noble children failing means angry parents.
- **School events** — tournament, festival, open day (fame boost), noble visits.
- **Rooms with effects** — library (faster learning), infirmary (faster healing), kitchen (happiness).
- **Rival academies** — compete for students and fame; inter-school tournaments.

### Academy rooms (step 8 rules)

Rooms are built on the Academy tab with gold. Each room has a level from 0 (not built) to 3. Building the next level costs base cost x next level (Library: 300, 600, 900). Allowed while the Sage is away (workers build, he is not needed).

| Room | Base cost | Effect per level |
|---|---|---|
| Library | 300 | Classes (teacher, Sage and self-study) teach +25% faster. Raids are not affected. |
| Infirmary | 250 | Injured students heal 1 extra day per End Day. |
| Dorms | 200 | +4 student beds (the academy starts with 6). |

- **Upkeep:** every built level costs 3 gold per day ("room upkeep", paid after the other costs).
- **Beds:** a student candidate can only be accepted while living students < beds (the fallen don't count). Teachers need no bed. If there are more students than beds, nothing breaks; no new students can join.
- Adding a room = adding an entry to the ROOMS list in `features/academy/logic/rooms.ts`.

## 6. Systems

| System | Summary |
|---|---|
| **Calendar** | Days, weeks, terms. End Day advances everything. |
| **Economy** | Gold, mana, reputation, fame. |
| **Students** | Stats, traits, hidden talents, social class, happiness, relationships. |
| **Teachers** | Hiring, salaries, subjects, skill level. |
| **Classes** | Subjects and a weekly schedule. Classes grow student stats. |
| **Academy** | Buildings and rooms (dorms, library, training hall...), upgrades. |
| **Dungeon** | Floors, rooms, monsters, traps, treasure — built by the player. |
| **Expeditions** | Student parties in the dungeon: auto-battle, loot, injuries. |
| **World** | World map; Sage expeditions to find recruits, teachers and materials. |
| **Recruitment** | Recruit offers (Phase 1) and applications (Phase 2+). |
| **Nobility** | Noble families, demands, donations, politics. |
| **Fame** | Reputation and phase unlocks. |
| **Events** | Random and story events (duels, scandals, visits, accidents). |
| **Save** | Save/load to `localStorage`. |

## 7. Tech Setup

- **Vite + React + TypeScript + Tailwind** — all game UI.
- **Vitest** — tests for game rules.
- **localStorage** — saves (one slot to start).
- **Later, optional: Phaser** — only if we want a drawn map of the academy or dungeon.
- **Free art:** Kenney.nl, game-icons.net. **Pixel art tools:** Piskel, Aseprite.
- **Art plan:** start with icons and text, improve the art later. Game data only stores an image id
  (e.g. `iconId: "fire-slime"`), so swapping in better art later doesn't touch game rules.

### 7.1 Key Rule

Game rules live in **plain TypeScript**, separate from React:
`advanceDay(state) → newState`, `castSpell(state, spellId, target) → newState`.
This keeps rules easy to test and to balance with bot simulations.

Spells, monsters, classes, traits etc. are **plain data lists**, so adding content = adding entries.

### 7.2 Folder Structure

```
src/
  app/              # router, game state provider, save/load on start
  pages/            # one thin file per screen
  features/
    game/           # joins all systems: GameState, advanceDay (End Day), main screen
    sage/           # player: cheats/, spells/, forms/ (+ secret meter)
    world/          # world map, Sage expeditions
    recruitment/    # recruit offers, applications
    students/
    teachers/
    classes/
    academy/        # buildings, rooms, upgrades
    dungeon/        # floors, monsters, traps (building)
    raids/          # student parties in the dungeon
    nobility/
    fame/
    events/
    story/
    economy/
    calendar/
    save/
  shared/           # Button, Modal, Panel, formatters
```

Only create a feature folder when we start building it.

## 8. Build Order

Each step should be playable.

1. ✅ **Calendar + economy** — End Day changes gold and mana.
2. ✅ **Students + teachers** — view lists, basic stats.
3. ✅ **World expeditions + recruitment (Phase 1)** — Sage finds recruits; Appraisal reveals talent.
4. ✅ **Classes** — schedule that grows student stats.
5. ✅ **Dungeon building** — floors, summon monsters.
6. ✅ **Student raids** — send a party, auto-battle, loot, injuries.
7. ✅ **Sage spells** — heal, teleport rescue, necromancy.
7b. ✅ **Sage teaches a class** — the Sage runs his own SSS class in a chosen subject; costs his energy (mana).
8. ✅ **Fame + academy rooms** — fame from raids, Library / Infirmary / Dorms.
8b. **Phase 2 applications** — students apply on their own once fame is high enough.
9. **Shapeshift + Secret meter.**
10. **Nobility (Phase 3)** — demands, donations, rivalries.
11. **Events, story, save/load, polish.**

## 9. Open Questions

- **TODO:** game name.
- **TODO:** main story arc and ending(s).
- **TODO:** list of magic subjects for students (Fire, Water, Earth, Wind, Light, Dark...?).
- **TODO:** final art style (later upgrade from icons).
