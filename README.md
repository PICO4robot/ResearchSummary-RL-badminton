# ResearchSummary-RL-badminton

在线页面：**https://pico4robot.github.io/ResearchSummary-RL-badminton/**

人形机器人羽毛球研究知识库。用“专题 → 项目档案 → 证据素材”的结构组织公开资料，把方法、指标、开放程度和观看注意分开呈现。页面是纯静态站点，全部视频、动图和封面在本地 `media/`；只有 10 段 YouTube 片段在点击后联网加载。

## 页面结构

- 研究概览：统计、研究地图、关键判断、最近更新、重点项目档案
- 项目库：按专题、载体、代码状态、证据等级筛选，支持搜索和排序
- 专题页：专题说明、项目集合、专题统计
- 项目档案：元数据、证据画廊、方法与结果、来源、编辑备注和观看注意
- 研究观察：跨项目的编辑判断和对应指标
- 证据并排对比：最多 3 个项目

路由使用 hash，GitHub Pages 无需额外回退配置：

```text
#/                     研究概览
#/library              项目库
#/projects/<id>        项目档案
#/topics/<id>          专题
#/insights             研究观察
#/library?pick=a,b&cmp=1  直接打开并排对比
```

## 本地运行

```bash
python3 -m http.server 8000 --bind 127.0.0.1
# 打开 http://127.0.0.1:8000/
```

或 `./start.sh`。

## 结构

```text
index.html            应用壳、侧栏、路由容器
styles.css            设计系统与响应式布局
app.js                hash 路由、筛选、证据画廊、对比
data.js               20 个项目、6 个专题、6 条观察
media/                本地视频、动图、静帧
media/thumbs/         YouTube 封面
media/posters/        本地视频首帧封面
source-online.html    早期单页版本，保留作对照
```

## 数据与可信度

每个项目包含 `title`、`group`、`mode`、`code`、`grade`、`media`、`fields`、`links`。`grade` 为证据等级：A 真机+代码，B 真机+论文，C 仅仿真/页面，D 相邻平台。A 只表示能查到代码，不代表第三方复现过。

- 真机 ≠ 可复现，精选片段 ≠ 平均能力。
- 论文数字取自 arXiv 摘要/正文，未独立复现。
- 评测口径跨论文不可直接比较，“观看注意”逐项标注局限。

## 来源与许可

页面代码、排版和数据整理以 MIT 许可发布（见 `LICENSE`）。视频、动图、封面版权归各原作者，来源和许可逐项列在 `NOTICE.md`。转载或再发布前请核对原项目许可，尤其是 AGPL-3.0 和未声明许可的仓库。

整理于 2026-12-11。
