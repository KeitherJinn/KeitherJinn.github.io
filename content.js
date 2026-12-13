const reel = 'https://youtu.be/40SFFLVlejY';
const emailAddress = 'Daoming_Wang@outlook.com';
window.noteDemos = {};
const copy = {
  "en": {
    "nav": [
      "Overview",
      "Shipped games",
      "Experience",
      "Education & skills",
      "Engineering",
      "Technical notes"
    ],
    "skip": "Skip to content",
    "navigation": "Navigation",
    "background": "Background",
    "personal": "Personal Projects",
    "intro": "I programmed three Unity games that shipped to arcades and co-developed a C++ game engine.",
    "occupation": "Gameplay Programmer / Software Engineer",
    "tryDash": "Try the dash demo",
    "expand": "Show all",
    "collapse": "Show less",
    "chapters": "Showreel chapters",
    "flight": "Loadout & flight combat",
    "traps": "Arena traps",
    "shop": "Upgrade shop",
    "watch": "Watch showreel",
    "resume": "View experience",
    "shipped": "Shipped games",
    "still": "Gameplay still",
    "engineering": "Engineering",
    "featured": "Featured case study",
    "physics": "C++  /  Collision detection",
    "caseSummary": "Near a corner, two bounding boxes can overlap even when the shapes miss. Change the sphere’s radius and watch the closest-point test distinguish a miss from contact.",
    "touch": "Contact",
    "breakdown": "Try the collision test",
    "selected": "Selected projects",
    "search": "Search all projects",
    "filter": "Project category",
    "filters": [
      "All",
      "Games",
      "Software"
    ],
    "none": "No matching projects.",
    "notes": "Technical notes",
    "interactive": "Interactive example",
    "recording": "Replay",
    "history": "Work experience",
    "internships": "Internship experience",
    "education": "Education",
    "skills": "Skills",
    "interests": "Beyond engineering",
    "contact": "Get in touch",
    "shortContact": "Contact",
    "copy": "Copy email",
    "shortCopy": "Copy",
    "copied": "Copied",
    "send": "Send email",
    "top": "Back to top",
    "close": "Close",
    "details": "Project details",
    "reelTitle": "Arcade gameplay showreel",
    "reelPlay": "Play showreel",
    "reelExternal": "Watch on YouTube",
    "reelManual": "Press Play in the video controls to start.",
    "reelFailed": "The video could not be loaded. You can watch the showreel on YouTube.",
    "gameplayVideo": "Gameplay video",
    "videoUnavailable": "The video could not be loaded. You can watch the showreel on YouTube below.",
    "watchFull": "Watch the three-game reel on YouTube",
    "photo": "Gameplay still from "
  },
  "zh": {
    "nav": [
      "首页",
      "上线游戏",
      "工作与实习",
      "教育与技能",
      "工程项目",
      "技术博客"
    ],
    "skip": "跳至正文",
    "navigation": "网站导航",
    "background": "经历与背景",
    "personal": "个人开发",
    "intro": "我负责了三款已上线街机游戏的 Unity 玩法开发，也参与自研了 C++ 游戏引擎。",
    "occupation": "游戏玩法程序员 / 软件工程师",
    "tryDash": "试试连续冲刺",
    "expand": "展开全部",
    "collapse": "收起",
    "chapters": "合集章节",
    "flight": "配置与空战",
    "traps": "场地机关",
    "shop": "升级商店",
    "watch": "观看实机合集",
    "resume": "查看经历",
    "shipped": "已上线游戏",
    "still": "实机画面",
    "engineering": "工程项目",
    "featured": "精选技术案例",
    "physics": "C++  /  碰撞检测",
    "caseSummary": "球体擦过盒角时，即使两个包围盒重叠，形状也可能没有接触。拖动半径滑块，看看最近点检测如何区分擦过、相切和相交。",
    "touch": "刚好接触",
    "breakdown": "试试碰撞检测",
    "selected": "精选项目",
    "search": "搜索全部项目",
    "filter": "项目分类",
    "filters": [
      "全部",
      "游戏",
      "软件"
    ],
    "none": "没有匹配的项目。",
    "notes": "技术博客",
    "interactive": "交互示例",
    "recording": "实机回放",
    "history": "工作经历",
    "internships": "实习经历",
    "education": "教育背景",
    "skills": "专业技能",
    "interests": "其他经历",
    "contact": "联系我",
    "shortContact": "联系我",
    "copy": "复制邮箱",
    "shortCopy": "复制",
    "copied": "已复制",
    "send": "发送邮件",
    "top": "返回顶部",
    "close": "关闭",
    "details": "项目详情",
    "reelTitle": "机厅游戏实机合集",
    "reelPlay": "播放实机合集",
    "reelExternal": "在 YouTube 上观看",
    "reelManual": "请按播放器内的播放键开始观看。",
    "reelFailed": "视频暂时无法加载，可在 YouTube 上观看实机合集。",
    "gameplayVideo": "实机视频",
    "videoUnavailable": "未能加载视频。你可以通过下方链接前往 YouTube 观看实机合集。",
    "watchFull": "前往 YouTube 观看三款游戏实机合集",
    "photo": "实机画面 · "
  }
};
const projects = [
  {
    "id": "starsea",
    "group": 1,
    "image": "starsea-combat.jpg",
    "video": "starsea-combat.mp4",
    "tech": "Unity",
    "title": [
      "Starsea Combat",
      "星海空战"
    ],
    "type": [
      "Arcade flight combat",
      "机厅 · 飞船空战"
    ],
    "dates": "2025.05–2025.07",
    "place": [
      "LiquidMeow Games · Hangzhou, China",
      "LiquidMeow Games · 杭州"
    ],
    "role": [
      "Game Development Engineer Intern",
      "游戏开发工程师实习生"
    ],
    "desc": [
      "A 3D arcade shooter with ship and weapon selection, missile evasion and shields.",
      "一款 3D 飞船射击游戏。实机片段展示了机体与武器选择、导弹规避和护盾。"
    ],
    "body": [
      [
        "At LiquidMeow Games, I developed the complete gameplay systems and program logic for three Unity titles that shipped to arcades. Across those releases I implemented three distinct combat systems, character state machines, enemy spawning, ship customization with selectable modules and weapons, and a three-choice upgrade shop. Starsea Combat is the 3D spaceship shooter in the portfolio.",
        "In the reel, the player selects a ship and weapons, changes course as missiles approach, then raises a shield and returns fire."
      ],
      [
        "在 LiquidMeow Games 实习期间，我负责三款已在线下机厅上线的 Unity 游戏的完整玩法系统与程序逻辑。三款合计的开发内容包括三套战斗系统、角色状态机、敌人生成、可选模块和武器的飞船配置，以及三选一升级商店。《星海空战》是其中的 3D 飞船射击游戏。",
        "实机片段展示了机体与武器选择。进入空战后，可以看到飞船在导弹接近时改变航向、开启护盾并还击。"
      ]
    ]
  },
  {
    "id": "fruit",
    "relatedNotes": ["feedback"],
    "group": 1,
    "image": "fruit-shadow-duel.jpg",
    "video": "fruit-shadow-duel.mp4",
    "tech": "Unity",
    "title": [
      "Fruit Shadow Duel",
      "水果影武决"
    ],
    "type": [
      "Arcade party game",
      "机厅 · 派对对战"
    ],
    "dates": "2025.05–2025.07",
    "place": [
      "LiquidMeow Games · Hangzhou, China",
      "LiquidMeow Games · 杭州"
    ],
    "role": [
      "Game Development Engineer Intern",
      "游戏开发工程师实习生"
    ],
    "desc": [
      "Two players face off in a shared arena with a portal, a rotating blade and a button-operated flame trap.",
      "两名玩家在同一竞技场交手。传送门改变角色位置，旋转刀臂与按钮喷火机关会影响对局。"
    ],
    "body": [
      [
        "Fruit Shadow Duel was the party game in my three-title arcade internship portfolio. I developed its gameplay systems and program logic.",
        "The footage shows two players joining the arena for melee combat. A character crosses the arena through a portal. In a later sequence a player steps on a button, the flame trap activates and a hit is followed by a score change and respawn."
      ],
      [
        "《水果影武决》是我在 LiquidMeow Games 实习期间开发的三款机厅游戏中的派对游戏。我负责这款游戏的玩法系统与程序逻辑。",
        "实机中可以看到两名玩家加入同一场地展开近战，以及角色通过传送门抵达场地另一侧。后面的片段展示了踩下按钮、机关喷火、命中后比分变化与角色重生的过程。"
      ]
    ]
  },
  {
    "id": "zero",
    "group": 1,
    "image": "zero-g-shooter.jpg",
    "video": "zero-g-shooter.mp4",
    "tech": "Unity",
    "title": [
      "Zero-G Shooter",
      "失重射击"
    ],
    "type": [
      "Arcade roguelike",
      "机厅 · Roguelike 射击"
    ],
    "dates": "2025.05–2025.07",
    "place": [
      "LiquidMeow Games · Hangzhou, China",
      "LiquidMeow Games · 杭州"
    ],
    "role": [
      "Game Development Engineer Intern",
      "游戏开发工程师实习生"
    ],
    "desc": [
      "A multiplayer arcade roguelike. The reel follows resources from combat into the upgrade shop and back into play.",
      "一款机厅多人 Roguelike 射击游戏。实机片段展示了玩家在局内获取资源、购买升级和重返战斗的过程。"
    ],
    "body": [
      [
        "Zero-G Shooter was the multiplayer roguelike in my arcade portfolio. I developed the gameplay systems and program logic. The reel shows the combat and upgrade loop in action.",
        "The reel follows one run through combat, purchases and a shop refresh. The player closes the shop and resumes shooting with the updated status. The victory at the end of the reel comes from a different run."
      ],
      [
        "《失重射击》是三款机厅作品中的多人 Roguelike。我负责玩法系统与程序逻辑。实机录像展示了战斗和局内升级如何衔接。",
        "实机片段跟随同一局游戏中的战斗、购买与商店刷新。玩家关闭商店后，以更新后的状态继续射击；合集中最后的胜利画面来自另一局游戏。"
      ]
    ]
  },
  {
    "id": "siege",
    "relatedNotes": ["fmod-playback", "neutral-camps", "ui-system"],
    "diagram": ["cue-order.svg", "FMOD playback diagram", "FMOD 播放时序示意图"],
    "group": 1,
    "tech": "C++ · Lua · Bullet Physics · FMOD · JSON",
    "title": [
      "Siegebreaker: Warlords",
      "Siegebreaker: Warlords"
    ],
    "type": [
      "PvE hero RTS / custom game engine",
      "PvE 英雄即时战略 / 自研游戏引擎"
    ],
    "dates": "2025.09–2026.04",
    "place": [
      "Redmond, Washington",
      "美国华盛顿州雷德蒙德"
    ],
    "role": [
      "Gameplay Programmer & Game Designer / Audio & UI Engineer",
      "玩法程序与游戏设计／音频与 UI 开发"
    ],
    "desc": [
      "I built 10+ gameplay object types, four Lua gameplay systems, and UI and positional audio for a PvE hero RTS.",
      "为 PvE 英雄即时战略游戏实现了 10 种以上的玩法对象、四套 Lua 玩法系统，以及 UI 和 3D 空间音频。"
    ],
    "body": [
      [
        "I co-developed a modular C++ 3D engine with Bullet physics and Lua scripting. For the game, I implemented 10+ gameplay object types and four Lua systems for aggro, neutral camps, difficulty and bonuses. I designed attack abilities and neutral camps and tuned the game balance.",
        "I built a UI manager and reusable components with layouts defined in JSON. For example, I configured the credits screen and its return button. For 3D positional audio, I used FMOD’s asynchronous loading API and sequenced playback so that cues played in the intended order once their assets were ready. I pooled unused audio resources for reuse across scene changes."
      ],
      [
        "我与团队共同开发了集成 Bullet 物理和 Lua 脚本的模块化 C++ 3D 引擎。在游戏中，我实现了 10 种以上的玩法对象，以及管理仇恨、中立营地、难度和加成的四套 Lua 系统。我还设计了攻击技能与中立营地，并调整游戏平衡。",
        "我编写了 UI 管理器和可复用的组件，用 JSON 定义界面布局，其中包括制作名单页面和返回主菜单的按钮。3D 空间音频使用 FMOD 的异步加载接口，我实现了播放顺序控制，待音频就绪后按预定顺序播放，并将闲置音频资源放入池中，供其他场景复用。"
      ]
    ]
  },
  {
    "id": "switch",
    "relatedNotes": ["state-machine"],
    "diagram": ["dash.svg", "State transition diagram", "状态切换示意图"],
    "group": 1,
    "tech": "Unity · C# · C++ · Nintendo Switch",
    "title": [
      "Nintendo Switch Game Development",
      "Nintendo Switch 游戏开发"
    ],
    "type": [
      "Console games / hardware validation",
      "主机游戏 / 实机验证"
    ],
    "dates": "2026.01–2026.04",
    "place": [
      "Redmond, Washington",
      "美国华盛顿州雷德蒙德"
    ],
    "role": [
      "Tech Lead / Independent Developer",
      "技术负责人／独立开发者"
    ],
    "desc": [
      "I led gameplay programming for a third-person roguelike shooter and built four C++ demos to validate Switch hardware features.",
      "主导第三人称 Roguelike 射击游戏的玩法编程，并编写四个 C++ 演示程序验证 Switch 实机功能。"
    ],
    "body": [
      [
        "I led gameplay programming for our third-person shooter, building the combat, enemy spawning and object cleanup systems.",
        "I adapted the character state machine I built during my LiquidMeow Games internship for our Switch game. I wrote the registration and transition logic, then moved the module from the enemy code into the shared layer without changing those rules. I reused it for characters and projectiles. A teammate used it for the pause and settings menus.",
        "On Switch hardware, I fixed occasional drops to 5–10 FPS by adjusting a Unity setting.",
        "I also developed two Unity games, a sumo game with controller support for up to four local players and a pachinko-style arcade game. I built four C++ demos to validate audio, touch input, joystick input and gyroscope functionality on the console."
      ],
      [
        "我主导第三人称射击游戏的玩法编程，负责战斗、敌人生成与对象清理。",
        "在 LiquidMeow Games 实习时，我为街机游戏开发了角色状态机。在 Switch 项目中，我独立实现了状态注册和切换逻辑。把模块从敌人系统移到共享层时，这些规则一行也没改。我把它复用于角色和投射物，队友用同一套代码接入了暂停和设置菜单。",
        "Switch 实机上偶尔会掉到 5–10 FPS，我通过调整一项 Unity 设置修复了这个问题。",
        "我还用 Unity 开发了支持最多四人同机手柄对战的相扑游戏，以及一款弹珠街机游戏。此外，我编写了四个 C++ 演示程序，在主机上验证音频、触摸、摇杆和陀螺仪功能。"
      ]
    ]
  },
  {
    "id": "engines",
    "group": 1,
    "tech": "C++ · OpenGL · ImGui · GLFW · FMOD",
    "title": [
      "Custom Game Engine Projects",
      "自研游戏引擎项目"
    ],
    "type": [
      "3D parkour / 2D rhythm",
      "3D 跑酷 / 2D 音游"
    ],
    "dates": "2024.09–2025.04",
    "place": [
      "Redmond, Washington",
      "美国华盛顿州雷德蒙德"
    ],
    "role": [
      "Gameplay / UI / Physics Programmer & Independent Developer",
      "玩法、UI、物理程序／独立开发者"
    ],
    "desc": [
      "I worked on gameplay, physics and UI for Traversal, a six-level first-person parkour game built with our custom 3D engine. I also built a separate 2D rhythm engine.",
      "我为团队自研 3D 引擎上的第一人称跑酷游戏《Traversal》开发了物理组件、关卡交互和游戏 UI，另独立开发了 2D 音游引擎。"
    ],
    "sections": [
      {
        "heading": ["Traversal · First-person parkour", "《Traversal》· 第一人称跑酷"],
        "body": [
          [
            "I co-developed a C++ and OpenGL engine with my team. We used it to build Traversal, a playable 3D game with two tutorials, three intermediate courses and one advanced course. Players sprint, jump, slide and run along walls to reach each exit.",
            "I helped design and tune both tutorials. To make the last jump in the first tutorial easier, I lowered the landing platform after the wall run and moved the key and exit to match. In the second, players jump out of a slide to cross gaps and chain jumps between platforms. I adjusted the obstacles and the key pickup along that route."
          ],
          [
            "我和团队用 C++ 和 OpenGL 开发了 3D 引擎，并用这套引擎制作了可从头玩到通关的第一人称跑酷游戏《Traversal》。全程共六关，包括两个教学关、三个中级关和一个高级关。玩家通过冲刺、跳跃、滑铲和沿墙跑抵达各关出口。",
            "我参与了两个教学关的设计与调校。第一关引导玩家从助跑跳过渡到沿墙跑。为了降低最后一跳的难度，我下调了落脚平台的高度，并相应调整了钥匙和出口的位置。第二关要求玩家滑铲起跳越过深坑，再连续跳上平台。我调整了这段路线上的障碍物和钥匙位置。"
          ]
        ]
      },
      {
        "heading": ["From collision to level transition", "从碰撞检测到开门切关"],
        "body": [
          [
            "I implemented rigid-body components and collision callbacks and worked on box and sphere collision detection. In Traversal, I used those callbacks to connect key pickups to locked exits. A pickup records the key ID on the player. The exit checks for the matching ID and triggers the next level only once, even if the player stays in contact with the door.",
            "I also worked on respawning after falls and built the in-game pause menu in ImGui. Players can use a keyboard or controller to review the controls, adjust music and sound effects separately, tune mouse and stick sensitivity, then resume the course."
          ],
          [
            "我编写了刚体组件和碰撞回调，参与盒体与球体的碰撞检测，并用回调实现了钥匙拾取和出口解锁。玩家碰到钥匙时，系统会记录钥匙编号。需要钥匙的出口会核对编号，匹配后只触发一次切关，避免玩家持续接触门时连续跳关。",
            "我还参与了坠落重生逻辑的开发，并用 ImGui 实现了游戏内的多级暂停菜单。玩家可以用键盘或手柄查看操作说明，分别调节音乐和音效音量，调整鼠标与摇杆灵敏度，再返回关卡继续挑战。"
          ]
        ],
        "relatedNotes": ["physics-system", "ui-system"]
      },
      {
        "heading": ["Independent 2D rhythm engine", "独立开发的 2D 音游引擎"],
        "body": [
          [
            "I also built a 2D rhythm engine in C++ with GLFW. My work covered event-driven gameplay, input timing and FMOD audio playback.",
            "The public prototype generates falling tiles across ten lanes without a soundtrack. Holding a lane key temporarily removes its collider. Releasing it restores the collider. The physics system broadcasts collision events, and the game deducts points on frames with contact."
          ],
          [
            "我还用 C++ 和 GLFW 独立开发了 2D 节奏游戏引擎，负责事件驱动的玩法、按键时机判定和 FMOD 音频播放。",
            "公开原型没有配乐，由程序在十条轨道上生成落块。按住对应按键会暂时移除该轨道的碰撞体，松开后恢复。物理系统广播碰撞事件，游戏在检测到碰撞的帧扣分。"
          ]
        ],
        "source": ["https://github.com/KeitherJinn/CS529F24/tree/565b4e0db6e262e53663c8b35575f90b4392aa97/FALL2024", "View the 2D prototype on GitHub", "在 GitHub 查看 2D 原型"]
      }
    ]
  },
  {
    "id": "local",
    "group": 2,
    "tech": "Java · C++ · HTML · CSS · JavaScript · Android · Win32",
    "title": [
      "Local LLM Deployment & AI-Assisted Development | Java, C++, HTML, CSS, JavaScript",
      "本地大语言模型部署与 AI 辅助开发 | Java, C++, HTML, CSS, JavaScript"
    ],
    "type": [
      "Independent software project",
      "独立软件项目"
    ],
    "dates": "2026.09 –",
    "place": [
      "Detroit, Michigan",
      "美国密歇根州底特律"
    ],
    "role": [
      "Independent Developer",
      "独立开发者"
    ],
    "desc": [
      "I evaluated four local language models and used AI assistance to build two Android apps, a Win32 dice roller and this bilingual portfolio.",
      "我评估了四个本地大语言模型，并在 AI 辅助下开发了两个 Android 应用、一个 Win32 掷骰器和这个双语作品集网站。"
    ],
    "body": [
      [
        "I deployed four language models locally and developed a rubric to compare their coding ability, writing quality and efficiency. With AI assistance I built two Android apps in Java, a media player and a dice roller, and a desktop dice roller in C++ for Win32. The desktop app saves roll history to CSV.",
        "For the Android media player, I directed and reviewed AI-assisted fixes to “play next” behavior using a temporary playlist. I added duplicate detection and storage-use tracking. Cleanup checks references across playlists and playback queues, and asks the user to confirm before deleting unused audio.",
        "I also built and deployed this responsive portfolio with HTML, CSS and JavaScript using AI assistance. It showcases footage from the three shipped arcade games and supports bilingual project search and filtering. It opens in Chinese for browsers whose preferred language is Chinese, defaults to English otherwise and remembers a visitor’s manual selection."
      ],
      [
        "我在本地部署了四个大语言模型，并制定评分标准，比较它们的编程能力、写作质量和效率。在 AI 辅助下，我用 Java 开发了 Android 媒体播放器和掷骰器，又用 C++ 开发了 Win32 桌面掷骰器。桌面版可将投掷历史保存为 CSV。",
        "在 Android 媒体播放器中，我指导并审查了 AI 辅助的修复，通过临时播放列表处理“下一首播放”的模式切换。我还加入了重复检测与存储用量统计。清理功能会核对各播放列表与播放队列对文件的引用，用户确认后才删除闲置音频。",
        "我也在 AI 辅助下，用 HTML、CSS 和 JavaScript 开发并部署了这个响应式作品集网站。网站展示三款已上线机厅游戏的实机视频，支持中英文项目搜索与筛选。浏览器首选中文时显示中文，其余情况默认英文，并记住访客手动选择的语言。"
      ]
    ]
  },
  {
    "id": "planning",
    "group": 2,
    "tech": "Unity",
    "title": [
      "Autonomous Vehicle Path-Planning Simulation",
      "无人车路径规划仿真"
    ],
    "type": [
      "Independent software project",
      "独立软件项目"
    ],
    "dates": "2023.12–2024.05",
    "place": [
      "Xi’an, China",
      "中国西安"
    ],
    "role": [
      "Independent Developer",
      "独立开发者"
    ],
    "desc": [
      "A Unity simulator for testing path planners with 50+ possible routes and 20+ dynamic obstacles under limited environmental information.",
      "用 Unity 搭建信息受限的路径规划测试环境，包含 50 条以上可选路线和 20 个以上动态障碍物。"
    ],
    "body": [
      [
        "I independently built a Unity simulation to evaluate autonomous vehicle path-planning algorithms with limited environmental information. I created a road network with 50+ possible routes and 20+ dynamic obstacles.",
        "The simulator keeps map data hidden from external planning algorithms. This lets a planner run in the simulated environment without advance access to its full road layout."
      ],
      [
        "我独立开发了 Unity 无人车仿真系统，用于评估算法在环境信息受限时的路径规划表现，并搭建了包含 50 条以上可选路线和 20 个以上动态障碍物的路网。",
        "仿真器对外部规划算法隐藏地图数据。规划程序可以在仿真环境里运行，但无法预先读取完整的道路布局。"
      ]
    ]
  }
];
const notes = [
  {
    "id": "unity-scene-tools",
    "title": [
      "What took 0.25 seconds in a Unity scene editor?",
      "Unity 场景编辑器里的 0.25 秒，量的是什么？"
    ],
    "topic": [
      "Unity / LLM tools",
      "Unity / 大语言模型工具"
    ],
    "body": [
      [
        [
          "Give the request a concrete result",
          "During my research internship at Tencent, I adapted an open-source integration between a language model and Unity. The editor let someone name an existing prefab, specify how many copies they wanted and set bounds for placement. A request such as “place twelve crates inside this rectangle” gives us a useful example. The expected result has a count, an asset and an area that we can check in the scene."
        ],
        [
          "Connect the model to the scene",
          "I exposed the scene hierarchy and added tools for instantiating prefabs and changing their transforms. The hierarchy gave the model context about the scene it was editing. The tools gave it specific operations to request. If a result looks wrong, inspecting the chosen prefab and the placement request is a practical first step before changing the prompt."
        ],
        [
          "Time the object-creation step",
          "The object-creation interface generated more than 100 scene objects within 0.25 seconds. That measurement covers the Unity operation. For an end-to-end benchmark I would take three timestamps, when the user submits the text, when Unity receives the creation request and when the objects exist in the hierarchy. Those intervals would show how much time the request took before Unity began and how long the edit itself ran."
        ],
        [
          "Check placement independently of speed",
          "For the crate example, I would start with an empty marked area and use a prefab whose pivot is visibly off-center. After requesting twelve crates, count the new objects and inspect the ones nearest the boundary. A crate’s pivot can lie inside the rectangle while its mesh extends beyond it. Establishing which meaning the user intended makes the result easier to evaluate, even when every object was created on time."
        ]
      ],
      [
        [
          "让一句话变成可检查的结果",
          "在腾讯做研究实习时，我改进了一套连接大语言模型与 Unity 的开源工具，让使用者可以指定已有的预制体、数量和摆放范围。以“在这块矩形区域内放十二个箱子”为例，编辑完成后有三件事可以直接检查：用了哪种箱子、放了几个、是否都在指定区域内。"
        ],
        [
          "把模型接到场景上",
          "我向模型开放了场景层级信息，并接入实例化预制体和修改物体变换的工具。前者让模型了解正在编辑的场景，后者提供可执行的操作。诊断一次摆放错误时，可以先看传给工具的预制体和位置参数，再判断问题出在语言理解还是编辑器执行。"
        ],
        [
          "给耗时标出起止点",
          "这个项目里，物体创建接口能在 0.25 秒内生成 100 多个场景物体，计时对应 Unity 执行创建的这一步。要回答“从输入到完成共需多久”，我会再记三个时刻：提交文本、Unity 收到创建请求、对象出现在层级中。这样可以分别读出创建之前的等待时间和编辑器实际执行的时间。"
        ],
        [
          "单独检查摆放结果",
          "以上面的箱子为例，可以清空标记区域，选一个轴心明显偏离中心的预制体，再请求放入十二个。先数新增对象，再看最靠边的箱子。轴心可能落在矩形内，而模型已有一部分越界。先明确使用者要求“轴心在区域内”还是“整个箱子在区域内”，才能判断这次编辑是否符合预期。"
        ]
      ]
    ]
  },
  {
    "id": "robotics-deployment",
    "title": [
      "What made a robot task finish sooner?",
      "机器人任务耗时缩短，怎样核实原因？"
    ],
    "topic": [
      "Robotics / Deployment validation",
      "机器人 / 部署验证"
    ],
    "body": [
      [
        [
          "Follow one task through deployment",
          "At VisionNav Robotics I worked on factory deployments of autonomous forklifts and tuggers. I observed navigation and scheduling on site, proposed improvements to the R&D engineers and validated successive updates. A task completion time includes more than the drive. Two tasks can travel the same route and finish at different times because one vehicle waits longer before it moves."
        ],
        [
          "Choose a comparison you can explain",
          "For a simple comparison, suppose two runs take 120 and 90 seconds. The second finishes 25% sooner. To decide what changed, I would use the same start and finish events for both runs, then compare the time spent waiting and the time spent moving. If all 30 seconds came out of the wait, the arithmetic supports a shorter task. It gives no evidence that the vehicle drove faster. These numbers are illustrative."
        ],
        [
          "Report the scope of the result",
          "During deployment, task execution times fell by 25–65% across the cases reported in my work. My contribution was to connect what people saw on the floor with an engineering change that R&D could evaluate, then test its effect on site. The range describes those deployment results. Converting it into a fleet-wide average would require the underlying runs and a consistent way to weight them."
        ],
        [
          "Include the operator’s part of the task",
          "I also coordinated U.S. operations and maintenance staff with engineering teams in China. Storage-location updates and recovery from a fault were cases where the operator’s understanding of the system mattered. For a handoff, I would record what the operator had just done, what the interface showed next and what outcome they expected. The next person can then distinguish a confusing workflow from a repeatable change in robot behavior."
        ]
      ],
      [
        [
          "把任务从头看到尾",
          "在 VisionNav Robotics，我参与了无人叉车和牵引车的工厂部署。我的工作是现场观察导航和调度，向研发工程师提出改进，并逐轮验证更新。任务耗时包含行驶之外的环节。即便两次运行走同一条路线，只要其中一次在出发前多等了一会，最终的完成时间就会不同。"
        ],
        [
          "让前后两次运行可比",
          "举个便于复算的例子：两次运行分别耗时 120 秒和 90 秒，后一次缩短了 25%。要弄清变化发生在哪里，我会先统一起止事件，再拆开等待与移动时间。如果省下的 30 秒全部来自等待，就应把结果描述为任务更早完成。仅凭这两次总时长，无法判断车辆是否开得更快。这里的数字是算例。"
        ],
        [
          "说明 25%–65% 的适用范围",
          "在我参与的现场部署中，相关任务的执行耗时缩短了 25%–65%。我的贡献是把一线观察整理成研发可评估的改进建议，在后续更新中现场复测。这个区间描述的是当时所涉及任务的结果。若要算成全车队的平均提升，还需要各次运行记录，并确定不同任务的权重。"
        ],
        [
          "把操作员看到的情况也写进去",
          "我也负责协调美国现场运营、维护人员与中国工程团队。处理库位更新或故障恢复时，操作员对界面的理解会影响执行过程。做交接时，可以记下操作员刚完成哪一步、界面接着显示了什么、他原本预期看到什么。接手的人据此能区分流程理解上的偏差，以及可以重复观察到的车辆行为变化。"
        ]
      ]
    ]
  },
  {
    "id": "fmod-playback",
    "linkLabel": ["Try FMOD cue ordering", "试试 FMOD 播放时序"],
    "title": [
      "Two sounds load out of order. Which plays first?",
      "两个音效的加载顺序颠倒了，先播哪一个？"
    ],
    "topic": [
      "Game audio / Asynchronous loading",
      "游戏音频 / 异步加载"
    ],
    "body": [
      [
        [
          "Readiness and playback order",
          "For Siegebreaker: Warlords I implemented 3D positional audio using FMOD’s asynchronous loading API and worked on sequencing playback. Imagine an ability with two cues, a wind-up followed by a release. The shorter release asset could finish loading first. The audio system needs to know both whether each cue can play and which cue the game expects next. Those are separate pieces of information."
        ],
        [
          "Keep a request until its sound is ready",
          "The engine can receive a play request while FMOD is still opening the sound. I deferred playback until loading finished. The engine checks readiness during updates, which allows it to keep the request pending while other game work continues. For cues with a defined order, the sequencing logic preserves that order even when readiness arrives at different times. Independent effects can have different ordering requirements."
        ],
        [
          "Separate the asset from the emitter",
          "The audio system updates a sound’s 3D position from the emitting object’s world transform. I also pooled unused audio resources for reuse across scene changes. That makes a useful distinction when reviewing the system. The next scene can reuse a sound resource, while a new playback still needs the position of the object emitting it in that scene."
        ],
        [
          "One check for timing, another for space",
          "For a timing check, I would deliberately make the second cue ready first and record when each cue becomes ready and starts playing. For a spatial check, I would reuse one sound in a fresh scene with its emitter on the other side of a stationary listener. The first check reveals a reversed sequence. The second reveals a resource that plays on time but still sounds as though it belongs to the previous scene."
        ]
      ],
      [
        [
          "加载完成和该轮到谁播放",
          "在《Siegebreaker: Warlords》中，我用 FMOD 的异步加载接口实现了 3D 空间音频，并处理了播放顺序。设想一个技能有蓄力音和释放音，后者较短，可能先完成加载。音频系统既要知道资源是否已准备好，也要知道游戏此刻期望先听到哪一个音效。这两件事需要分别记录。"
        ],
        [
          "让播放请求等到资源就绪",
          "引擎收到播放请求时，FMOD 可能仍在打开音频资源。我让播放等待加载完成。引擎在更新时检查资源状态，等待期间仍可以处理其他游戏逻辑。对于有明确先后关系的音效，再由顺序控制逻辑维持预定次序。彼此独立的环境声或效果音则可以有各自的播放规则。"
        ],
        [
          "区分可复用的资源与这一次的声源",
          "音频系统从发声对象的世界变换中取得 3D 位置。我还将闲置的音频资源放入池中，供切换后的场景复用。检查这段逻辑时要分清楚：下一个场景可以沿用同一份音频资源，但新的这次播放仍然需要使用当前场景里发声对象的位置。"
        ],
        [
          "分别检查时序和空间位置",
          "检查时序时，可以刻意让第二个音效先就绪，分别记录两个音效完成加载和开始播放的时刻。检查空间位置时，则可以在新场景复用同一音效，保持听者不动，把声源放到另一侧。前一种检查能发现顺序颠倒，后一种能发现音效虽然按时响起，听上去却还停在上一个场景的位置。"
        ]
      ]
    ]
  },
  {
    "id": "state-machine",
    "linkLabel": ["Explore the state machine", "查看状态机演进与演示"],
    "evolution": [
      {
        "period": "2025",
        "title": ["LiquidMeow Games", "LiquidMeow Games 实习"],
        "text": ["During my internship, I built a state machine for the characters in our arcade games.", "我为街机游戏开发了角色状态机，管理角色在不同行为之间的切换。"]
      },
      {
        "period": "2026",
        "title": ["Nintendo Switch", "Nintendo Switch 项目"],
        "text": ["I moved my state machine out of the enemy module into shared code. Characters and projectiles now supplied their own actions to the same transition logic.", "我把自己实现的状态机从敌人模块移到共享层，角色和投射物各自定义动作，共用同一套切换规则。"]
      },
      {
        "period": "2026",
        "title": ["Menu navigation", "队友复用于菜单"],
        "text": ["A teammate used the same state machine for menus. Each screen, including pause and settings, became a state.", "队友用这套状态机管理菜单，把暂停、设置等界面分别注册为状态。"]
      }
    ],
    "title": [
      "What happens when a dash is requested twice?",
      "连续两次请求冲刺，状态机该怎么做？"
    ],
    "topic": [
      "Game programming / State machines",
      "游戏程序 / 状态机"
    ],
    "body": [
      [
        [
          "What a dash and a pause menu share",
          "A dash changes the player’s velocity. Opening a menu changes the active screen. I kept those actions in the individual states and gave the Switch game one shared way to move between them.\n\nEach system registers its own states using enum keys. The code I wrote looks up the destination first. For a valid change, it exits the current state, sets the new one and runs its entry action. That let my teammate define menu behavior without writing another transition system."
        ],
        [
          "Entering a dash has a cost",
          "The player dash in the team project applies an impulse, starts a timer and grants temporary invulnerability on entry. If a held input asked for that same state each frame, a fresh entry could reset the timer and repeatedly apply the impulse. The transition logic I wrote recognizes an already-active state and leaves it running. On exit, the dash restores vulnerability and clears movement velocity."
        ],
        [
          "A bad key should leave the actor intact",
          "Registration rejects a null state and detects duplicate keys. A transition also checks that the destination exists before calling the old state’s exit action. The ordering matters for the dash example. If a request for a valid but unregistered key caused the dash to exit first, its cleanup would change the character even though the transition could never finish."
        ],
        [
          "Check the transition in the demo",
          "Select “Dash again” while the first dash is active. The impulse count stays at one. Try “Unknown key” and the player keeps temporary protection. Select “Expire timer” to return to idle, then start another dash. Only that new dash brings the count to two."
        ]
      ],
      [
        [
          "冲刺和暂停菜单共用了什么？",
          "冲刺会改变角色速度，打开菜单会切换当前界面。我把这些动作留在各自的状态中，在 Switch 项目里独立实现了一套通用的状态切换逻辑。\n\n每个系统用自己的枚举值注册状态。切换时，先查找目标状态。确认可以切换后，再退出当前状态、设置新状态，最后执行进入动作。队友只需定义各个菜单界面的行为，就能沿用这套切换流程。"
        ],
        [
          "进入冲刺时会发生什么",
          "团队项目中的玩家冲刺在进入时施加冲量、启动计时器，并暂时让角色免受伤害。假如持续按键导致每一帧都请求冲刺，反复执行进入动作可能会重置计时并重复施加冲量。我实现的切换逻辑发现目标状态已经在运行，就保留当前进度。退出冲刺时，角色恢复可受伤状态，移动速度清零。"
        ],
        [
          "先找到下一个状态，再退出当前状态",
          "注册阶段会检查空状态和重复键。切换时要先确认目标存在，再退出原状态。以冲刺为例，如果请求了一个尚未注册的状态，却先清除了冲刺的速度和免伤标记，切换即使失败，角色也已经被改变。把查找放在前面，就能在原状态仍完好时发现配置错误。"
        ],
        [
          "在演示里检查切换顺序",
          "冲刺期间点「再次冲刺」，累计冲量次数仍为 1。再点「未注册状态」，角色依然免伤。点「计时结束」回到待机，然后点「下次冲刺」，这时累计冲量次数才会变成 2。"
        ]
      ]
    ]
  },
  {
    "id": "neutral-camps",
    "linkLabel": ["Test camp aggro", "测试营地仇恨"],
    "title": [
      "Who does a neutral camp fight?",
      "中立营地到底该打谁？"
    ],
    "topic": [
      "RTS programming / Aggro",
      "即时战略 / 仇恨与营地"
    ],
    "body": [
      [
        [
          "One hit can change the whole camp",
          "In Siegebreaker: Warlords I worked on Lua systems for aggro and neutral camps. A camp can be attacked by either side. If one defender changes sides while its neighbor continues chasing a target from an earlier encounter, the camp response becomes hard for a player to read. The camp manager gives surviving members a common faction to focus on. Individual units still need a valid target from that faction."
        ],
        [
          "Damage received determines the focus",
          "When a member takes damage from a known faction, the camp adds that damage to the faction’s total. Picture player units dealing 12 damage followed by enemy units dealing 8. The player side still leads. Another 7 damage from the enemy would move the focus to that side. These numbers illustrate the comparison. A tie goes to the enemy faction. Each valid hit restarts the 20-second aggro window. Surviving members drop their targets and paths so they can respond to the new decision."
        ],
        [
          "Forgetting is part of targeting",
          "When the aggro period expires, the camp clears the accumulated damage and its focus. It also clears member targets and navigation state. Otherwise a defender could keep following a route toward the old opponent after the camp has already returned to neutral. Starting the next encounter with clean totals lets a new attacker establish a fresh response."
        ],
        [
          "The reward answers a different question",
          "The camp resolves a clear once, when its last defender falls. I use the last valid hit to determine who cleared it. If the player lands that hit, the game grants the bonus pack. An enemy clear triggers a notification. To test the distinction, let the enemy deal most of the damage and the player finish the camp. One more update should leave the player with exactly one bonus pack."
        ]
      ],
      [
        [
          "阵营由营地统一决定",
          "在《Siegebreaker: Warlords》中，我负责的 Lua 系统包括仇恨和中立营地管理。交战双方都能攻击营地。如果一个守卫转身应战，相邻守卫却沿着旧路径追赶上一次遭遇的对手，玩家很难判断自己拉到了谁的仇恨。营地统一指定存活守卫应关注的阵营，具体单位仍需要从该阵营找到可攻击目标。"
        ],
        [
          "把一次交火算给整个营地",
          "营地成员受到可识别阵营的伤害时，管理器会把伤害累加到对应阵营。举例来说，玩家阵营先造成 12 点，敌方再造成 8 点，营地仍优先对付玩家。如果敌方再打出 7 点，累计伤害变为 15 点，优先阵营就会改变。这组数字用于说明计算规则。双方伤害相同时，守卫优先对付敌方。每次有效命中都会重新开始 20 秒的仇恨计时。存活成员清空目标和路径，按新的决定重新寻路。"
        ],
        [
          "脱战也要处理寻路状态",
          "仇恨时间到期后，营地清空累计伤害和优先阵营，同时清理成员的目标与寻路状态。如果只重置阵营，一个守卫可能在营地恢复中立后仍沿旧路径移动。清空旧账后，下一场遭遇就由新一轮伤害重新决定仇恨。"
        ],
        [
          "仇恨目标和奖励归属分别计算",
          "最后一名守卫倒下时，我用最后一次有效命中判定清营方。玩家清营就发放加成，敌方清营则显示提示。可以让敌方造成大部分伤害，玩家完成最后一击，再多推进一帧。此时玩家应当恰好拿到一份加成，后续更新也不会重复发放。"
        ]
      ]
    ]
  },
  {
    "id": "ui-system",
    "linkLabel": ["Explore UI navigation", "查看 UI 演进与演示"],
    "evolution": [
      {
        "period": "2024–2025",
        "title": ["Traversal · Custom 3D engine", "《Traversal》· 自研 3D 引擎"],
        "text": ["I built the pause menu in ImGui. Players could use a controller to open settings, adjust stick sensitivity and return to the course.", "我用 ImGui 实现了多级暂停菜单。玩家可以用手柄进入设置，调整摇杆灵敏度，再返回跑酷关卡。"]
      },
      {
        "period": "2025",
        "title": ["LiquidMeow Games", "LiquidMeow Games 实习"],
        "text": ["I drew on that menu design when building ship customization and the upgrade shop for Unity arcade games.", "我把引擎项目中设计菜单的经验用于 Unity 街机游戏的飞船配置和升级商店。"]
      },
      {
        "period": "2025–2026",
        "title": ["Siegebreaker: Warlords", "Siegebreaker: Warlords"],
        "text": ["I built reusable UI components for our RTS and defined the layout and focus links in JSON.", "我为团队的即时战略游戏开发了可复用的 UI 组件，用 JSON 配置布局与焦点移动路径。"]
      }
    ],
    "title": [
      "Three upgrade cards and a single focus",
      "三张升级卡，焦点该落在哪一张？"
    ],
    "topic": [
      "Engine programming / UI",
      "引擎开发 / UI"
    ],
    "body": [
      [
        [
          "Which card will the player confirm?",
          "In the arcade shop, players needed to see which upgrade they were about to buy. In Siegebreaker, I worked on the UI manager and reusable controls. Our layouts store the starting focus and each button’s directional links in JSON. I recreated the team’s three-card upgrade menu above so you can test those links."
        ],
        [
          "The middle card knows its neighbors",
          "In the upgrade layout, the middle card is marked as initially focused. Its left and right neighbors are named explicitly, and the leftmost card points right to the middle one. The card’s presentation includes a textbox, geometry and separate focused and unfocused sprite states. The layout can describe three different card positions while the buttons share the same interaction model."
        ],
        [
          "Moving a card may change the expected route",
          "Explicit navigation makes a three-card row predictable. It also means that moving a card in the layout does not automatically update its navigation links. Imagine swapping the first and second cards visually while leaving their links untouched. Pressing right could select an item that now sits to the left. Both the visual order and the focus graph belong in a layout review."
        ],
        [
          "Check the highlight against the selection",
          "In the demo, start on B, move left to A, then right twice to C. Select “Confirm” and check that the result matches the highlighted card. Select “Reopen” and the focus returns to B. This last step catches menus that keep a selection from the previous visit."
        ]
      ],
      [
        [
          "按下确认，玩家会选中哪张卡？",
          "在街机游戏的商店里，玩家需要看清即将购买的升级项。开发 Siegebreaker 时，我负责编写 UI 管理器和可复用组件。团队用 JSON 布局记录默认焦点与按钮的方向链接。我在上方复现了团队的三卡升级菜单，可以直接测试这些链接。"
        ],
        [
          "中间那张卡有两个邻居",
          "在升级布局中，中间卡被设为初始焦点，并明确指定了左右相邻的按钮；最左侧卡的右邻居则是中间卡。卡片还带有文本、几何形状和选中／未选中两种显示状态。三张卡的位置各不相同，但都能使用同一套按钮交互。"
        ],
        [
          "挪动卡片也可能改变方向键的含义",
          "显式指定邻居，能让这组三卡菜单的焦点移动变得可预测。它也带来一项维护工作：移动卡片坐标不会自动修改邻接关系。假设在画面中对调第一张和第二张卡，但保留原有方向链接，按右就可能跳到视觉上靠左的选项。评审布局时，需要一起检查画面次序和焦点路径。"
        ],
        [
          "核对高亮与确认结果",
          "在演示中从 B 卡开始，向左移到 A，再向右两次到 C。点「确认」，核对结果是否与高亮的卡片一致。再点「重新打开」，焦点应回到 B。这一步能检查菜单是否错误地保留了上次的选择。"
        ]
      ]
    ]
  },
  {
    "id": "physics-system",
    "linkLabel": ["Try the collision test", "试试碰撞检测"],
    "title": [
      "Does the sphere actually touch the box?",
      "球体真的碰到盒子了吗？"
    ],
    "topic": [
      "Engine programming / Collision detection",
      "引擎开发 / 碰撞检测"
    ],
    "body": [
      [
        [
          "Choose a question for each pair of shapes",
          "I worked on collision detection and wrote rigid-body components and collision callbacks for the C++ engine behind our parkour game Traversal. The interactive example isolates the geometry behind our team’s sphere–box test. The geometry question depends on the shape pair. For two spheres, compare the squared distance between centers to the square of the sum of their radii. For two axis-aligned boxes, look for overlapping intervals on all three axes. A sphere meeting a box needs a different check, especially near a corner."
        ],
        [
          "Find the closest point on the box",
          "For a sphere against an axis-aligned box, clamp each coordinate of the sphere center to the corresponding interval of the box. The resulting point is the closest point of the box to the center. The team engine compares the squared distance to that point with the squared sphere radius. Equality counts as contact in this check. There is no need to take a square root for the comparison."
        ],
        [
          "A numerical corner case",
          "Consider a box spanning −1 to 1 on every axis and a sphere centered at (1.3, 1.4, 0). The closest point is (1, 1, 0). The squared distance is 0.3² + 0.4² = 0.25, so a radius of 0.5 just touches the box. A radius of 0.45 misses, even though the bounding boxes overlap along all three axes. This is a useful constructed example for verifying a corner case."
        ],
        [
          "What the contact result tells gameplay",
          "The team engine also handles a rotated box by expressing the sphere center along the box’s local axes, clamping there and transforming the closest point back to world space. An overlap result alone leaves other decisions open. If the sphere center lies inside the box, the closest-point distance is zero. Pushing it back out would require a separate choice of face and direction. Those response rules deserve their own checks."
        ]
      ],
      [
        [
          "按形状组合选择检测方法",
          "在跑酷游戏《Traversal》使用的自研 C++ 3D 引擎中，我参与了碰撞检测的开发，编写了刚体组件与碰撞回调。上面的独立演示复现了团队球盒检测中的几何计算。两个球体可以比较球心距离的平方与半径和的平方；两个轴对齐盒则需要检查三个轴上的区间是否都重叠。球体碰到盒角时，如果照搬盒体之间的判定，就可能把擦过误判为命中。"
        ],
        [
          "先找到盒子上距离球心最近的点",
          "检测球与轴对齐盒时，可以逐轴把球心坐标限制在盒体的取值范围内，得到盒子上距离球心最近的点。团队引擎随后比较距离平方与半径平方，二者相等时也计为接触。这里仅需比较大小，可以省去开平方。"
        ],
        [
          "用一个盒角例子验算",
          "假设盒子的三个坐标范围都是 −1 到 1，球心位于 (1.3, 1.4, 0)。最近点是 (1, 1, 0)，距离平方为 0.3² + 0.4² = 0.25。半径为 0.5 的球恰好接触；半径缩到 0.45 时就会错过，尽管两者的包围盒在三个轴上仍然重叠。这是一组可用来复核盒角判定的示例数据。"
        ],
        [
          "接触结果还不能决定怎样推出去",
          "对于旋转盒，团队引擎先把球心投影到盒子的局部坐标轴上，在局部空间求最近点，再将结果转回世界坐标。检测成立之后，还有独立的响应问题：如果球心已经在盒子内部，最近点距离就是零。要把球推出去，仍需决定从哪一个面、沿哪个方向推出。这类响应规则要另外验证。"
        ]
      ]
    ]
  },
  {
    "id": "feedback",
    "linkLabel": ["Replay the flame trap", "回放喷火机关"],
    "title": [
      "Reading an arcade trap in four beats",
      "从四个瞬间读懂一个机厅机关"
    ],
    "topic": [
      "Gameplay / Interaction feedback",
      "游戏玩法 / 交互反馈"
    ],
    "body": [
      [
        [
          "Start before the fire appears",
          "Fruit Shadow Duel is one of the arcade games I programmed at LiquidMeow Games. Near the end of its section in the reel, the flame trap is initially quiet. A player approaches a button and steps on it, then the flame extends. Those first moments matter. When the player can see the quiet trap and the button together, they have a chance to connect their own movement to the change in the arena."
        ],
        [
          "Stay for the return to play",
          "The sequence follows one complete event. A character touches the flame, the burn effect appears, the score drops and the character respawns elsewhere and moves again. I read it in four beats: the arena before contact, the button press, the hazard reaching the character, and the resulting change to score and position. Ending on the flame effect would leave the cost of the mistake ambiguous."
        ],
        [
          "Compare a portal with a flame",
          "Earlier in the same reel, a character enters the portal at the upper right and emerges from the lower-left exit. Position carries much of the meaning in that case. In the flame sequence, the score provides an extra channel of feedback. A third example is the rotating blade. It is already moving when the character approaches, so the moment to watch is entry into its reach, followed by the score dropping from one to zero."
        ],
        [
          "Pick evidence a viewer can distinguish",
          "For a capture review, I would label the input, the visible response and the change to player state, then look for a shot that shows all three. One clip in the reel shows a wall moving after a button changes color, with a shielded character nearby. It supports the button-to-wall connection. Establishing whether the shield absorbs wall damage would require another capture where that interaction can be isolated."
        ]
      ],
      [
        [
          "先看火焰尚未出现的时候",
          "《水果影武决》是我在 LiquidMeow Games 负责玩法程序的机厅游戏之一。实机合集的水果段接近尾声时，场上的喷火机关还处于静止状态。角色靠近并踩下按钮，随后火焰展开。观众先看到未启动的机关和按钮，才有机会把玩家的移动与场地变化联系起来。"
        ],
        [
          "再看玩家何时重新获得控制",
          "这段画面保留了一次完整事件：角色接触火焰，出现烧灼反馈，分数下降，角色在另一位置重生并重新移动。我会分四个瞬间去读：触发前的场地、踩按钮、危险范围命中角色、分数和位置发生变化。如果在火焰特效处停住，玩家这次失误付出的代价就交代不清。"
        ],
        [
          "把传送门和刀臂放在一起看",
          "在同一合集较早的片段中，角色进入右上方传送门，从左下方出口离开，位置变化已经交代了主要结果。喷火机关还需要分数变化帮助解释后果。另一个例子是旋转刀臂：刀臂在角色靠近前就已转动，观察重点变成角色何时进入危险范围，以及命中后分数如何从 1 变为 0。"
        ],
        [
          "哪些结论需要补拍",
          "复核机关展示时，可以先写下输入、可见反馈和玩家状态变化，再看这三项有没有在同一段画面中出现。合集中另一个片段拍到了按钮变色后墙体移动，旁边的角色带着护盾。这能说明按钮与墙体有关。若要说明护盾能否抵消墙体伤害，还需要补一段能单独观察这一交互的画面。"
        ]
      ]
    ]
  },
  {
    "id": "cleanup",
    "title": [
      "When can the player delete a local track?",
      "什么时候可以清理本地曲目？"
    ],
    "topic": [
      "Android / Data integrity",
      "Android / 数据一致性"
    ],
    "body": [
      [
        [
          "One file can still be in use elsewhere",
          "In my Android media player, two playlists can point to the same audio file. There may also be a copy of its reference in the active queue, the saved queue used to resume playback, or a pending undo. If a listener removes a song from a playlist and then taps “clean up,” the storage decision has to account for each place that can still ask to play or restore that track."
        ],
        [
          "Build the set of protected files",
          "The player collects canonical file paths from its playlist catalog, the live queue, the persisted queue and pending undo operations. It scans files directly inside the app’s own music folder and counts both the candidate files and their total size. Two entries that refer to the same file should protect the same path, even if the user sees different playlist entries on screen."
        ],
        [
          "Confirm against a fresh scan",
          "The storage screen shows the count and size that could be reclaimed. After the listener confirms, cleanup collects the current protected queue paths and scans again before deleting candidates. This matters if the listener added a track to the queue after seeing the estimate. Individual deletion failures are recorded, and the completion count reflects files actually removed."
        ],
        [
          "A small scenario to verify",
          "Put the same recording in two playlists, queue it for playback, then remove it from both playlists. While it is still queued or an undo is pending, a storage scan should spare it. After all references are gone, the next scan can list it as reclaimable. Cancel the confirmation once, rescan, then confirm. These steps exercise candidate discovery, user consent and the actual file operation separately."
        ]
      ],
      [
        [
          "一份音频文件，可以被多处引用",
          "在我的 Android 播放器中，同一份音频文件可以出现在两张歌单里。当前播放队列和用于恢复播放的已保存队列也可能引用它，尚能撤销的操作也可能需要它。用户从歌单移除曲目，紧接着点击清理时，存储层要知道哪些位置仍可能播放或恢复这首歌。"
        ],
        [
          "先收集仍需保留的文件",
          "播放器汇总歌单曲库、当前队列、已保存队列以及待撤销操作所引用的文件路径，并把这些路径规范化。扫描范围只包括应用自己音乐目录下的直接文件，同时统计候选文件数量和总大小。即便屏幕上显示的是两个不同歌单条目，只要它们引用同一文件，就应保护同一条路径。"
        ],
        [
          "确认时重新计算",
          "存储页面先展示预计可清理的数量与空间。用户确认后，清理任务会重新获取队列等保护路径，再扫描一次，之后才删除候选文件。如果用户在看到估算后又把一首歌放进队列，这一步就能考虑刚发生的变化。删除失败会被记录，最终数量按实际成功移除的文件计算。"
        ],
        [
          "用一首歌验证三个阶段",
          "可以把同一首歌加入两张歌单并排入播放队列，再把它从两张歌单都移除。只要仍在队列中，或者移除操作仍可撤销，扫描就应保留它。等所有引用都解除，再扫描时，它才可以成为候选。先取消一次清理，再重新扫描并确认，就能分别检查候选判定、用户确认和实际文件删除。"
        ]
      ]
    ]
  }
];

