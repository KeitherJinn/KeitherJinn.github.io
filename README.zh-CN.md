# Daoming Wang · 游戏玩法开发与软件工程

**简体中文** · [English](README.md)

[打开作品集](https://keitherjinn.github.io/) · [观看 82 秒实机合集](https://keitherjinn.github.io/#showreel) · [试试连续冲刺](https://keitherjinn.github.io/#post/state-machine) · [阅读技术博客](https://keitherjinn.github.io/#notes)

我在 LiquidMeow Games 为三款已在机厅上线的 Unity 游戏编写了玩法系统。我还参与了第一人称跑酷游戏[《Traversal》](https://keitherjinn.github.io/#project/engines)的物理系统、UI 和两个教学关的开发。团队用自研的 C++ 和 OpenGL 引擎制作了这款游戏，共六关。作品集收录了 8 个项目、9 篇技术文章，以及我的[工作与实习经历](https://keitherjinn.github.io/#resume)。

## 三款上线游戏

在[实机合集](https://keitherjinn.github.io/#showreel)中点击章节即可跳转，也可以点击下方游戏名称观看独立片段。[YouTube](https://youtu.be/40SFFLVlejY) 上也保留了完整合集。

| 起点 | 游戏 | 我负责的内容 |
| --- | --- | --- |
| 0:00 | [《星海空战》](https://keitherjinn.github.io/#project/starsea) | 飞船配置界面与空战玩法 |
| 0:21 | [《水果影武决》](https://keitherjinn.github.io/#project/fruit) | 本地多人对战、[场地机关与角色重生](https://keitherjinn.github.io/#post/feedback) |
| 0:53.5 | [《失重射击》](https://keitherjinn.github.io/#project/zero) | 后坐力移动机制与升级商店 |

## 亲手测试游戏系统

下面三个演示都是用 JavaScript 独立复现的，可以直接在浏览器中操作。展开代码可查看驱动交互的函数，并核对共 12 项验证的预期与实测结果。

| 演示 | 可以怎样测试 | 验证项数 |
| --- | --- | ---: |
| [通用状态机](https://keitherjinn.github.io/#post/state-machine) | 冲刺期间再次请求冲刺，再请求未注册的状态。累计冲量次数仍为 1，角色继续免伤。 | 4 |
| [中立营地仇恨](https://keitherjinn.github.io/#post/neutral-camps) | 观察敌方累计伤害反超时守卫如何转移目标，再跳到最后一次命中 20 秒后。 | 5 |
| [球体与盒体碰撞](https://keitherjinn.github.io/#post/physics-system) | 将半径依次设为 0.45、0.50 和 0.55，观察未接触、相切与相交三种结果。 | 3 |

## 游戏系统的演进

- **状态机** — 我在街机项目中开发了角色状态机。制作 [Nintendo Switch 射击游戏](https://keitherjinn.github.io/#project/switch)时，我把切换规则从角色行为中提取出来，让投射物也能复用同一套代码。队友随后用它实现了暂停和设置菜单。
- **物理与关卡设计** — 在[《Traversal》](https://keitherjinn.github.io/#project/engines)中，我用碰撞回调实现了钥匙拾取和出口解锁。我还降低了第一关的落脚平台，调整了第二关的障碍物与钥匙位置。同一项目页也介绍了我独立开发的 [2D 音游原型](https://github.com/KeitherJinn/CS529F24/tree/565b4e0db6e262e53663c8b35575f90b4392aa97/FALL2024)。
- **手柄导航** — 我将《Traversal》中用 ImGui 制作暂停菜单的经验用于街机游戏的飞船配置和升级商店。后来在 [Siegebreaker: Warlords](https://keitherjinn.github.io/#project/siege) 中，我参与开发了可复用的 UI 组件和 JSON 布局。在[三卡演示](https://keitherjinn.github.io/#post/ui-system)中，从 B 移到 C 并确认，重新打开菜单即可检查焦点是否回到 B。

## 浏览作品集

[工程项目](https://keitherjinn.github.io/#engineering)支持中英文搜索，可筛选 6 个游戏项目和 2 个软件项目。[工作和实习](https://keitherjinn.github.io/#resume)分别展示，另有[教育与技能](https://keitherjinn.github.io/#skills)栏目。手机端点击「展开全部」即可查看每段经历的完整内容。

网站无需登录。首次访问时，浏览器首选语言为中文的访客看到中文版，其余访客默认看到英文版。网站会记住手动选择的语言。手机顶栏可切换语言或直达[邮箱区](https://keitherjinn.github.io/#contact)，履历可以直接在页面上阅读。

## 维护网站

GitHub Pages 直接发布仓库中的静态文件，无需构建。

- **内容和排序**。编辑 `content.js`。保留原有项目和文章的 ID，确保已分享的链接继续可用。新增内容时填写中英文两版。用 `\n` 分隔经历要点。`projectHighlights` 的顺序决定工程项目排序。用 `diagram` 配置项目示意图，用 `source` 提供公开代码入口。合并展示多个项目时，可通过 `sections` 分别设置双语小标题、正文和链接。三款上线游戏以短行形式排在五个工程项目之后。
- **排版和交互**。编辑 `index.html`、`style.css` 和 `app.js`。图标位于 `icons.js`，字体及许可文件位于 `fonts/`。修改带版本标识的脚本或样式表时，同步更新 `index.html` 中对应的查询参数。
- **演进时间线与文章链接**。在 `content.js` 的 `evolution` 中为每个阶段填写时间、中英文标题和说明。用 `linkLabel` 设置链接短标题，在项目的 `relatedNotes` 列表或实习条目的第五个字段中填入文章 ID。
- **技术演示**。在 `demo-game.js` 或 `demo-tools.js` 中按文章 ID 注册示例，样式写在同名 CSS 文件中。首页直达冲刺演示。状态机、[中立营地](https://keitherjinn.github.io/#post/neutral-camps)和碰撞检测分别使用 `createDash`、`campFocus` 和 `sphereBox`。每个示例都显示其实际运行的 JavaScript，并列出预期与实测结果。碰撞检测文章位于博客头版。喷火机关回放使用 `app.js` 中对应《水果影武决》视频的时间点，剪辑视频后请重新核对。
- **视频和截图**。将项目截图及视频放入 `media/`，在 `content.js` 中填写项目的 `image` 和 `video`。更新合集时，将 1080p MP4 上传为 GitHub Release 附件，再更新 `index.html` 中 `#reel-player` 的 `data-src`。在 `index.html` 的 `data-seek` 中按秒填写各章节起点，更新对应的时间标签。当前起点为 0:00、0:21 和 0:53.5。保持 `index.html` 中的 YouTube 备用链接与 `content.js` 中的 `reel` 一致。
- **链接预览**。`media/portfolio-share.jpg` 为 1200 × 630 的《星海空战》实机分享封面。更换时同步更新 `index.html` 中 Open Graph 和 Twitter 图片的绝对地址。
- **双语说明**。同时更新 `README.md` 和 `README.zh-CN.md`，核对语言切换入口、链接和示例。

## 预览和发布

在仓库根目录运行 `python -m http.server 8000 --bind 127.0.0.1`，打开[本地预览](http://127.0.0.1:8000/)。检查两种语言和两种屏幕布局，测试合集、项目视频、搜索、文章演示及邮箱复制。

将核对过的修改推送到 `main`。GitHub Pages 从 `main / (root)` 发布。可在 [Actions 中查看部署进度](https://github.com/KeitherJinn/KeitherJinn.github.io/actions)，然后用未登录的浏览器检查公网首页和直达链接。
