# Daoming Wang · Gameplay Programming & Software Engineering

**English** · [简体中文](README.zh-CN.md)

[Open the portfolio](https://keitherjinn.github.io/) · [Watch the 82-second showreel](https://keitherjinn.github.io/#showreel) · [Read the technical notes](https://keitherjinn.github.io/#notes)

At LiquidMeow Games, I programmed three Unity games that shipped to arcades. I also co-developed a C++ 3D game engine. This portfolio brings together gameplay footage, engineering projects and interactive examples of the problems I worked on.

## How two systems evolved

### [From arcade characters to a shared state machine](https://keitherjinn.github.io/#post/state-machine)

I built a character state machine during my internship at LiquidMeow Games. For our [Nintendo Switch shooter](https://keitherjinn.github.io/#project/switch), I separated the transition rules from character behavior so projectiles could use the same code. A teammate then reused it for the pause and settings menus.

Try requesting a second dash while the first is active. The impulse count stays at one. Request an unknown state and the player keeps temporary protection until the dash ends.

### [From engine menus to controller navigation](https://keitherjinn.github.io/#post/ui-system)

I built menus and settings with ImGui in a [custom 3D engine](https://keitherjinn.github.io/#project/engines). That work informed how I designed the ship configuration screens and upgrade shop in our Unity arcade games. Later, in [Siegebreaker: Warlords](https://keitherjinn.github.io/#project/siege), I built reusable UI components and defined the layout and focus links in JSON.

In the three-card demo, move from B to C and confirm. Reopen the menu to check that focus returns to B.

## Explore the portfolio

| Section | What to look for |
| --- | --- |
| [Shipped games](https://keitherjinn.github.io/#work) | Watch [Starsea Combat](https://keitherjinn.github.io/#project/starsea), [Fruit Shadow Duel](https://keitherjinn.github.io/#project/fruit) and [Zero-G Shooter](https://keitherjinn.github.io/#project/zero) individually. |
| [Experience](https://keitherjinn.github.io/#resume) | Read the full work and internship entries, starting with VisionNav Robotics and Tencent. [Education and skills](https://keitherjinn.github.io/#skills) are on the same page. |
| [Engineering](https://keitherjinn.github.io/#engineering) | Browse the RTS, Nintendo Switch projects, custom engines and software tools. Search across all eight projects in English or Chinese. |
| [Technical notes](https://keitherjinn.github.io/#notes) | Open nine articles with interactive examples or gameplay footage. Change the [sphere radius](https://keitherjinn.github.io/#post/physics-system), test a [repeated dash request](https://keitherjinn.github.io/#post/state-machine) or step through a [flame trap](https://keitherjinn.github.io/#post/feedback). |

The site works on desktop and mobile without a sign-in. It uses the browser’s preferred language for the first visit, defaults to English for non-Chinese locales and remembers the visitor’s language choice. The [contact section](https://keitherjinn.github.io/#contact) offers a hiring email address. Experience is available directly on the page without downloading a résumé.

## Maintain the site

GitHub Pages serves the static files in this repository. No build step is required.

- **Content and order.** Edit `content.js`. Keep the same project and article IDs to preserve shared links. Fill in both languages for new entries. Use `\n` to separate experience bullets. The order of `projectHighlights` sets the engineering list. Shipped games also appear in search results.
- **Layout and interactions.** Edit `index.html`, `style.css` and `app.js`. The site uses local icons in `icons.js` and fonts in `fonts/` with their license files. When changing a versioned script or stylesheet, update its query string in `index.html`.
- **System timelines and links.** In `content.js`, each `evolution` entry has a period and bilingual title and description. Use `linkLabel` for the short link text. Reference the article IDs in the project’s `relatedNotes` list or the fifth field of an internship entry.
- **Technical examples.** Register demos by article ID in `demo-game.js` or `demo-tools.js` and style them in the matching CSS file. The collision article leads the blog. The flame-trap replay uses timestamps from the Fruit Shadow Duel clip in `app.js`. Recheck them after editing that clip.
- **Media.** Keep project screenshots and videos in `media/`. Set `image` and `video` on the project in `content.js`. For a new showreel, upload the 1080p MP4 to a GitHub Release and set `data-src` on `#reel-player` in `index.html`. Keep the YouTube fallback links in `index.html` and `reel` in `content.js` in sync.
- **Documentation.** Update `README.md` and `README.zh-CN.md` together, including language switches, links and examples.

## Preview and publish

From the repository root, run `python -m http.server 8000 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8000/). Check both languages and screen sizes. Test the showreel, project videos, search, article controls and email copy button.

Push the reviewed changes to `main`. GitHub Pages publishes from `main / (root)`. Follow the [deployment in Actions](https://github.com/KeitherJinn/KeitherJinn.github.io/actions) and verify the public homepage and direct links in a signed-out browser.