// Each line is a visible résumé bullet. Keep related facts together in both languages.
const workRoles = [
  [
    "2026.07 –",
    "VisionNav Robotics",
    [
      "Project Engineer",
      "项目工程师"
    ],
    [
      "Analyze navigation and task scheduling for autonomous forklifts and tuggers during factory deployments in Detroit. Propose changes to R&D and test each update on site.\nTask execution times fell by 25–65% across the deployment cases I tested.\nCoordinate U.S. operations, maintenance and management teams with engineering and R&D teams in China. Translate on-site issues into changes the teams can test.\nTrain operators on storage-location updates and robot fault recovery. Correct errors and reset the system when exceptional cases require it.\nEarned a promotion to grade P1.2 within one month. The usual timeline is three to six months.",
      "在底特律工厂部署无人叉车与牵引车，分析车辆导航和任务调度，向研发团队提出改进建议并逐版验证。\n部署期间，所验证任务的执行耗时缩短了 25%–65%。\n协调美国工厂的运营、维护及管理团队与中国研发和工程团队，将现场问题转化为可以验证的改进需求。\n培训操作人员更新库位、恢复机器人故障。在异常情况下进行现场纠错与系统重置。\n入职一个月内晋升至 P1.2 职级，常规晋升周期为三至六个月。"
    ]
  ]
];
const internshipRoles = [
  [
    "2023.08–2023.09",
    "Tencent",
    [
      "Research Assistant",
      "研究助理"
    ],
    [
      "Built and optimized a Unity scene creation tool at Tencent in Shenzhen using an open-source LLM integration. Users could specify a prefab, a count and placement bounds in natural language.\nExposed the scene hierarchy and added tools to instantiate and transform prefabs. The object-creation step generated 100+ scene objects within 0.25 seconds.\nIntegrated LLM-powered NPC interactions into a Unity RPG. Designers could edit character profiles and story context in the game.\nConnected free-form dialogue to quest logic. NPCs responded in character, issued and advanced quests, and granted rewards based on player actions and quest conditions.",
      "在腾讯深圳团队基于开源大语言模型集成开发并优化 Unity 场景创建工具，支持用自然语言指定预制体、物体数量和放置范围。\n向模型提供场景层级信息，支持实例化预制体和调整物体变换。物体创建接口可在 0.25 秒内生成 100 个以上的场景物体。\n为 Unity RPG 接入大语言模型驱动的 NPC 交互系统，支持在游戏内编辑角色设定与剧情背景。\n将自由对话与任务逻辑结合，NPC 以角色身份回应玩家输入，根据玩家行为和任务条件派发任务、推进进度并发放奖励。"
    ]
  ],
  [
    "2025.05–2025.07",
    "LiquidMeow Games",
    [
      "Game Development Engineer",
      "游戏开发工程师"
    ],
    [
      "Programmed all gameplay systems for three Unity games that shipped to arcades. The titles included a 3D flight shooter, a party game and a multiplayer roguelike.\nBuilt three combat systems, enemy spawning and controller support for up to four local players. Designed recoil-based movement for Zero-G Shooter.\nDrew on my UI work in a custom 3D engine to build module and weapon selection in Starsea Combat and the three-choice upgrade shop in Zero-G Shooter.\nBuilt a character state machine that I later generalized for a Nintendo Switch project. A teammate reused it for menus.\nWorked with programmers, artists and designers on mechanics and levels for five shipped titles. Tested functionality, level difficulty and map exploration edge cases across more than five projects.",
      "为三款已在机厅上线的 Unity 游戏编写完整玩法系统与程序逻辑，涵盖 3D 飞船射击、派对对战和多人 Roguelike。\n实现三套战斗系统、敌人生成和手柄输入，支持最多四人同机游玩。我还为《失重射击》设计了后坐力移动玩法。\n借鉴自研 3D 引擎的菜单设计经验，开发《星海空战》的飞船模块与武器选择界面，以及《失重射击》的三选一升级商店。\n开发角色状态机，后来在 Nintendo Switch 项目中提炼为角色和投射物共用的模块，队友将它接入菜单。\n与程序、美术及策划合作，为五款已上线游戏设计玩法机制和关卡。在超过五个项目中进行功能测试、难度试玩和地图探索边界检查。"
    ],
    ["ui-system", "state-machine"]
  ],
  [
    "2023.10–2023.11",
    "Xi’an Jiaotong University High School",
    [
      "Information Technology Teacher",
      "信息技术教师"
    ],
    [
      "Taught computer science fundamentals and introductory C programming to 100+ students across two high school classes in Xi’an. Developed course materials and assignments.\nOrganized a school C programming competition for 50+ participants. Selected problems, defined scoring criteria and coordinated the venue.",
      "在西安为两个高中班级的 100 余名学生讲授计算机基础和 C 语言入门，编写教学材料并设计作业。\n组织了 50 余人参加的校内 C 语言编程竞赛，负责选题、评分标准制定和场地协调。"
    ]
  ]
];
const roleCompaniesZh = {
  "VisionNav Robotics": "VisionNav Robotics",
  "LiquidMeow Games": "LiquidMeow Games",
  "Xi’an Jiaotong University High School": "西安交通大学附属中学",
  "Tencent": "腾讯"
};

