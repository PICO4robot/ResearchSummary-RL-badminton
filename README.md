# ResearchSummary-RL-badminton

在线页面：**https://pico4robot.github.io/ResearchSummary-RL-badminton/**

人形机器人羽毛球训练方案的公开演示视频横向对比。页面是纯静态站点，所有直链视频、动图、封面都在本地 `media/`，不依赖第三方播放器；只有 10 段 YouTube 片段在点击后联网加载。

## 功能

- 按“人形羽毛球 / 真机 / 仿真 / 有代码 / 相邻平台”筛选
- 关键词搜索，匹配项目、方法、结果和来源
- 卡片与表格两种视图，可按可信度、素材数量、名称排序
- 点击任意视频进入大图播放，支持 ←/→ 切换、Esc 关闭
- 勾选最多 4 个项目并排对比
- 深浅色切换；筛选条件写入 URL，可分享
- 深链：`?open=cuhk` 直接打开某项目视频，`?compare=phybot,cuhk&cmp=1` 打开对比

## 本地运行

```bash
python3 -m http.server 8000 --bind 127.0.0.1
# 打开 http://127.0.0.1:8000/
```

或 `./start.sh`。

## 结构

```text
index.html            页面骨架
styles.css            样式与响应式布局
app.js                筛选、搜索、灯箱、对比
data.js               20 个项目与 37 段素材的结构化数据
media/                本地视频、动图、静帧
media/thumbs/         YouTube 封面
media/posters/        本地视频首帧封面
source-online.html    早期远程嵌入版，保留作对照
```

## 数据

`data.js` 中每个项目包含 `title`、`group`、`mode`、`code`、`grade`、`media`、`fields`、`links`。`grade` 为可信度：A 真机+代码，B 真机+论文，C 仅仿真/页面，D 相邻平台。A 只表示能查到代码，不代表第三方复现过。

## 可信度与口径

- 真机 ≠ 可复现，精选片段 ≠ 平均能力。
- 论文数字取自 arXiv 摘要/正文，未独立复现。
- 评测口径跨论文不可直接比较，页面里的“观看注意”逐项标注了局限。

## 来源与许可

页面代码、排版和数据整理以 MIT 许可发布（见 `LICENSE`）。视频、动图、封面版权归各原作者，来源和许可逐项列在 `NOTICE.md`。转载或再发布前请核对原项目许可，尤其是 AGPL-3.0 和未声明许可的仓库。

整理于 2026-12-11。
