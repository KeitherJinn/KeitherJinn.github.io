# Daoming Wang · Game Programming & Software Engineering

**简体中文** · [English](README.md)

双语作品集：[打开网站](https://keitherjinn.github.io/) · [技术博客](https://keitherjinn.github.io/#notes)

本仓库中的静态文件由 GitHub Pages 直接提供，无需构建。浏览器首选中文时显示中文，其余语言默认英文，访客可以切换语言。

## 更新内容

- **作品、博客、个人经历和双语文案**：编辑 `content.js`。在 `projects` 或 `notes` 中复制同类条目，为新条目设置唯一的 `id`，填写英、中两个版本。已分享的条目应沿用原 `id`，以保留直达链接。
- **实机截图**：图片放在 `media/`，在对应项目里填写文件名。同名替换会更新原图。
- **版式、交互和页面结构**：分别在 `style.css`、`app.js` 和 `index.html`。
- **单款游戏的实机视频**放在 `media/`，对应项目在 `content.js` 的 `video` 字段指定 MP4 文件名，`image` 字段指定播放前的封面。
- **首页实机合集**使用 1080p MP4。更新时，将新的成片作为附件上传到 GitHub Release，再将 `index.html` 中 `#reel-player` 的 `data-src` 更新为新附件的下载地址。
- **YouTube 观看入口**位于首页和相关项目详情中。如需更换外链，更新 `index.html` 里的链接及 `content.js` 顶部的 `reel`。
- 请在**同一次改动**中更新 `README.md` 和 `README.zh-CN.md`，并核对两版的示例、链接和操作步骤。

## 预览和发布

小改动可直接在 GitHub 网页中打开文件、点击铅笔图标编辑，把改动提交或合并到 `main`。也可以从另一台电脑克隆本仓库，在本地编辑。

从含 `index.html` 的仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，用浏览器打开 http://127.0.0.1:8000/ 预览。确认后，用 GitHub Desktop 提交改动并点击 **Push origin**，或通过 Git 提交并推送到 `main`。

GitHub Pages 从 **main / (root)** 自动部署。可以在仓库的 **Actions** 查看部署进度，在 **Settings → Pages** 查看当前网址。日后请更新本仓库；旧站点的编辑不会同步到这里。