const education = [
  {
    "dates": "2024.09–2026.04",
    "school": [
      "DigiPen Institute of Technology",
      "DigiPen Institute of Technology"
    ],
    "degree": [
      "Master of Science in Computer Science",
      "计算机科学硕士"
    ],
    "place": [
      "Redmond, Washington",
      "美国华盛顿州雷德蒙德"
    ]
  },
  {
    "dates": "2020.09–2024.07",
    "school": [
      "Northwest University",
      "西北大学"
    ],
    "degree": [
      "Bachelor of Engineering in Software Engineering",
      "软件工程专业，工学学士"
    ],
    "place": [
      "Xi’an, China",
      "中国西安"
    ]
  }
];

const skills = [
  {
    "label": [
      "Programming and web development",
      "编程与网页开发"
    ],
    "text": [
      "C++, C#, Lua, Python, Java, SQL, HTML, CSS, JavaScript",
      "C++、C#、Lua、Python、Java、SQL、HTML、CSS、JavaScript"
    ]
  },
  {
    "label": [
      "Game engines and libraries",
      "游戏引擎与开发库"
    ],
    "text": [
      "Unity, Unreal Engine 4, GLFW, RPG Maker MV, FMOD, Bullet Physics, ImGui",
      "Unity、Unreal Engine 4、GLFW、RPG Maker MV、FMOD、Bullet Physics、ImGui"
    ]
  },
  {
    "label": [
      "Platforms and tools",
      "平台与工具"
    ],
    "text": [
      "Android, Win32, Git, MS Project, Adobe Photoshop",
      "Android、Win32、Git、MS Project、Adobe Photoshop"
    ]
  },
  {
    "label": [
      "Languages",
      "语言"
    ],
    "text": [
      "English, Mandarin Chinese",
      "英语、普通话"
    ]
  }
];

