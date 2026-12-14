# AI Dungeon Master

A solo Dungeons & Dragons 5e game where Gemini plays the Dungeon Master. You build a character, describe what you do, and roll real dice when the DM calls for a check. The app tracks your HP, inventory, location and combat state, and feeds them back to the AI every turn so the story stays consistent.

**Play it:** [dnd-online-nine.vercel.app](https://dnd-online-nine.vercel.app). It works in English and Thai and can be installed to your phone's home screen.

## Features

- **AI Dungeon Master** narrates the adventure, runs NPCs and combat, and stops to ask for a roll instead of deciding the outcome for you.
- **Interactive dice:** when a check comes up, a button appears for the right die (d4 to d20). Your ability modifier is added and the result is compared with the DC before it goes back to the DM.
- **Live game state:** HP, inventory, location, NPCs, active effects and combat round update as the story moves, with a small notice each time something changes.
- **Character creation, three ways:**
  - a step-by-step builder with 9 races (7 subraces), 12 classes and 10 backgrounds from the 5e SRD, using either point buy (27 points) or 4d6-drop-lowest rolls;
  - a chat with the DM that builds a character around your answers;
  - a random character in one tap.
- **Build optimizer:** the AI reviews your character and suggests improvements.
- **English and Thai:** the interface and the DM's narration both switch language.
- **Save files:** export your whole game as JSON and import it on another device. Progress is also kept in the browser between visits.
- **Installable PWA:** a service worker caches the app so it opens instantly. AI calls always go to the network.

## How it works

The app talks to the AI through two hidden tags. The system prompt tells Gemini to end a reply with a tag whenever a roll is needed or the game state changes:

```
<!--ROLL_INFO:{"die":"d20","skill":"dex","dc":15,"context":"Stealth check"}-->
<!--STATE_UPDATE:{"character.hp":8,"world.currentLocation":"Dark Cave"}-->
```

The app strips the tags from what the player sees. A `ROLL_INFO` tag becomes a dice button, and a `STATE_UPDATE` tag is applied to the game state by its dot path. Every request then includes a snapshot of that state, so the DM always knows the character's current HP, items and surroundings, even late in a long session.

Requests go to `gemini-3.5-flash-lite` and fall back to `gemini-3.1-flash-lite` if the first model hits its rate limit.

## Tech

Vanilla JavaScript, HTML and CSS with no build step, the Gemini API, a service worker plus web app manifest for the PWA, `localStorage` for saves, and [marked](https://github.com/markedjs/marked) to render the DM's Markdown.

```
index.html        app shell and views
js/ai.js          Gemini calls, prompts, model fallback
js/game-state.js  state store, prompt snapshot, STATE_UPDATE handling
js/dice.js        dice rolls and SVG dice
js/dnd-data.js    races, classes, backgrounds and point-buy rules
js/i18n.js        English and Thai strings and DM prompts
js/app.js         UI, character builder, save import/export
sw.js             offline cache
```

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
```

Then open the printed address and add your Gemini API key under **Settings**. You can get a key from [Google AI Studio](https://aistudio.google.com/apikey).
