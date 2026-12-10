# Daoming Wang · Game Programming & Software Engineering

**English** · [简体中文](README.zh-CN.md)

[Visit the portfolio](https://keitherjinn.github.io/) · [Read the technical blog](https://keitherjinn.github.io/#notes)

GitHub Pages serves the static files in this repository directly. There is no build step. Visitors whose preferred browser language is Chinese see the Chinese version. All other languages default to English. Visitors can switch languages on the site.

## Update content

- Edit **projects, blog posts, experience and bilingual text** in `content.js`. To add a project or post, copy a similar entry in `projects` or `notes`, give it a unique `id` and fill in both languages. Keep an existing entry’s `id` so links to it continue to work.
- Store **gameplay screenshots** in `media/` and set each filename in the corresponding project. To replace a screenshot in place, keep its filename.
- Edit `style.css` for **layout**, `app.js` for interactions and `index.html` for page structure.
- Store **individual gameplay videos** in `media/`. In the project’s entry in `content.js`, set `video` to the MP4 filename and `image` to the poster shown before playback.
- The **homepage showreel** plays a 1080p MP4. To replace it, upload the video as a GitHub Release asset, then set `data-src` on `#reel-player` in `index.html` to the new asset’s download URL.
- The **YouTube link** appears on the homepage and in the relevant project details. To change its destination, update the links in `index.html` and the `reel` value at the top of `content.js`.
- Update `README.md` and `README.zh-CN.md` in the **same change**. Keep examples, links and steps consistent in both versions.

## Preview and publish

For small edits, open the file on GitHub, click the pencil icon and commit or merge the change into `main`. You can also clone the repository on another computer and edit it locally.

From the repository root, where `index.html` lives, run `python -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000/ in your browser. After checking the preview, commit the change in GitHub Desktop and click **Push origin**, or commit and push to `main` with Git.

GitHub Pages deploys automatically from **main / (root)**. Open **Actions** in the repository to follow a deployment and **Settings → Pages** to find the current site URL. Make future edits in this repository. Edits to the previous site do not sync here.