const interests = [
  {
    "label": [
      "Competitive gaming",
      "电竞赛事"
    ],
    "text": [
      "Commanded a team of nine that placed fifth in the 2024 World of Warships King of the Sea Asia Championship (KOTS 17). The clan has remained among the top-ranked teams since the tournament.",
      "担任九人队伍的指挥，在 2024 年《战舰世界》King of the Sea 第 17 届亚洲锦标赛中获得第五名。赛后，所在军团持续位居前列。"
    ]
  },
  {
    "label": [
      "Fiction writing",
      "小说创作"
    ],
    "text": [
      "Worked as a signed online fiction writer. My writing on an online forum has consistently ranked in the top 20 by popularity.",
      "曾是签约网络小说作者，也在论坛写作，作品热度长期位居全站前二十。"
    ]
  }
];

// New items without custom teasers automatically fall back to their original descriptions.
const gamePreviews = {
  starsea: ['00:21', 'I built the ship loadout UI and programmed flight combat.', '我实现了飞船配置界面和空战玩法。'],
  fruit: ['00:33', 'I programmed local combat, traps and respawning.', '我实现了本地对战、场地机关和角色重生逻辑。'],
  zero: ['00:28', 'I designed recoil movement and built the upgrade shop.', '我设计了后坐力移动机制，并实现了升级商店。']
};

