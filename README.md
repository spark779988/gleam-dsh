<div align="center">

<img src="icon.svg" width="96" height="96" alt="Gleam" />

# Gleam · 拾光

**一个住在 DSH 会话顶部的今日目标与全天日程抽屉。**

拾起目标，点亮今天 —— 目标 · 日程 · 复盘，全部留在本地。

纯本地 · 不调用模型 · 明暗双主题 · 开屏动画

[![GitHub](https://img.shields.io/badge/GitHub-gleam--dsh-24292f?logo=github)](https://github.com/spark779988/gleam-dsh)
[![Gitee](https://img.shields.io/badge/Gitee-gleam--dsh-c71d23?logo=gitee)](https://gitee.com/spark779988/gleam-dsh)
[![License](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)

</div>

---

## 它是什么

Gleam 是 DeepSeek Harness（DSH）的一个界面插件。点开会话标题旁那枚暖色图标，右侧滑出一整块工作区：今天要做什么、几点做什么、这周完成得怎么样，以及一句写给自己看的日志。

不联网、不调用模型、不上传任何内容。任务、日程、日志都存在 DSH 自己的 Domain Storage 里，跟着你的 profile 走。

## 界面

<table>
  <tr>
    <td align="center"><img src="docs/student-today.png" width="230" alt="学生 · 今日目标" /><br /><sub>学生 · 今日目标</sub></td>
    <td align="center"><img src="docs/worker-today.png" width="230" alt="工作者 · 今日目标" /><br /><sub>工作者 · 今日目标</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/student-schedule.png" width="230" alt="学生 · 全天日程" /><br /><sub>学生 · 全天日程</sub></td>
    <td align="center"><img src="docs/worker-schedule.png" width="230" alt="工作者 · 全天日程" /><br /><sub>工作者 · 全天日程</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/student-history.png" width="230" alt="学生 · 历史" /><br /><sub>学生 · 历史与统计</sub></td>
    <td align="center"><img src="docs/worker-history.png" width="230" alt="工作者 · 历史" /><br /><sub>工作者 · 历史与统计</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/student-review.png" width="230" alt="学生 · 复盘" /><br /><sub>学生 · 复盘</sub></td>
    <td align="center"><img src="docs/worker-review.png" width="230" alt="工作者 · 复盘" /><br /><sub>工作者 · 复盘</sub></td>
  </tr>
</table>

## 下载

| 渠道 | 地址 | 说明 |
| --- | --- | --- |
| GitHub | <https://github.com/spark779988/gleam-dsh> | 主仓库，`Code → Download ZIP` |
| Gitee | <https://gitee.com/spark779988/gleam-dsh> | 国内镜像，速度快 |
| 插件市场 | DSH → 设置 → 插件 | 搜索 **Gleam**，一键安装（推荐） |
| 发布包 | 仓库的 `Releases` / `标签` 页 | 每个版本对应一个 tag，如 `v3.17.2` |

## 安装

### 方式一：插件市场（推荐）

DSH 里打开「设置 → 插件」，搜索 **Gleam** 安装，刷新页面即可，不需要重启。

### 方式二：从仓库安装

```text
1. 下载：GitHub/Gitee → Code → Download ZIP，解压到例如 D:\plugins\gleam-dsh
   或 git clone https://gitee.com/spark779988/gleam-dsh.git
2. DSH →「设置 → 插件 → 添加」，选择该目录
   （或用 plugin_manager 的 install_bundle，目标写这个绝对路径）
3. 刷新 DSH 页面（Ctrl+F5），会话标题旁会出现暖色图标
```

> 包标识仍是 `hungerg-daily-goals`，这是作者命名空间下的历史 id，为兼容已安装实例而保留，**不要改**。

### 方式三：开发模式（软链）

```powershell
New-Item -ItemType Junction `
  -Path  "$env:DSH_PROFILE_DIR\node_modules\hungerg-daily-goals" `
  -Target "D:\plugins\gleam-dsh"
```

改 `client.js` 后刷新页面即生效；改 `index.js` 需要重启 DSH。

## 配置

打开面板 → 顶部 **设置** 标签：

| 项目 | 说明 |
| --- | --- |
| 外观 | 浅色 / 深色，只影响这个抽屉，不改变宿主主题 |
| 提醒 | 开关 + 提前分钟数（5/10/15/30/60）；首次需点「开启通知」授权浏览器通知 |
| 每日复盘 | 开关 + 提醒时间（默认 22:00），可「预览复盘」 |
| 日程模式 | 学生模式：导入课表后按课堂/空闲时段安排目标；工作模式：设定上下班时间 |
| 分类 | 四个固定分类（生活 / 大学课程 / 自主学习 / 其他）+ 自定义分类，可改图标与强调色 |
| 数据 | 一键导出 JSON 备份，或从备份恢复（覆盖当前数据） |

课表导入格式（学生模式）：

```text
周一 08:00-09:40 高等数学
周一 10:00-11:40 大学英语
周三 14:00-15:40 数据结构
```

## 功能

- **今日 · 目标**：一句话快速添加、批量粘贴多行、勾选完成、优先级、截止时间、每天/工作日重复；按分类分组并显示组内进度。
- **今日 · 日程**：一天时间轴，学生模式（课表、课堂与空闲时段）与工作模式（工作时间范围）；冲突检测、智能时长建议、关联目标。
- **历史**：按天翻看过去的目标与完成情况，保留每一天的原始清单。
- **复盘**：连续完成天数、整体完成率、本周完成率、分类分布、进度洞察，以及日/周/月/年四级日志。
- **模板**：任务模板、日程模板、整天计划模板（工作日/周末/自定义），一键铺到任意一天。
- **提醒**：为任务设置到期时间，DSH 打开时提示即将到期的事项。
- **外观**：暖光浅色与柔和霓虹深色两套主题，独立于宿主；打开面板有 0.8 秒开屏动画，系统开启「减少动态效果」时自动关闭。
- **切换**：五个标签之间只做一次很短的位移淡入，不做整页快照，切换和普通重渲染一样快。

## 使用

| 操作 | 怎么做 |
| --- | --- |
| 打开面板 | 点会话标题旁的暖色图标 |
| 快速添加 | 输入框写一句，回车 |
| 批量添加 | 点「批量」，一行一个任务 |
| 完成 / 恢复 | 点任务左侧的勾选框 |
| 顺延昨天 | 今日页顶部的顺延卡片，勾选后一键带过来 |
| 换一天 | 历史页左右箭头，或点日期 |
| 存成模板 | 任务右侧的模板图标，或模板页「保存今天」 |

## 项目结构

```text
gleam-dsh/
├── index.js              # Host 侧：存储 schema、业务逻辑、/api/daily-tasks、daily_tasks 工具
├── client.js             # Client 侧：React 面板、插槽注册、样式与动效
├── cordis.patch.yml      # 插件加载行
├── package.json          # dsh.bundle / dsh.client 声明
├── icon.svg              # 品牌图标
├── locale/               # 中英文案
├── test/                 # 业务与界面结构测试（node 直接运行）
└── docs/                 # 截图
```

## 开发

```powershell
node --check client.js

node test/service.test.mjs
node test/client-registration.test.mjs
node test/rollover.test.mjs
node test/schedule-link.test.mjs
node test/category-dynamic.test.mjs
```

## 隐私

- 不发起网络请求，不调用模型，不采集数据。
- 数据只写入 DSH 的 Domain Storage（`hungerg_daily_tasks`），随 profile 备份/迁移。
- 唯一的外网能力是「导出」时你自己选择保存的文件路径。

## License

[MIT](LICENSE) © 2026 Spark
