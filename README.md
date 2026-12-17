# 全球 AI 创意项目观察

[浏览公开网站](https://fengxiaolong886.github.io/AI-Innovation-Observatory/) · [项目库](https://fengxiaolong886.github.io/AI-Innovation-Observatory/#database)

直接打开 index.html 即可离线阅读。GitHub Pages 从 main 根目录发布。个人记录仅在当前浏览器的 localStorage 中，换设备、换域名或清理网站数据后无法读取。请勿把私人备注提交到仓库。

## 研究口径

首期按 GitHub Repository Search 的 created:>=2026-01-01 和 archived:false 查询，topic:ai 按星标排序，另在 education、science、3d、music 里用 AI 和 stars:5..600 补样。样本有主题标记和关注度偏差。Star 只作关注存量指标。仓库和源码链接见各篇。没有安装运行被调研项目。

data.js 是当前公开研究版，包含 projects、ideas、pages 和 titles。归档使用 snapshots/YYYY-MM-DD.json。按 GitHub 数字 ID 去重，改名保留同一记录。只比较恰好相隔 7 天和 30 天的采样，缺失或分母为零时增长率未知。活跃作者来自最近七天默认分支最多一百次提交。版本、工单和 PR 仅是样本，已关闭不等于已解决。数据采样约在北京时间 2026-12-17 07:56 至 08:00，各接口请求时间略有差异。

## 编辑流程

每次调查保留原有日期和证据，记录变更理由。核对代码、演示、外部服务与许可证，未验证的宣传单独标注。先查重再加入候选。六项评分由研究者填写，判断依据和项目数据一同归档。出现重大版本时检查是否需要重评。按周提取可尝试实验，按月和季比较不同领域，样本不足时不下结论。

人工审核后提交并推送 main。此仓库不运行定时任务。

## 同步与个人收藏

五个研究任务将每次新生成的可公开研究写入 Space，核对后通过 GitHub 连接提交独立的 _data/updates/YYYY-MM-DD-kind.json。GitHub Pages 使用 Jekyll 构建 feed.json，网页加载时按项目 ID 合并，首期数据保留为离线底稿。批次名用于防重和失败补发。请保留 Jekyll 构建。手工编辑和私人块不自动发布。个人项目库只读取当前浏览器的收藏，和全部研究档案分开。

批次须有 date、kind、pages、projects。kind 取 daily、weekly、tracking、monthly、ideas，baseline 用于首次导入。pages 以 1 到 7 为键，值是段落数组。projects 以 GitHub 数字 ID 和 repo 标识项目。参考首期 JSON。新增数据无需改动页面代码。
