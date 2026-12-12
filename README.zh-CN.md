# Daoming Wang · 游戏玩法开发与软件工程

**简体中文** · [English](README.md)

[打开作品集](https://keitherjinn.github.io/) · [观看 82 秒实机合集](https://keitherjinn.github.io/#showreel) · [阅读技术博客](https://keitherjinn.github.io/#notes)

我在 LiquidMeow Games 为三款已在机厅上线的 Unity 游戏编写了玩法系统，也参与开发过自研 C++ 3D 游戏引擎。网站通过实机视频、工程项目和交互示例展示我处理过的具体技术问题。

## 两个系统的演进

### [从街机角色到通用状态机](https://keitherjinn.github.io/#post/state-machine)

在 LiquidMeow Games 实习时，我为街机游戏开发了角色状态机。开发 [Nintendo Switch 射击游戏](https://keitherjinn.github.io/#project/switch)时，我把状态切换规则从角色行为中提取出来，让投射物也能复用同一套代码。随后，队友用它实现了暂停和设置菜单。

在演示中，冲刺期间再次请求冲刺，累计冲量次数仍为 1。此时请求未注册的状态，角色会保留免伤效果，直到冲刺结束。

### [从引擎菜单到手柄导航](https://keitherjinn.github.io/#post/ui-system)

我在[自研 3D 引擎](https://keitherjinn.github.io/#project/engines)中用 ImGui 开发了分级菜单和全局设置。实习期间，我借鉴这段经验，开发了 Unity 街机游戏的飞船配置界面和升级商店。后来在 [Siegebreaker: Warlords](https://keitherjinn.github.io/#project/siege) 中，我开发了可复用的 UI 组件，用 JSON 配置布局与焦点移动路径。

在三卡演示中，从 B 移到 C 并确认。重新打开菜单，检查焦点是否回到 B。

## 浏览作品集

| 板块 | 内容 |
| --- | --- |
| [上线游戏](https://keitherjinn.github.io/#work) | 分别观看[《星海空战》](https://keitherjinn.github.io/#project/starsea)、[《水果影武决》](https://keitherjinn.github.io/#project/fruit)和[《失重射击》](https://keitherjinn.github.io/#project/zero)的实机片段。 |
| [经历与背景](https://keitherjinn.github.io/#resume) | 直接阅读完整的工作与实习经历，两个栏目分别以 VisionNav Robotics 和腾讯开头。[教育与技能](https://keitherjinn.github.io/#skills)也在同一页面。 |
| [工程项目](https://keitherjinn.github.io/#engineering) | 浏览即时战略游戏、Nintendo Switch 项目、自研引擎和软件工具。可用中英文搜索全部 8 个项目。 |
| [技术博客](https://keitherjinn.github.io/#notes) | 9 篇文章均配有交互示例或实机画面。可以调整[球体半径](https://keitherjinn.github.io/#post/physics-system)、测试[连续请求冲刺](https://keitherjinn.github.io/#post/state-machine)，也可以分步回放[喷火机关](https://keitherjinn.github.io/#post/feedback)。 |

网站支持电脑和手机，无需登录。首次访问时，浏览器首选中文的访客会看到中文版，其余访客默认看到英文版。网站会记住手动切换的语言。[联系区域](https://keitherjinn.github.io/#contact)仅提供求职邮箱，经历可以在页面上直接阅读，无需下载简历。

## 维护网站

GitHub Pages 直接发布仓库中的静态文件，无需构建。

- **内容和排序**。编辑 `content.js`。保留原有项目和文章的 ID，确保已分享的链接继续可用。新增内容时填写中英文两版。用 `\n` 分隔经历要点。`projectHighlights` 的顺序决定工程项目排序，上线游戏也可通过搜索找到。
- **排版和交互**。编辑 `index.html`、`style.css` 和 `app.js`。图标位于 `icons.js`，字体及许可文件位于 `fonts/`。修改带版本标识的脚本或样式表时，同步更新 `index.html` 中对应的查询参数。
- **演进时间线与文章链接**。在 `content.js` 的 `evolution` 中为每个阶段填写时间、中英文标题和说明。用 `linkLabel` 设置链接短标题，在项目的 `relatedNotes` 列表或实习条目的第五个字段中填入文章 ID。
- **技术演示**。在 `demo-game.js` 或 `demo-tools.js` 中按文章 ID 注册示例，样式写在同名 CSS 文件中。碰撞检测文章位于博客头版。喷火机关回放使用 `app.js` 中对应《水果影武决》视频的时间点，剪辑视频后请重新核对。
- **视频和截图**。将项目截图及视频放入 `media/`，在 `content.js` 中填写项目的 `image` 和 `video`。更新合集时，将 1080p MP4 上传为 GitHub Release 附件，再更新 `index.html` 中 `#reel-player` 的 `data-src`。保持 `index.html` 中的 YouTube 备用链接与 `content.js` 中的 `reel` 一致。
- **双语说明**。同时更新 `README.md` 和 `README.zh-CN.md`，核对语言切换入口、链接和示例。

## 预览和发布

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，打开[本地预览](http://127.0.0.1:8000/)。检查两种语言和两种屏幕布局，测试合集、项目视频、搜索、文章演示及邮箱复制。

将核对过的修改推送到 `main`。GitHub Pages 从 `main / (root)` 发布。可在 [Actions 中查看部署进度](https://github.com/KeitherJinn/KeitherJinn.github.io/actions)，然后用未登录的浏览器检查公网首页和直达链接。
