# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Hino no Botão": a static, single-page soundboard that draws a random football club and plays its anthem through the YouTube IFrame Player API. Plain HTML/CSS/JS with no build step, package manager, dependencies, linter or tests.

UI text, comments, identifiers and CSS class names are all in Brazilian Portuguese; keep new code consistent with that.

## Running

The page must be served over HTTP. On `file://`, `app.js` deliberately skips loading YouTube and only shows a warning, because YouTube rejects the embed without a page origin (player error 153). Any static server works:

```
python -m http.server 8000
```

then open http://localhost:8000.

`node --check app.js` gives a quick syntax check. Playback needs internet access and can only be verified in a browser.

## Architecture

- `times.js` is the data: a global `TIMES` array, one line per club, with the field format documented at the top of the file. It is a classic script loaded before `app.js` (no ES modules), so load order in `index.html` matters.
- `app.js` holds all behaviour and builds the club grid from `TIMES` at startup.

Things that span files:

- **Groups**: `grupo` in `times.js` must exactly match an entry in `GRUPOS` in `app.js`; a club with an unknown group is silently never rendered or drawn. `FILTROS["Só Brasil"]` is `GRUPOS.slice(0, 4)`, so it depends on the order of `GRUPOS`, with "Mundo" last.
- **Colours**: `cores` (outer ring, middle ring, centre) become the CSS variables `--c1`, `--c2`, `--c3` through `pintar()`, which also sets `--letra` to black or white from the centre colour's brightness. Colours must be 6-digit hex, since `corDaLetra()` parses them by position. The large draw button and the club buttons share the `.botao` style.
- **Video fallback**: `videos` is an ordered list of YouTube IDs. `aoDarErro()` moves to the next ID on a player error and shows a warning when the list runs out.
- **Draw**: `saco` is a shuffle bag, so no club repeats until all clubs in the current filter have come up. Clubs played manually are removed from it too, and changing the filter empties it. The filter limits only the draw: filtered-out clubs are dimmed (`.fora`) but stay clickable.
- **State**: `sorteio` (the draw animation's interval ID) also acts as the "drawing in progress" flag. `tocar()` clears it, so clicking a club mid-draw cancels the draw. Nothing plays until `playerPronto` is set by the player's `onReady`.
- **Progress ring**: the SVG circles use `pathLength="100"`, so `desenharProgresso()` works in percentages.

Constraints that are easy to break: the `referrer` meta tag in `index.html` is required for the YouTube embed, `.telao` keeps YouTube's 200px minimum player height, and `prefers-reduced-motion` skips the draw animation in both JS and CSS.
