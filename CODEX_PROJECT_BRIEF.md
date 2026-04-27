# CODEX_PROJECT_BRIEF.md

## Project identity

chrono-states-ai is a browser AI grand strategy game.

The target is not a scripted demo. The target is a deep AI-driven geopolitical strategy game with:
- real world map;
- countries;
- cities;
- economy;
- diplomacy;
- military systems;
- AI world reactions;
- persistent turn history;
- long-term AI memory;
- map consequences;
- evolving world state.

The game should move toward the level of serious grand strategy games, while staying browser-based and understandable.

## Current foundation

The project currently has:
- Vite + React + TypeScript;
- interactive world map;
- country search and selection;
- real world country indicators;
- LM Studio command interpreter;
- local fallback interpreter;
- AI World Director;
- AI Status diagnostics;
- localStorage save/load;
- Git/GitHub workflow.

## Product direction

The interface style is approved and should be preserved:
- dark grand strategy UI;
- gold accents;
- compact panels;
- serious geopolitical tone;
- no playful casual style.

The internals may be improved deeply if needed:
- map data may be improved;
- cities may be added;
- engine may be refactored;
- data structures may be improved;
- components may be split;
- AI memory may be expanded;
- diplomacy/economy/military systems may be redesigned.

## Architecture principle

AI may interpret and propose actions, but deterministic game logic must validate and apply final state changes.

Recommended flow:

player text
→ LM Studio command interpreter
→ structured GameCommand
→ simulation engine validation
→ AI World Director reaction
→ validated world consequences
→ GameState update
→ persistent save

Do not let UI components directly own core simulation rules.

## Codex autonomy

Codex is allowed to propose and implement deep improvements when they clearly serve the project vision.

Codex may:
- refactor files;
- create new modules;
- improve map architecture;
- add city systems;
- improve country data;
- improve AI memory;
- improve simulation structure;
- improve TypeScript types;
- improve UI components while preserving visual direction.

Codex should not:
- make random cosmetic changes unrelated to the task;
- remove working AI integration without a better replacement;
- remove fallback safety without a better replacement;
- break npm build;
- install new libraries unless the task explicitly allows it;
- run npm audit fix;
- delete large parts of the project without explaining why.

## Work style

For every substantial task, Codex should:

1. Briefly inspect relevant files.
2. Explain the implementation plan.
3. Make focused changes.
4. Run:

npm.cmd run build

If unavailable:

npm run build

5. Report:
   - changed files;
   - what changed;
   - build result;
   - risks;
   - what should be tested manually.

## Roadmap priority

1. Preserve stable working baseline.
2. Add persistent Turn History.
3. Feed Turn History into AI World Director.
4. Improve world map data.
5. Add cities and important regions.
6. Improve country profiles.
7. Add diplomacy system.
8. Add economy model.
9. Add military model.
10. Add crisis chains.
11. Add map consequences.
12. Add AI agendas for countries.
13. Add scenario setup.
14. Optimize performance and bundle size.

## Important note

This project is allowed to evolve significantly. Existing code is not sacred. The approved visual style and working AI-game loop are the main things to preserve.
