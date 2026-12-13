# Daoming Wang · Gameplay Programming & Software Engineering

**English** · [简体中文](README.zh-CN.md)

[Open the portfolio](https://keitherjinn.github.io/) · [Watch the 82-second showreel](https://keitherjinn.github.io/#showreel) · [Try the dash demo](https://keitherjinn.github.io/#post/state-machine) · [Read the technical notes](https://keitherjinn.github.io/#notes)

At LiquidMeow Games, I programmed three Unity games that shipped to arcades. I also worked on physics, UI and two tutorial levels for [Traversal](https://keitherjinn.github.io/#project/engines), a six-level parkour game built with our custom C++ and OpenGL engine. The portfolio includes eight projects, nine technical articles and my [work and internship experience](https://keitherjinn.github.io/#resume).

## Three shipped games

Use the chapter buttons in the [showreel](https://keitherjinn.github.io/#showreel) or open a game below to watch its individual clip. The full reel is also on [YouTube](https://youtu.be/40SFFLVlejY).

| Start | Game | What I built |
| --- | --- | --- |
| 0:00 | [Starsea Combat](https://keitherjinn.github.io/#project/starsea) | Ship loadout UI and flight combat |
| 0:21 | [Fruit Shadow Duel](https://keitherjinn.github.io/#project/fruit) | Local multiplayer combat, [arena traps and respawning](https://keitherjinn.github.io/#post/feedback) |
| 0:53.5 | [Zero-G Shooter](https://keitherjinn.github.io/#project/zero) | Recoil-based movement and the upgrade shop |

## Try the gameplay systems

Each of these three demos runs an independent JavaScript implementation in the browser. Expand the code to see the function behind the controls and compare the expected and observed results across 12 checks.

| Demo | What to try | Checks |
| --- | --- | ---: |
| [State machine](https://keitherjinn.github.io/#post/state-machine) | Request a second dash, then an unknown state. The impulse count stays at one and protection remains active. | 4 |
| [Neutral camp aggro](https://keitherjinn.github.io/#post/neutral-camps) | Follow the change in focus as the enemy overtakes the player in damage, then skip ahead 20 seconds. | 5 |
| [Sphere–box collision](https://keitherjinn.github.io/#post/physics-system) | Change the radius from 0.45 to 0.50 to 0.55 to see a miss, contact and overlap. | 3 |

## How the systems evolved

- **State machines** — I built a character state machine for the arcade games. For our [Nintendo Switch shooter](https://keitherjinn.github.io/#project/switch), I separated transition rules from character behavior so projectiles could use the same code. A teammate reused it for the pause and settings menus.
- **Physics and level design** — In [Traversal](https://keitherjinn.github.io/#project/engines), I used collision callbacks for key pickups and locked exits. I also lowered a landing platform in the first tutorial and adjusted obstacles and the key pickup in the second. The same project page covers my separate [2D rhythm prototype](https://github.com/KeitherJinn/CS529F24/tree/565b4e0db6e262e53663c8b35575f90b4392aa97/FALL2024).
- **Controller navigation** — My ImGui pause menu in Traversal informed the arcade loadout and shop screens. In [Siegebreaker: Warlords](https://keitherjinn.github.io/#project/siege), I worked on reusable UI components and JSON layouts. In the [three-card demo](https://keitherjinn.github.io/#post/ui-system), move from B to C, confirm, then reopen the menu to check that focus returns to B.

## Explore the site

The [engineering section](https://keitherjinn.github.io/#engineering) supports bilingual search across six game projects and two software projects. [Work and internships](https://keitherjinn.github.io/#resume) have separate timelines alongside [education and skills](https://keitherjinn.github.io/#skills). On mobile, choose **Show all** for the remaining details in each entry.

The site opens without a sign-in. It uses Chinese when the browser’s preferred language is Chinese and English otherwise. It remembers manual language changes. The mobile header provides a language switch and a link to the [email section](https://keitherjinn.github.io/#contact). The résumé is available on the page.

## Maintain the site

GitHub Pages serves the static files in this repository. No build step is required.

- **Content and order.** Edit `content.js`. Keep the same project and article IDs to preserve shared links. Fill in both languages for new entries. Use `\n` to separate experience bullets. The order of `projectHighlights` sets the engineering list. Use `diagram` for illustrated projects and `source` for public code. A combined entry can use `sections` to give each part its own bilingual heading, text and links. The three shipped games follow the five engineering entries as short rows.
- **Layout and interactions.** Edit `index.html`, `style.css` and `app.js`. The site uses local icons in `icons.js` and fonts in `fonts/` with their license files. When changing a versioned script or stylesheet, update its query string in `index.html`.
- **System timelines and links.** In `content.js`, each `evolution` entry has a period and bilingual title and description. Use `linkLabel` for the short link text. Reference the article IDs in the project’s `relatedNotes` list or the fifth field of an internship entry.
- **Technical examples.** Register demos by article ID in `demo-game.js` or `demo-tools.js` and style them in the matching CSS file. The homepage links directly to the dash demo. The state machine, [neutral camp](https://keitherjinn.github.io/#post/neutral-camps) and collision examples use `createDash`, `campFocus` and `sphereBox` respectively. Each example displays the same JavaScript it runs, with expected and observed results. The collision article leads the blog. The flame-trap replay uses timestamps from the Fruit Shadow Duel clip in `app.js`. Recheck them after editing that clip.
- **Media.** Keep project screenshots and videos in `media/`. Set `image` and `video` on the project in `content.js`. For a new showreel, upload the 1080p MP4 to a GitHub Release and set `data-src` on `#reel-player` in `index.html`. Set chapter start times in seconds using `data-seek` and update the matching timestamps in `index.html`. The current chapters start at 0:00, 0:21 and 0:53.5. Keep the YouTube fallback links in `index.html` and `reel` in `content.js` in sync.
- **Link previews.** `media/portfolio-share.jpg` is a 1200 × 630 image based on the Starsea Combat gameplay still. Keep its absolute Open Graph and Twitter image URLs in `index.html` up to date.
- **Documentation.** Update `README.md` and `README.zh-CN.md` together, including language switches, links and examples.

## Preview and publish

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8000/). Check both languages and screen sizes. Test the showreel, project videos, search, article controls and email copy button.

Push the reviewed changes to `main`. GitHub Pages publishes from `main / (root)`. Follow the [deployment in Actions](https://github.com/KeitherJinn/KeitherJinn.github.io/actions) and verify the public homepage and direct links in a signed-out browser.