// Recent gameplay work comes first. Other engineering projects follow by recency.
const projectHighlights = {
  siege: ['cap', 'Siegebreaker: Warlords', 'Siegebreaker: Warlords', 'I built 10+ gameplay object types, four Lua systems, a UI manager and 3D audio.', '实现 10 余种玩法对象、四套 Lua 系统、UI 管理器和 3D 空间音频。'],
  switch: ['switch', 'Nintendo Switch', 'Nintendo Switch 游戏开发', 'I generalized my arcade state machine for characters and projectiles. A teammate reused it for menus.', '把街机角色状态机改进为角色与投射物共用的模块，队友也将它复用于菜单。'],
  engines: ['cube', 'Custom game engines', '自研游戏引擎', 'I worked on physics, UI and two tutorial levels for Traversal, a six-level parkour game built with our 3D engine. I also built a 2D rhythm engine.', '我为团队自研 3D 引擎上的跑酷游戏《Traversal》编写物理组件和 UI，参与六关中两个教学关的设计，另独立开发了 2D 音游引擎。'],
  local: ['code', 'Local AI & app development', '本地模型与应用开发', 'I compared four local language models and built Android and Windows apps with AI assistance.', '评测四个本地语言模型，借助 AI 开发 Android 和 Windows 应用。'],
  planning: ['path', 'Vehicle path planning', '车辆路径规划', 'I built a simulator with 50+ routes and 20+ moving obstacles to test path planners.', '开发包含 50 多条可选路线和 20 多个动态障碍物的仿真环境，测试路径规划算法。']
};
const featuredNotes = {
  'state-machine': ['dash.svg','State machines','状态机','Try a second dash request while the first is active. My transition logic keeps the impulse count at one.', '冲刺期间再请求一次冲刺，看看我编写的状态切换逻辑如何避免重复施加冲量。'],
  'fmod-playback': ['cue-order.svg','Game audio','游戏音频','In Siegebreaker, I kept FMOD cues in sequence even when the second sound loaded first.', '在 Siegebreaker 中，即使第二个音效先加载完成，我也确保 FMOD 按预期顺序播放。'],
  feedback: ['trap.jpg','Gameplay feedback','玩法反馈','In Fruit Shadow Duel, a player steps on a switch. Flames fire, the score changes and the character respawns.', '《水果影武决》中，角色踩下按钮、火焰展开、分数改变，随后角色重生。']
};
