# Code Party
A 3D board game for learning: answer a challenge, roll the die and reach the treasure on tile 250. No backend, no build step.

## Run
Open `index.html`, or serve the folder: `npx serve .`

## Deploy to Vercel
Run `npx vercel` inside this folder (framework preset: Other, no build command), or push it to GitHub and import the repository.

## Features
- Up to 6 players and bots on one device
- Subjects: Programming, Mathematics, or your own questions
- Maps: Island, Desert, Snow
- 2D or 3D avatars; English, Uzbek, Russian interface

## Custom questions
Press **Question template**, edit the JSON, then **Import questions**. Fields: `quiz` (question, correct, wrong[]), `solve` (task, answer), `order` (lines in the right order), `bug` (lines, wrongLine starting at 1). Imported questions stay in that browser only.

## Files
| File | Purpose |
|---|---|
| js/game.js | turns, rules, menus |
| js/world.js | 3D maps and camera |
| js/avatars2d.js, js/avatars3d.js | characters |
| js/questions.js | question banks and import/export |
| js/audio.js | music and sounds |
