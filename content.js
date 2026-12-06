const reel = 'https://youtu.be/40SFFLVlejY';
const copy = {
  en: {
    nav:['Work','Blog','Experience'], occupation:'Game programmer / Software engineer',
    intro:'I build gameplay systems and software tools. Three of my Unity games shipped to arcades during my internship at LiquidMeow Games.',
    watch:'Watch the showreel', resume:'View experience', reel:'Gameplay showreel', work:'Selected work',
    search:'Search projects', filters:['All work','Games','Software'], none:'No matching projects. Try another search or category.',
    notes:'Technical blog', history:'Experience & background', contact:'Get in touch', copy:'Copy email', copied:'Email copied', close:'Close ×',
    details:'Project details', watchFull:'Watch the three-game reel on YouTube', photo:'Gameplay still from ',
    workHistory:'Work experience', internships:'Internship experience', skills:'Technical skills', interests:'Beyond engineering',
    education:'Education', note:'Project notes', open:'Read article', all:'Back to portfolio'
  },
  zh: {
    nav:['作品','博客','经历'], occupation:'游戏程序员 / 软件开发工程师',
    intro:'我开发游戏玩法系统和软件工具。在 LiquidMeow Games 实习期间，我负责程序开发的三款 Unity 游戏已在线下机厅上线。',
    watch:'观看实机合集', resume:'查看经历', reel:'实机作品集', work:'精选作品',
    search:'搜索项目', filters:['全部作品','游戏开发','软件工程'], none:'没有匹配的项目，请更换关键词或分类。',
    notes:'技术博客', history:'经历与背景', contact:'联系我', copy:'复制邮箱', copied:'邮箱已复制', close:'关闭 ×',
    details:'项目详情', watchFull:'前往 YouTube 观看三款游戏实机合集', photo:'实机画面 · ',
    workHistory:'工作经历', internships:'实习经历', skills:'技术技能', interests:'其他经历',
    education:'教育背景', note:'项目笔记', open:'阅读文章', all:'返回作品集'
  }
};
const projects = [
  {
    "id": "starsea",
    "group": 1,
    "image": "starsea-combat.jpg",
    "tech": "Unity · C#",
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
      "Choose a ship, equip its modules and weapons, then take the loadout into a 3D dogfight.",
      "为飞船选择模块和武器，驾驶配置好的机体进入 3D 太空战场。"
    ],
    "body": [
      [
        "I programmed the gameplay systems and logic for three Unity games at LiquidMeow Games. In Starsea Combat, the ship configuration flows into the combat encounter. The selectable modules and weapons let players customize their loadout before flying.",
        "The arcade footage follows ship and weapon selection into flight. Watch for the changes in feedback when the player fires, evades a missile and raises a shield."
      ],
      [
        "我在 LiquidMeow Games 为三款机厅作品编写了完整的玩法系统和程序逻辑。《星海空战》把飞船配置和后续空战串在一起，玩家可以在起飞前选择机体模块和武器。",
        "实机片段从机体与武器选择开始，随后进入空战。开火、躲避导弹和开启护盾时，可以观察相应的画面反馈。"
      ]
    ]
  },
  {
    "id": "fruit",
    "group": 1,
    "image": "fruit-shadow-duel.jpg",
    "tech": "Unity · C#",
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
      "A local multiplayer arena where portals reposition players and traps change the score.",
      "在本地多人竞技场里穿过传送门，用场地机关影响比分。"
    ],
    "body": [
      [
        "This party game was one of the three arcade titles for which I programmed the gameplay systems. The reel shows two players joining a shared arena and entering melee combat.",
        "Watch the portal move a character across the arena. Later, a player steps on a button to activate a flame trap. The hit changes the score and the character respawns."
      ],
      [
        "这是我在实习期间负责玩法程序的三款机厅游戏之一。视频中，两名玩家加入同一场对局，进入场地展开近战。",
        "传送门会将角色移动到场地另一侧。在后续片段，玩家踩下按钮启动喷火机关，角色被击中后，分数改变，角色重生。"
      ]
    ]
  },
  {
    "id": "zero",
    "group": 1,
    "image": "zero-g-shooter.jpg",
    "tech": "Unity · C#",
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
      "Collect resources in combat, choose from three upgrades, then return to the same multiplayer run.",
      "在多人战斗中积累资源，从三项升级中做出选择，再回到同一局战斗。"
    ],
    "body": [
      [
        "This multiplayer roguelike was the third title in my arcade reel. I worked on enemy spawning and the three-choice upgrade shop as part of its gameplay systems.",
        "The shop sequence is taken from one run. It follows resources earned during combat into a purchase and an offer refresh, then shows the player returning to combat with an updated status."
      ],
      [
        "这是机厅作品合集中的第三款游戏。我负责这款多人 Roguelike 的玩法系统，其中包括敌人生成机制和三选一升级商店。",
        "商店片段来自同一局游戏。可以跟随战斗中获得的资源，观看购买、刷新选项和状态更新的过程，以及玩家如何回到战场。"
      ]
    ]
  },
  {
    "id": "siege",
    "group": 1,
    "tech": "C++ · Lua · Bullet · FMOD",
    "title": [
      "Siegebreaker: Warlords",
      "Siegebreaker: Warlords"
    ],
    "type": [
      "PvE hero RTS / custom engine",
      "PvE 英雄即时战略 / 自研引擎"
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
      "Gameplay, UI and 3D audio for a hero RTS built on a modular C++ engine.",
      "为自研 C++ 引擎上的英雄即时战略游戏实现玩法、界面和空间音频。"
    ],
    "body": [
      [
        "I co-developed the modular C++ 3D engine, which integrates Bullet physics and Lua scripting. I built more than ten gameplay object types and four Lua systems for aggro, neutral camps, difficulty and bonuses. I also designed attack abilities and neutral camps and tuned their balance.",
        "I built a UI manager and reusable components with layouts defined in JSON. For 3D positional sound, I sequenced playback around FMOD’s asynchronous loading so sounds could play in the intended order. An audio resource pool let scenes reuse sounds that were no longer playing."
      ],
      [
        "我参与开发了集成 Bullet 物理和 Lua 脚本的模块化 C++ 3D 引擎。我实现了十余种玩法对象和四套 Lua 系统，分别管理仇恨、中立营地、难度和加成，也参与设计攻击技能与中立营地，并调整数值平衡。",
        "我编写了 UI 管理器与可复用组件，用 JSON 定义布局。空间音频采用 FMOD 的异步加载接口，加载完成后才按指定顺序播放。通过跨场景的音频资源池，其他场景可以复用已闲置的音频资源。"
      ]
    ]
  },
  {
    "id": "switch",
    "group": 1,
    "tech": "Unity · C++ · Nintendo Switch",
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
      "Gameplay programming for a roguelike shooter and four C++ demos for Switch hardware.",
      "主导 Roguelike 射击游戏的玩法编程，并用四个 C++ 演示验证 Switch 硬件功能。"
    ],
    "body": [
      [
        "I led programming on a third-person roguelike shooter for Nintendo Switch. I independently implemented the generic state machine and reused it for characters and projectiles. A teammate used that same code to implement menu transitions. I also worked on combat, enemy spawning and object cleanup. On the console, frame rate could drop to about 5–10 FPS. Adjusting a Unity configuration setting resolved those drops.",
        "I also developed a sumo game for up to four local players and a pachinko-style arcade game in Unity. I built four C++ demos to validate audio, touch input, joystick input and gyroscope input on the hardware."
      ],
      [
        "我主导 Nintendo Switch 上一款第三人称 Roguelike 射击游戏的玩法编程，独立实现了通用状态机，并将它复用于角色和子弹。另一位队友调用这套代码实现了游戏菜单的状态切换。我还负责战斗、敌人生成与对象清理。游戏在实机上曾掉到约 5–10 FPS，我通过调整 Unity 配置解决了这类掉帧。",
        "我还用 Unity 开发了最多支持四名本地玩家的相扑游戏和一款弹珠街机游戏，并编写四个 C++ 演示程序，在实机上验证音频、触摸、摇杆和陀螺仪功能。"
      ]
    ]
  },
  {
    "id": "engines",
    "group": 1,
    "tech": "C++ · GLFW · ImGui · FMOD",
    "title": [
      "Custom Game Engine Projects",
      "自研游戏引擎项目"
    ],
    "type": [
      "3D physics / 2D rhythm",
      "3D 物理 / 2D 音游"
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
      "Box and sphere collisions in a team-built 3D engine, plus a 2D rhythm engine with timing judgment.",
      "为团队的 3D 引擎实现盒体与球体碰撞，另开发包含节奏判定的 2D 音游引擎。"
    ],
    "body": [
      [
        "I co-developed a 3D engine from scratch. I implemented box and sphere collision detection and physics components, built hierarchical ImGui menus and global settings, and designed gameplay features and two levels.",
        "In a separate project I built a C++/GLFW 2D rhythm engine. Its event-driven gameplay ties player input to timing judgments, with FMOD handling audio playback."
      ],
      [
        "我参与从零开发 3D 引擎，实现盒体与球体碰撞检测及物理组件，并用 ImGui 编写分级菜单与全局设置界面。我也设计了玩法和两个关卡。",
        "在另一个项目中，我用 C++ 和 GLFW 制作了 2D 节奏游戏引擎，通过事件驱动的玩法逻辑处理输入与节奏判定，并用 FMOD 播放音频。"
      ]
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
      "Four local models evaluated, two Android apps, a Win32 dice roller and this bilingual portfolio.",
      "评估四个本地模型，在 AI 辅助下开发两个 Android 应用、Win32 掷骰器和这个双语作品集。"
    ],
    "body": [
      [
        "I deployed four language models locally and compared their coding ability, writing quality and efficiency with a rubric I developed. With AI assistance, I developed a Java Android media player, an Android dice roller and a C++/Win32 dice roller that saves its roll history to CSV.",
        "For the media player, I directed and reviewed fixes to “play next” using a temporary playlist. I added duplicate detection and storage-use tracking. Before a listener confirms cleanup, the player checks references across playlists and playback queues so it can identify audio files that are no longer in use.",
        "I used AI assistance to build this bilingual portfolio website with HTML, CSS and vanilla JavaScript. I supplied both résumés and the arcade reel, selected the featured projects and defined how the website should choose a language. The first version was deployed privately for review. The website defaults to Chinese for Chinese-language browsers and to English otherwise. Visitors can switch languages without closing a project, and the browser remembers their choice on later visits. Project search and category filters help recruiters find relevant work."
      ],
      [
        "我部署了四个本地大语言模型，制定量表比较编程能力、写作质量和效率。在 AI 辅助下，我开发了 Java Android 媒体播放器、Android 掷骰器和 C++/Win32 桌面掷骰器。桌面版用 CSV 保存投掷历史。",
        "在媒体播放器中，我指导并审查了对“下一首播放”的修复，用临时播放列表处理模式切换。我加入了重复曲目检测和存储用量统计。清理流程会检查播放列表与队列对音频文件的引用，在用户确认后删除闲置文件。",
        "我借助 AI，以 HTML、CSS 和原生 JavaScript 搭建了这个双语作品集网站。我提供两份简历和机厅作品视频，确定精选项目与语言规则，并将首版私密部署以供审阅。首次访问时，浏览器首选中文就显示中文，否则显示英文。读者可以在项目详情中直接切换语言，浏览器会记住选择，供下次访问使用。招聘方也可以通过搜索和分类筛选找到相关作品。"
      ]
    ]
  },
  {
    "id": "planning",
    "group": 2,
    "tech": "Unity · Simulation",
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
      "A Unity test environment with 50+ possible routes and 20+ moving obstacles.",
      "在含 50 多条可选路线和 20 多个动态障碍的 Unity 环境中测试外部规划算法。"
    ],
    "body": [
      [
        "I built a Unity simulation to evaluate autonomous vehicle path planning when the planner has limited information about its surroundings. The road networks support over fifty possible routes and more than twenty moving obstacles.",
        "The simulator withholds map data from external planning algorithms. This setup lets a planner encounter the routes and obstacles under the same information constraint it is meant to handle."
      ],
      [
        "我在 Unity 中搭建了无人车路径规划仿真环境，用于评估算法在环境信息有限时的表现。路网包含 50 多条可选路线和 20 多个动态障碍。",
        "仿真器对外部规划算法隐藏地图数据，使规划程序在信息受限的情况下应对路线选择与动态障碍。"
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
          "One state machine for characters, projectiles and menus",
          "I independently implemented the generic state machine for our Nintendo Switch shooter. I reused it for characters and projectiles. A teammate then used my code to implement the game menus, with screens such as pause and settings as states.\n\nEach user of the state machine registers its own states with enum keys. An enemy can chase or attack, while a player can dash or take damage. The core handles the same sequence for all of them: look up the requested state, exit the current one, set the new state and run its entry action."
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
          "A short trace worth checking",
          "For a focused check, record entry and exit events while holding dash across several frames and then letting the timer expire. Expect one entry, one exit and a return to idle. Exercise the same trace with an unknown destination in a small harness, and verify that the active state and its temporary effects remain intact after the rejected request."
        ]
      ],
      [
        [
          "角色、子弹和菜单如何复用同一套状态机",
          "我为团队的 Nintendo Switch 射击游戏独立实现了通用状态机，并将它复用于角色和子弹。另一位队友直接调用我写的状态机代码，把暂停、设置等菜单界面接入同一套切换流程。\n\n每个使用方用自己的枚举值注册状态。敌人可以在追逐与攻击间切换，玩家则有冲刺和受伤等状态。核心负责统一的执行顺序：先找到请求的状态，再退出当前状态、设置新状态，最后执行新状态的进入动作。"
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
          "用一段短记录检查时序",
          "可以记录进入和退出事件，让冲刺输入持续数帧，再等计时结束。预期只进入一次、退出一次，最终回到待机。另一个值得验证的场景是在测试环境里请求一个未注册的状态，然后检查原状态和它的临时效果是否仍然有效。"
        ]
      ]
    ]
  },
  {
    "id": "neutral-camps",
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
          "When a member takes damage from a known faction, the camp adds that damage to the faction’s total. Picture player units dealing 12 damage followed by enemy units dealing 8. The player side still leads. Another 7 damage from the enemy would move the focus to that side. These numbers illustrate the comparison. Each recognized hit also refreshes the aggro deadline, and members discard old targets and paths so they can react to the new decision."
        ],
        [
          "Forgetting is part of targeting",
          "When the aggro period expires, the camp clears the accumulated damage and its focus. It also clears member targets and navigation state. Otherwise a defender could keep following a route toward the old opponent after the camp has already returned to neutral. Starting the next encounter with clean totals lets a new attacker establish a fresh response."
        ],
        [
          "The reward answers a different question",
          "A camp may carry a reward. The clearing logic waits for zero surviving members and records that the reward has been granted, so later updates cannot grant it again. The reward recipient follows the last recorded attacking faction. A useful test is to let one side deal most of the damage and the other land the final hit, then advance one extra update and check both the recipient and the number of payouts."
        ]
      ],
      [
        [
          "阵营由营地统一决定",
          "在《Siegebreaker: Warlords》中，我负责的 Lua 系统包括仇恨和中立营地管理。交战双方都能攻击营地。如果一个守卫转身应战，相邻守卫却沿着旧路径追赶上一次遭遇的对手，玩家很难判断自己拉到了谁的仇恨。营地统一指定存活守卫应关注的阵营，具体单位仍需要从该阵营找到可攻击目标。"
        ],
        [
          "把一次交火算给整个营地",
          "营地成员受到可识别阵营的伤害时，管理器会把伤害累加到对应阵营。举例来说，玩家阵营先造成 12 点，敌方再造成 8 点，营地仍优先对付玩家。如果敌方再打出 7 点，累计伤害变为 15 点，优先阵营就会改变。这组数字用于说明计算规则。每次有效命中也会刷新仇恨时限，成员放下旧目标、清除旧路径，重新响应营地的决定。"
        ],
        [
          "脱战也要处理寻路状态",
          "仇恨时间到期后，营地清空累计伤害和优先阵营，同时清理成员的目标与寻路状态。如果只重置阵营，一个守卫可能在营地恢复中立后仍沿旧路径移动。清空旧账后，下一场遭遇就由新一轮伤害重新决定仇恨。"
        ],
        [
          "仇恨目标和奖励归属分别计算",
          "营地可以配置奖励。清算逻辑会等到所有成员都被击败，并记录奖励已经发放，避免后续更新重复结算。奖励看最后一次有效命中的阵营。可以设计一场交火，让一方造成大部分伤害，另一方完成最后一击，再多推进一次更新，分别检查领取方和奖励次数。"
        ]
      ]
    ]
  },
  {
    "id": "ui-system",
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
          "A layout describes how to play a menu",
          "In my C++ engine work, I built reusable UI components and a manager with layouts defined in JSON. A concrete example from our RTS is the three-card upgrade menu. A screenshot tells you the cards sit side by side. Someone using directional input also needs to know which card starts focused, where left and right lead, and how the selected card looks before they confirm."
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
          "Walk it with a single input device",
          "A quick acceptance check is to open the menu using directional input alone, identify the initially highlighted card, move left, move back to center and then visit the right card. At each step, the highlighted artwork and the option that would be confirmed should agree. Repeat after closing and reopening the menu to catch focus that still refers to the previous instance."
        ]
      ],
      [
        [
          "一张静态界面图交代不了的操作",
          "在 C++ 引擎项目中，我实现了可复用 UI 组件与管理器，并用 JSON 配置布局。团队 RTS 里的三张升级卡是个例子：截图能看到三张卡横向排列，但用方向键操作的玩家还需要知道，打开时选中哪一张、左右各能走到哪里、确认前如何辨认当前选项。"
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
          "只靠方向输入走一遍",
          "可以只用方向输入打开菜单，先辨认默认选项，再向左、返回中间、走到右侧。每一步都核对画面高亮与确认操作将选中的内容是否一致。最后关闭并重新打开菜单，观察焦点是否重新落在预期位置。这能验证布局改动有没有留下指向上一次菜单的焦点。"
        ]
      ]
    ]
  },
  {
    "id": "physics-system",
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
          "In a team-built C++ 3D engine, my work included box and sphere collision detection and physics components. The geometry question depends on the shape pair. For two spheres, compare the squared distance between centers to the square of the sum of their radii. For two axis-aligned boxes, look for overlapping intervals on all three axes. A sphere meeting a box needs a different check, especially near a corner."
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
          "在团队自研的 C++ 3D 引擎中，我参与实现了盒体与球体碰撞检测和物理组件。两个球体可以比较球心距离的平方与半径和的平方；两个轴对齐盒则需要检查三个轴上的区间是否都重叠。球体碰到盒角时，如果照搬盒体之间的判定，就可能把擦过误判为命中。"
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

const workRoles = [
  [
    "2026.07 –",
    "VisionNav Robotics",
    [
      "Project Engineer",
      "项目工程师"
    ],
    [
      "During factory deployments in Detroit, I analyzed how autonomous forklifts and tuggers navigated and scheduled tasks. I proposed changes to R&D and tested successive updates on site. Task execution times fell by 25–65%. I coordinated U.S. operations and maintenance with engineering in China, trained operators and helped resolve storage-location and fault-recovery issues. I advanced to grade P1.2 within one month, compared with the usual three to six.",
      "在底特律的工厂部署中，我分析无人叉车与牵引车的导航和调度，向研发提出改动并在现场迭代验证，任务执行耗时缩短了 25%–65%。我协调美国工厂运营、维护人员与中国研发团队，培训操作员并处理库位更新和故障恢复问题。入职一个月内晋升至 P1.2 职级，常规周期为三至六个月。"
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
      "In Shenzhen I worked on two Unity tools powered by language models. For the scene editor, I adapted an open-source integration to expose the scene hierarchy and give the model tools for instantiating prefabs and changing their transforms. A user could specify an object count and placement bounds in plain language. The object-creation interface instantiated more than 100 objects within 0.25 seconds.\n\nFor a Unity RPG, I integrated conversations with the quest system. Character profiles and story context could be edited in-game. An NPC could respond in character to free-form input, issue a quest, advance it and grant rewards based on the player’s actions and the quest conditions.",
      "在腾讯深圳实习时，我为 Unity 开发了两个大语言模型应用。在场景编辑器中，我改进了开源集成，让模型读取场景层级，并通过工具实例化预制体、修改物体的位置等变换属性。用户用自然语言指定数量和摆放范围后，物体创建接口可在 0.25 秒内生成 100 多个场景物体。\n\n在另一款 Unity RPG 中，我把 NPC 对话接入任务流程。开发者可以在游戏内调整角色设定和剧情背景，玩家则可以自由输入对话。NPC 依据设定回应，并根据玩家行为和任务条件派发任务、推进进度和发放奖励。"
    ]
  ],
  [
    "2025.05–2025.07",
    "LiquidMeow Games",
    [
      "Game Development Engineer Intern",
      "游戏开发工程师实习生"
    ],
    [
      "In Hangzhou I programmed the full gameplay systems and logic for three Unity titles that shipped to arcades. Across these games I implemented three combat systems, local controller input for up to four players, ship loadouts, state machines, enemy spawning and a three-choice upgrade shop.\n\nI also designed mechanics and levels for five shipped titles, collaborating with artists, designers and programmers. I tested level difficulty, map exploration and gameplay edge cases across more than five projects.",
      "在杭州实习期间，我为三款已在线下机厅上线的 Unity 游戏编写了完整的玩法系统和程序逻辑。开发内容包括三套战斗系统、最多四人的本地手柄输入、飞船配置、角色状态机、敌人生成与三选一升级商店。\n\n我还与美术、策划及程序团队合作，为五款已上线作品设计玩法和关卡，并在五个以上项目中测试关卡难度、地图探索和玩法边界情况。"
    ]
  ],
  [
    "2023.10–2023.11",
    "Xi’an Jiaotong University High School",
    [
      "Information Technology Teacher",
      "信息技术教师"
    ],
    [
      "I taught computer science fundamentals and introductory C to more than 100 students across two high school classes. I prepared lessons and assignments and organized a C programming competition for over 50 participants, including problem selection, venue setup and scoring criteria.",
      "我为西安交通大学附属中学两个班的 100 余名高中生讲授计算机基础与 C 语言入门，编写教材和作业。我还组织了 50 余人参加的校内 C 语言竞赛，负责选题、场地协调和评分标准。"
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
      "Programming",
      "编程语言"
    ],
    "text": [
      "C++, C#, Lua, Python, Java, SQL, JavaScript, HTML",
      "C++、C#、Lua、Python、Java、SQL、JavaScript、HTML"
    ]
  },
  {
    "label": [
      "Game engines & libraries",
      "游戏引擎与开发库"
    ],
    "text": [
      "Unity, Unreal Engine 4, GLFW, RPG Maker MV, Bullet Physics, FMOD, ImGui",
      "Unity、Unreal Engine 4、GLFW、RPG Maker MV、Bullet Physics、FMOD、ImGui"
    ]
  },
  {
    "label": [
      "Platforms & tools",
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
      "English and Mandarin Chinese",
      "英语、汉语普通话"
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
      "I captained a nine-person team to fifth place in the 2024 World of Warships King of the Sea Asia Championship (KOTS 17).",
      "我担任九人队伍的指挥，在 2024 年《战舰世界》King of the Sea 第 17 届亚洲赛中获得第五名。"
    ]
  },
  {
    "label": [
      "Fiction writing",
      "小说创作"
    ],
    "text": [
      "I worked as a signed online fiction writer. I also write on a forum, where my work has consistently ranked among its top twenty for popularity.",
      "我曾签约从事网络小说创作，也在论坛写作，作品热度长期位居全站前二十。"
    ]
  }
];
