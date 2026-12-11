window.GROUPS=[{"id": "e2e", "title": "① 端到端全身 RL · 人形羽毛球"}, {"id": "prior", "title": "② 动捕先验与技能分层 · 人形羽毛球"}, {"id": "perception", "title": "③ 感知与评测平台"}, {"id": "adjacent", "title": "④ 相邻持拍运动 · 可迁移训练栈"}, {"id": "legged", "title": "⑤ 四足与轮式 · 非人形参照"}, {"id": "general", "title": "⑥ 通用交互框架"}];
window.PROJECTS=[
 {
  "id": "phybot",
  "group": "e2e",
  "groupTitle": "① 端到端全身 RL · 人形羽毛球",
  "title": "Phybot：全身羽毛球三阶段课程",
  "badges": [
   "真机",
   "无代码",
   "自研 1.28 m / 21 DoF",
   "arXiv 2511.11218"
  ],
  "mode": "real",
  "code": "closed",
  "grade": "B",
  "humanoid": true,
  "media": [
   {
    "type": "video",
    "src": "media/phybot_demo.mp4",
    "label": "主演示：仿真双机器人回合 + 真机接发球",
    "poster": "media/posters/phybot_demo.jpg"
   },
   {
    "type": "video",
    "src": "media/phybot_target_known.mp4",
    "label": "目标已知策略（EKF 预测落点）",
    "poster": "media/posters/phybot_target_known.jpg"
   },
   {
    "type": "video",
    "src": "media/phybot_predfree.mp4",
    "label": "无预测器策略（只吃 5 帧历史）",
    "poster": "media/posters/phybot_predfree.jpg"
   }
  ],
  "fields": {
   "演示了什么": "S1 脚法 → S2 击球稀疏奖励 → S3 去塑形精修。真机在动捕场内接发球机，出球最高 19.1 m/s，平均落点约 4 m；仿真双机器人 21 连拍。",
   "关键设计": "87 维演员观测 + 1470 维历史、98 维特权评论家、21 关节位置目标、4096 环境、单卡 4090 训 12.4 h；EKF 在发射后 0.36 s 启动。",
   "观看注意": "只有正手风格，拦截区仅 98×50 cm，依赖动捕；真机成功率 91.3% 是对固定发球机，不是人类回合成功率。预测-free 版本真机降到 71.7%。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2511.11218"
   },
   {
    "label": "项目页",
    "href": "https://humanoid-badminton.github.io/Humanoid-Whole-Body-Badminton-via-Multi-Stage-Reinforcement-Learning/"
   },
   {
    "label": "仓库（仅页面）",
    "href": "https://github.com/Humanoid-Badminton/Humanoid-Whole-Body-Badminton-via-Multi-Stage-Reinforcement-Learning"
   }
  ],
  "nvideo": 3
 },
 {
  "id": "cuhk",
  "group": "e2e",
  "groupTitle": "① 端到端全身 RL · 人形羽毛球",
  "title": "CUHK：有限动捕数据学多技能",
  "badges": [
   "真机",
   "无代码",
   "Unitree G1",
   "CoRL 2026"
  ],
  "mode": "real",
  "code": "closed",
  "grade": "B",
  "humanoid": true,
  "media": [
   {
    "type": "video",
    "src": "media/cuhk_main.mp4",
    "label": "主演示：技能与回合混剪",
    "poster": "media/posters/cuhk_main.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_forehand.mp4",
    "label": "正手（原页 3 段）",
    "poster": "media/posters/cuhk_forehand.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_backhand.mp4",
    "label": "反手（原页 3 段）",
    "poster": "media/posters/cuhk_backhand.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_jump.mp4",
    "label": "跳跃救球（原页 3 段）",
    "poster": "media/posters/cuhk_jump.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_rally1.mp4",
    "label": "人机回合 1",
    "poster": "media/posters/cuhk_rally1.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_rally2.mp4",
    "label": "人机回合 2",
    "poster": "media/posters/cuhk_rally2.jpg"
   },
   {
    "type": "video",
    "src": "media/cuhk_rally3.mp4",
    "label": "人机回合 3",
    "poster": "media/posters/cuhk_rally3.jpg"
   }
  ],
  "fields": {
   "演示了什么": "用任务随机化动作增广把稀疏击球标注扩成连续潜技能空间，高层规划器按来球选技能，再用上下文对抗正则保持自然。真机正手、反手、跳起救球和连续人机回合。",
   "关键结果": "论文称首个展示多技能人机回合、且包含高动态跳跃救球的真机人形持拍系统。",
   "观看注意": "技能片段是成功样例；回合长度和人类对手水平没有统一指标。代码截至整理日未公开。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2609.31840"
   },
   {
    "label": "项目页",
    "href": "https://sunlight02.github.io/humanoid-badminton/"
   }
  ],
  "nvideo": 7
 },
 {
  "id": "lhbs",
  "group": "prior",
  "groupTitle": "② 动捕先验与技能分层 · 人形羽毛球",
  "title": "HKU：Imitation-to-Interaction",
  "badges": [
   "真机",
   "仿真",
   "无代码",
   "EngineAI PM01",
   "arXiv 2602.08370"
  ],
  "mode": "real",
  "code": "closed",
  "grade": "B",
  "humanoid": true,
  "media": [
   {
    "type": "video",
    "src": "media/lhbs_forehand_real.mp4",
    "label": "真机正手挑球",
    "poster": "media/posters/lhbs_forehand_real.jpg"
   },
   {
    "type": "video",
    "src": "media/lhbs_backhand_real.mp4",
    "label": "真机反手挑球",
    "poster": "media/posters/lhbs_backhand_real.jpg"
   },
   {
    "type": "video",
    "src": "media/lhbs_sim_lift.mp4",
    "label": "仿真挑球",
    "poster": "media/posters/lhbs_sim_lift.jpg"
   },
   {
    "type": "video",
    "src": "media/lhbs_sim_drop.mp4",
    "label": "仿真吊球",
    "poster": "media/posters/lhbs_sim_drop.jpg"
   },
   {
    "type": "video",
    "src": "media/lhbs_mimic_drop.mp4",
    "label": "模仿阶段：吊球",
    "poster": "media/posters/lhbs_mimic_drop.jpg"
   },
   {
    "type": "video",
    "src": "media/lhbs_mimic_lift.mp4",
    "label": "模仿阶段：挑球",
    "poster": "media/posters/lhbs_mimic_lift.jpg"
   }
  ],
  "fields": {
   "演示了什么": "四阶段：动捕模仿教师 → DAgger 蒸馏到紧凑观测 → AMP 稳定风格 → 物理交互精修并用流形扩张补足稀疏击球点。真机零样本迁移，完成正/反手挑球和吊球。",
   "关键结果": "论文称首个拟人羽毛球技能的零样本 sim2real。",
   "观看注意": "只有挑球/吊球，没有人机连续回合；真机片段短。页面另有 5 段模仿和 4 段仿真，本页各取代表。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2602.08370"
   },
   {
    "label": "项目页",
    "href": "https://astrorix.github.io/LHBS/"
   }
  ],
  "nvideo": 6
 },
 {
  "id": "bl-motion",
  "group": "prior",
  "groupTitle": "② 动捕先验与技能分层 · 人形羽毛球",
  "title": "BadmintonLab-Motion：AMP + 分击球任务",
  "badges": [
   "仿真",
   "真机部署片段",
   "MIT",
   "Booster T1 / T2"
  ],
  "mode": "sim",
  "code": "open",
  "grade": "A",
  "humanoid": true,
  "media": [
   {
    "type": "video",
    "src": "media/blm_demo.mp4",
    "label": "T1 仿真：多技能串联",
    "poster": "media/posters/blm_demo.jpg"
   },
   {
    "type": "video",
    "src": "media/blm_clear.mp4",
    "label": "仿真 clear",
    "poster": "media/posters/blm_clear.jpg"
   },
   {
    "type": "video",
    "src": "media/blm_drop.mp4",
    "label": "仿真 drop",
    "poster": "media/posters/blm_drop.jpg"
   },
   {
    "type": "video",
    "src": "media/blm_lift.mp4",
    "label": "仿真 lift",
    "poster": "media/posters/blm_lift.jpg"
   },
   {
    "type": "video",
    "src": "media/blm_deploy.mp4",
    "label": "T1 真机部署",
    "poster": "media/posters/blm_deploy.jpg"
   }
  ],
  "fields": {
   "演示了什么": "整片球场、4096 环境、50 Hz 控制；羽毛球二次阻力 + 姿态阻尼；甜区/非甜区接触区分；clear/drop/lift 三套喂球与落点配置；23+23 条重定向片段供 AMP。",
   "开源程度": "MIT，训练和回放脚本齐全；但没有部署代码、没有 checkpoint 文件，真机片段是作者精选。",
   "观看注意": "仿真画面很完整，真机只有一段 deploy；难度和成功率没有逐项标注。适合当底座，不适合直接当性能基准。"
  },
  "links": [
   {
    "label": "仓库",
    "href": "https://github.com/ailab-pku/BadmintonLab-Motion"
   },
   {
    "label": "平台论文",
    "href": "https://openreview.net/forum?id=bXyUhoc4PK"
   }
  ],
  "nvideo": 5
 },
 {
  "id": "bl-game",
  "group": "prior",
  "groupTitle": "② 动捕先验与技能分层 · 人形羽毛球",
  "title": "BadmintonLab-Game：自对弈共享策略",
  "badges": [
   "仿真",
   "代码",
   "Booster T1 ×2",
   "未声明许可"
  ],
  "mode": "sim",
  "code": "open",
  "grade": "A",
  "humanoid": true,
  "media": [],
  "fields": {
   "做了什么": "两块场地、两个 T1，共享一个 PPO 策略；观测含对手状态，奖励以回合胜负为主，辅以接球位置和出球质量。",
   "观看注意": "没有公开视频，也没有声明 LICENSE；商用前需联系作者。"
  },
  "links": [
   {
    "label": "仓库",
    "href": "https://github.com/ailab-pku/BadmintonLab-Game"
   }
  ],
  "nvideo": 0
 },
 {
  "id": "polris",
  "group": "prior",
  "groupTitle": "② 动捕先验与技能分层 · 人形羽毛球",
  "title": "G1 发球训练栈（个人实验）",
  "badges": [
   "仿真",
   "Apache-2.0",
   "Unitree G1 + 球拍",
   "含 C++ 部署"
  ],
  "mode": "sim",
  "code": "open",
  "grade": "A",
  "humanoid": true,
  "media": [],
  "fields": {
   "做了什么": "动作跟踪 + 发球释放课程；击球窗口关闭模仿奖励，甜区命中 +8、非甜区接触惩罚；落点距离、飞行仰角、掉球/过高球惩罚。只覆盖发球。",
   "观看注意": "0 star 的个人仓库，训练/部署链路完整但缺视频和成绩数字；适合参考工程结构。"
  },
  "links": [
   {
    "label": "仓库",
    "href": "https://github.com/Polris01/unitree_rl_lab"
   }
  ],
  "nvideo": 0
 },
 {
  "id": "efe",
  "group": "perception",
  "groupTitle": "③ 感知与评测平台",
  "title": "Embodied First Exam：规则化发球/比赛评测",
  "badges": [
   "仿真",
   "MIT",
   "G1 / Franka",
   "MuJoCo，无 GPU"
  ],
  "mode": "sim",
  "code": "open",
  "grade": "A",
  "humanoid": true,
  "media": [
   {
    "type": "img",
    "src": "media/efe_fun.gif",
    "label": "Fun 套件（含羽毛球发球任务）"
   },
   {
    "type": "img",
    "src": "media/efe_match.gif",
    "label": "Match 套件（含羽毛球比赛）"
   }
  ],
  "fields": {
   "演示了什么": "按 BWF 发球规则判定的 G1 发球任务：左手放球、右手持拍、甜区击球、低于 1.15 m、对角发球区落地；轨迹冻结后由独立容器回放核验。比赛套件用 Franka + 龙门架。",
   "价值": "把“发球”拆成可判定的 referee 阶段，适合当回归测试，不依赖 GPU。",
   "观看注意": "套件总览动图，不是羽毛球单任务完整演示；G1 只做发球，不做回合。"
  },
  "links": [
   {
    "label": "仓库",
    "href": "https://github.com/mll-lab-nu/embodied-first-exam"
   },
   {
    "label": "发球任务说明",
    "href": "https://github.com/mll-lab-nu/embodied-first-exam/tree/main/tasks/embodied-olympics-fun/embodied-olympics-fun-badminton-serve-i00-privileged"
   }
  ],
  "nvideo": 2
 },
 {
  "id": "shuttle",
  "group": "perception",
  "groupTitle": "③ 感知与评测平台",
  "title": "ETH：机载羽毛球检测",
  "badges": [
   "真机",
   "AGPL-3.0",
   "移动机器人",
   "arXiv 2603.06691"
  ],
  "mode": "real",
  "code": "open",
  "grade": "A",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "5UPuVgabico",
    "label": "机载视角检测片段 1（项目页另有两段）"
   },
   {
    "type": "yt",
    "id": "JM6ZTMC9Z9U",
    "label": "检测片段 2"
   }
  ],
  "fields": {
   "演示了什么": "2 万帧、11 个背景的半自动标注数据集；YOLOv8 微调后在相似环境 F1 0.86、未见环境 0.70；专门针对运动相机的自视角。",
   "观看注意": "只做检测，不含轨迹预测或击球；AGPL-3.0 对闭源商用有限制。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2603.06691"
   },
   {
    "label": "仓库",
    "href": "https://github.com/leggedrobotics/shuttle_detection"
   }
  ],
  "nvideo": 2
 },
 {
  "id": "bamp",
  "group": "perception",
  "groupTitle": "③ 感知与评测平台",
  "title": "BaMP：来球条件化动作先验",
  "badges": [
   "仿真",
   "代码 404",
   "四运动 benchmark",
   "arXiv 2612.08939"
  ],
  "mode": "sim",
  "code": "closed",
  "grade": "C",
  "humanoid": false,
  "media": [],
  "fields": {
   "做了什么": "从比赛视频重建 3D 球轨迹、对齐重定向人体动作，学“身体 + 来球”条件化的动作先验；在网球/乒乓/羽毛球/匹克球基准上超过基线，并能按来球切正反手。",
   "观看注意": "2026-12-05 才挂出，代码尚未可访问；只有仿真基准。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2612.08939"
   },
   {
    "label": "项目页",
    "href": "https://visual-ai.github.io/BaMP/"
   }
  ],
  "nvideo": 0
 },
 {
  "id": "cyboracket",
  "group": "perception",
  "groupTitle": "③ 感知与评测平台",
  "title": "CyboRacket：机载感知到全身击球",
  "badges": [
   "真机（网球）",
   "无代码",
   "Unitree G1 + SONIC",
   "arXiv 2603.14605"
  ],
  "mode": "other",
  "code": "closed",
  "grade": "B",
  "humanoid": false,
  "media": [],
  "fields": {
   "做了什么": "机载相机跟踪来球 → 物理轨迹预测 → 转成末端和底盘目标 → SONIC 全身控制器执行；演示的是网球，但接口可直接换羽毛球。",
   "观看注意": "架构价值大于演示价值；没有公开视频，无法判断实际球速和成功率。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2603.14605"
   }
  ],
  "nvideo": 0
 },
 {
  "id": "hitter",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "HITTER：分层规划人形乒乓",
  "badges": [
   "真机（乒乓）",
   "无代码",
   "G1",
   "ICRA 2026"
  ],
  "mode": "other",
  "code": "closed",
  "grade": "B",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "tOfPKW6D3gE",
    "label": "人机乒乓对拉"
   }
  ],
  "fields": {
   "参考点": "高层规划 + 学习型全身控制的模块化结构；羽毛球论文普遍拿它当对照。局限是虚拟击球面把 3D 接触降成 2D。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2508.21043"
   },
   {
    "label": "项目页",
    "href": "https://humanoid-table-tennis.github.io/"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "pace",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "PACE：预测增强的端到端乒乓",
  "badges": [
   "真机（乒乓）",
   "MIT",
   "Booster T1",
   "ICRA 2026"
  ],
  "mode": "other",
  "code": "open",
  "grade": "A",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "CfGj9J0wCEs",
    "label": "多落点乒乓与消融"
   }
  ],
  "fields": {
   "参考点": "学习型击球点预测器 + 物理预测器监督，把稀疏回球变成密集奖励；仿真混合发球命中 ≥96%。代码 MIT，是少数能直接读训练实现的乒乓栈。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2509.21690"
   },
   {
    "label": "仓库",
    "href": "https://github.com/purdue-tracelab/PACE-ICRA2026"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "tasknpoint",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "TaskNPoint：分钟级教反手",
  "badges": [
   "真机（网球）",
   "自定义许可",
   "G1"
  ],
  "mode": "other",
  "code": "none",
  "grade": "A",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "eIlht3DH5ug",
    "label": "单视频教反手"
   }
  ],
  "fields": {
   "参考点": "把“任务点”作为动作重定向的约束，用极少量示范快速得到可执行反手；对羽毛球反手/吊球的数据增广有直接借鉴价值。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2606.26215"
   },
   {
    "label": "仓库",
    "href": "https://github.com/wernerb43/tasknpoint"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "adapt",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "AdaPT：职业风格网球",
  "badges": [
   "真机（网球）",
   "Apache-2.0（仅一阶段）",
   "G1",
   "CoRL 2026"
  ],
  "mode": "other",
  "code": "open",
  "grade": "A",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "mEF-YTn-ksU",
    "label": "发球风格与跟踪"
   }
  ],
  "fields": {
   "参考点": "自适应运动规划 + 跟踪，强调“职业风格”；代码只放了第一阶段发球跟踪。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2608.20087"
   },
   {
    "label": "仓库",
    "href": "https://github.com/noitom-robotics/AdaPT"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "pingpongduo",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "PingpongDuo：双机器人乒乓双打",
  "badges": [
   "真机（乒乓双打）",
   "无代码",
   "G1 ×2"
  ],
  "mode": "other",
  "code": "closed",
  "grade": "B",
  "humanoid": false,
  "media": [
   {
    "type": "video",
    "src": "media/pingpongduo_hero.mp4",
    "label": "主片",
    "poster": "media/posters/pingpongduo_hero.jpg"
   },
   {
    "type": "video",
    "src": "media/pingpongduo_rally.mp4",
    "label": "双打回合",
    "poster": "media/posters/pingpongduo_rally.jpg"
   },
   {
    "type": "video",
    "src": "media/pingpongduo_clearance.mp4",
    "label": "避让/安全间隙",
    "poster": "media/posters/pingpongduo_clearance.jpg"
   }
  ],
  "fields": {
   "参考点": "双机器人共享场地的安全协调与角色分工；羽毛球双打或多球训练可直接借鉴。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2610.20579"
   },
   {
    "label": "项目页",
    "href": "https://www.archon.tech/research/pingpongduo"
   }
  ],
  "nvideo": 3
 },
 {
  "id": "latent",
  "group": "adjacent",
  "groupTitle": "④ 相邻持拍运动 · 可迁移训练栈",
  "title": "LATENT：不完美人体数据学网球",
  "badges": [
   "真机（网球）",
   "部分代码",
   "G1"
  ],
  "mode": "other",
  "code": "open",
  "grade": "A",
  "humanoid": false,
  "media": [],
  "fields": {
   "参考点": "MuJoCo、多卡并行、运动跟踪器预训练 + 在线蒸馏；适合学“数据不完美时怎么建跟踪器”，但高层策略代码还没放。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2603.12686"
   },
   {
    "label": "仓库",
    "href": "https://github.com/GalaxyGeneralRobotics/LATENT"
   }
  ],
  "nvideo": 0
 },
 {
  "id": "anymal",
  "group": "legged",
  "groupTitle": "⑤ 四足与轮式 · 非人形参照",
  "title": "ETH ANYmal：四足 + 机械臂羽毛球",
  "badges": [
   "真机",
   "无代码",
   "ANYmal-D + DynaArm",
   "Science Robotics 2025"
  ],
  "mode": "adjacent",
  "code": "closed",
  "grade": "D",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "2hq-rWSowdo",
    "label": "人机 10 拍回合"
   }
  ],
  "fields": {
   "演示了什么": "机载双相机追踪、轨迹预测、统一全身 visuomotor RL；把真实相机噪声注入仿真，做约束 RL 和系统辨识。",
   "观看注意": "四足 + 臂，不是双足平衡问题；但感知噪声建模是这几组里最扎实的。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2505.22974"
   },
   {
    "label": "ETH 报道",
    "href": "https://ethz.ch/en/news-and-events/eth-news/news/2025/08/playing-badminton-against-a-robot.html"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "hamlet",
  "group": "legged",
  "groupTitle": "⑤ 四足与轮式 · 非人形参照",
  "title": "HAMLET：轮式底盘 + 机械臂",
  "badges": [
   "真机",
   "无代码",
   "轮式 + 臂",
   "arXiv 2504.17771"
  ],
  "mode": "adjacent",
  "code": "closed",
  "grade": "D",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "EcNfyipJLvk",
    "label": "移动击球与跨场景迁移"
   },
   {
    "type": "yt",
    "id": "JkaxUblCGz0",
    "label": "补充片段（项目页嵌入）"
   }
  ],
  "fields": {
   "演示了什么": "学习型操作 + 物理 locomotion 的混合控制，轮式底盘负责移动，机械臂负责挥拍。",
   "观看注意": "没有双足平衡和脚法，但“移动 + 击球”的任务分解可以借鉴。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2504.17771"
   },
   {
    "label": "项目页",
    "href": "https://dreamstarring.github.io/HAMLET/"
   }
  ],
  "nvideo": 2
 },
 {
  "id": "botminton",
  "group": "legged",
  "groupTitle": "⑤ 四足与轮式 · 非人形参照",
  "title": "Botminton：KUKA + 轮式 8 阶段课程",
  "badges": [
   "仿真",
   "代码，未声明许可",
   "KUKA iiwa + Allegro"
  ],
  "mode": "adjacent",
  "code": "open",
  "grade": "D",
  "humanoid": false,
  "media": [
   {
    "type": "img",
    "src": "media/botminton_showcase.png",
    "label": "训练后路径追踪回放（静帧）"
   }
  ],
  "fields": {
   "参考点": "抓拍 → 击球 → 落点 → 移动覆盖 → 自对弈的完整课程；球拍靠摩擦夹持、球有二次阻力；整半场覆盖时命中 62%、过网 31%、入靶 21%。",
   "观看注意": "只有静帧，没有视频；轮式 + 机械臂，课程设计比最终性能更有参考价值。"
  },
  "links": [
   {
    "label": "仓库",
    "href": "https://github.com/shashankdurgad/botminton"
   }
  ],
  "nvideo": 1
 },
 {
  "id": "humanx",
  "group": "general",
  "groupTitle": "⑥ 通用交互框架",
  "title": "HumanX：视频到人形交互技能",
  "badges": [
   "真机",
   "代码",
   "Unitree G1",
   "CoRL 2026"
  ],
  "mode": "adjacent",
  "code": "open",
  "grade": "D",
  "humanoid": false,
  "media": [
   {
    "type": "yt",
    "id": "-7VvoXrUlbE",
    "label": "项目页主视频（HumanPlus 基线片段）"
   }
  ],
  "fields": {
   "做了什么": "XGen 从单目视频生成物理可行的人形交互数据，XMimic 做统一模仿；论文在篮球、足球、羽毛球、搬运、对抗五类任务上评测，零样本迁到 G1。",
   "观看注意": "公开示例是篮球/足球/对抗，羽毛球只在论文指标里；仓库和项目页都没有羽毛球演示视频。"
  },
  "links": [
   {
    "label": "论文",
    "href": "https://arxiv.org/abs/2602.02473"
   },
   {
    "label": "仓库",
    "href": "https://github.com/wyhuai/HumanX"
   },
   {
    "label": "项目页",
    "href": "https://wyhuai.github.io/human-x/"
   }
  ],
  "nvideo": 1
 }
];

window.TOPICS=[{"id": "e2e", "num": "01", "title": "端到端全身 RL · 人形羽毛球", "desc": "从课程学习、全身控制到真实击球，观察端到端策略如何跨越仿真与真机。"}, {"id": "prior", "num": "02", "title": "动捕先验与技能分层 · 人形羽毛球", "desc": "以动捕、AMP 和技能分层降低学习难度，并评估训练链路的开放程度。"}, {"id": "perception", "num": "03", "title": "感知与评测平台", "desc": "从来球检测、轨迹预测到规则评测，补齐真正进入球场前缺少的基础设施。"}, {"id": "adjacent", "num": "04", "title": "相邻持拍运动 · 可迁移训练栈", "desc": "从乒乓球和网球迁移规划、预测、重定向与多机器人协调经验。"}, {"id": "legged", "num": "05", "title": "四足与轮式 · 非人形参照", "desc": "参考四足、轮式底盘与机械臂系统的感知噪声建模和任务分解。"}, {"id": "general", "num": "06", "title": "通用交互框架", "desc": "追踪从单目视频到通用人形交互技能的生成与模仿框架。"}];
window.INSIGHTS=[{"num": "01", "title": "真机多技能仍集中在少数项目", "body": "正手、反手、跳跃救球与连续人机回合同时出现，目前只有 CUHK 的公开素材覆盖。", "metric": "3", "unit": "项真机人形演示"}, {"num": "02", "title": "开源程度与演示质量不同步", "body": "可训练开源底座有限，最完整的真机演示并不一定有公开代码。", "metric": "2", "unit": "套可训练开源底座"}, {"num": "03", "title": "零样本迁移必须连同条件阅读", "body": "固定发球机、动捕场与短片段，都会限制结论的外推范围。", "metric": "0", "unit": "个无条件成立的结论"}, {"num": "04", "title": "预测器仍是系统能力的分水岭", "body": "Phybot 的对照实验显示，有无落点预测会带来明显成功率差异。", "metric": "19.6", "unit": "pp · 有无预测器的差距"}, {"num": "05", "title": "机载感知距离离开动捕场仍有缺口", "body": "移动相机下的检测、轨迹预测与全身控制尚未形成完整公开闭环。", "metric": "2", "unit": "条重点机载感知链路"}, {"num": "06", "title": "成功率、回合数与精选剪辑不能直接横比", "body": "当前缺少覆盖完整羽毛球任务的统一公共基准。", "metric": "6", "unit": "类主要评价维度"}];
