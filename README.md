<div align="center">

<img src="icon.svg" width="96" height="96" alt="Gleam" />

# Gleam · 拾光

**一个住在 DSH 会话顶部的今日目标与全天日程抽屉。**

拾起目标，点亮今天 —— 目标 · 日程 · 复盘，全部留在本地。

[![GitHub](https://img.shields.io/badge/GitHub-gleam--dsh-24292f?logo=github)](https://github.com/spark779988/gleam-dsh)
[![Gitee](https://img.shields.io/badge/Gitee-gleam--dsh-c71d23?logo=gitee)](https://gitee.com/spark779988/gleam-dsh)
[![License](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.x-4d6bfe)](https://github.com/deepseek-ai)

</div>

---

## 这是什么

Gleam 是 **DeepSeek Harness（DSH）** 的一个界面插件。点开会话标题旁那枚暖色图标，右侧滑出一整块工作区：今天要做什么、几点做什么、这周完成得怎么样，以及一句写给自己看的日志。

它不替你思考，也不联网查资料，只做一件事：**把「今天」变成一个可以勾掉的东西。**

## 为什么是它

**不用离开对话。** 你正在和助手讨论某个任务，顺手点一下标题旁的图标就能记下来，不需要切到另一个 App、另一个标签页。

**数据在你自己机器上。** 任务、日程、日志写进 DSH 的 Domain Storage，跟着 profile 走。没有账号、没有云端同步、没有埋点。

**看起来不像一个待办工具。** 暖光与霓虹两套主题、开屏动画、会随时间变化的晨光、每 9 秒换一句的祝愿带（26 句中文 + 12 句英文，含毛姆、王尔德、木心、李白，以及「你若瞄准月亮，即使迷失，也会落在星河之间」）。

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

## 功能

### 今日 · 目标

- 一句话快速添加（回车即存），或切到「批量」一行一条地粘贴。
- 勾选完成 / 恢复、编辑、删除、备注、优先级（高/中/低）、可选截止时间。
- 重复规则：每天、工作日（自动跳过周末，服务端按日期生成实例）。
- 按分类分组，组头带进度条；可折叠；未完成任务不会自动跨天，想带过来要点顶部的「顺延」并确认。

### 今日 · 日程

- 一天时间轴，按小时刻度排列，支持添加、编辑、完成、删除。
- **学生模式**：导入课表（`周一 08:00-09:40 高等数学`），课堂与空闲时段会标出来，可以把目标直接排进空档。
- **工作模式**：设定上下班时间，超出时段的安排会给出提示。
- 时间冲突检测（重叠、与课堂冲突）、未填结束时间时给 30/60/90 分钟建议。
- 「正在进行 / 接下来」卡片带倒计时，可直接完成或编辑。

### 历史与复盘

- 历史：按天回看过去的目标与完成情况，保留每一天的原始清单与完成状态。
- 复盘：连续完成天数、整体完成率、本周完成率、分类分布、进度/卡点洞察。
- 日志：日、周、月、年四级，随时回看某一天写了什么。

### 模板

- **任务模板**：把常做的单条任务存成模板。
- **日程模板**：把一天的安排存成模板，按日期铺开。
- **计划模板**：把「今天的目标 + 日程」整体快照成工作日/周末/自定义模板，一键应用到任意一天。

### 外观与提醒

- 浅色（暖光）与深色（柔和霓虹）两套主题，独立于宿主，不跟随 DSH 主题。
- 开屏动画：晶体在细环中弹入、字标收拢，随后标题栏、标签页与内容依次上浮，全程约 0.8 秒；系统开启「减少动态效果」时整段关闭。
- 标签切换只做一次很短的位移淡入（240–260ms），不做整页快照，切换和普通重渲染一样快。
- 提醒：为任务设置到期时间，开启通知后 DSH 打开时会提示即将到期的事项。

## 下载

| 渠道 | 地址 | 说明 |
| --- | --- | --- |
| GitHub | <https://github.com/spark779988/gleam-dsh> | 主仓库，`Code → Download ZIP` |
| Gitee | <https://gitee.com/spark779988/gleam-dsh> | 国内镜像，速度快 |
| 插件市场 | DSH → 设置 → 插件 | 搜索 **Gleam**，一键安装（推荐） |
| 发布包 | 仓库 `Tags` / `Releases` 页 | 每个版本一个 tag，如 `v3.17.2` |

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

> 包标识仍是 `hungerg-daily-goals`。这是作者命名空间下的历史 id，为兼容已安装实例而保留，**不要改**；改了会让已有安装失联。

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
| 外观 | 浅色 / 深色，只影响这个抽屉 |
| 提醒 | 开关 + 提前分钟数（5/10/15/30/60）；首次需点「开启通知」授权浏览器通知 |
| 每日复盘 | 开关 + 提醒时间（默认 22:00），可「预览复盘」 |
| 日程模式 | 学生模式：课表 + 空闲时段；工作模式：上下班时间 |
| 分类 | 生活 / 大学课程 / 自主学习 / 其他 四个固定分类 + 自定义分类（可改图标与强调色） |
| 数据 | 一键导出 JSON 备份，或从备份恢复（覆盖当前数据） |

课表导入格式（学生模式）：

```text
周一 08:00-09:40 高等数学
周一 10:00-11:40 大学英语
周三 14:00-15:40 数据结构
```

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
| 让助手代劳 | 直接说「把倒垃圾加入今日任务」，助手会调用 `daily_tasks` 工具 |

## 工作原理

```text
┌──────────────────────────── DSH ────────────────────────────┐
│  client.js (React)              index.js (Host)             │
│  ├─ 会话标题旁入口  ──┐         ├─ Domain Storage           │
│  ├─ 右侧抽屉面板    ──┼─ HTTP ─▶│   hungerg_daily_tasks      │
│  └─ 主题 / 动效      │         ├─ /api/daily-tasks           │
│                       └────────▶└─ daily_tasks 工具（给助手）│
└──────────────────────────────────────────────────────────────┘
```

- **界面层**只通过本地 `/api/daily-tasks` 读写，不直接碰存储。
- **业务层**统一处理校验、迁移、顺延、重复任务实例化、日程冲突与复盘统计。
- **工具层**把同一套业务动作暴露给助手（`daily_tasks`），所以「你说一句」和「你点一下」是等价的。
- 不注入 `llm`，不调用模型，不做语音转写。

## 数据与隐私

- 数据只写入 DSH 的 Domain Storage（`hungerg_daily_tasks`），随 profile 备份/迁移。
- 除你自己在面板里填写并点击发送的 **飞书 Webhook 推送** 外，不发起任何网络请求；不采集、不上报。
- 「导出」只写到你选择的本地路径。

## 常见问题

**会不会把我的任务发到云端？**
不会。插件没有云端，也没有账号体系。

**和 DSH 自带的能力冲突吗？**
不冲突。它只占用会话标题右侧的一个图标位和一个浮层插槽。

**任务会自动带到第二天吗？**
不会。未完成的任务留在原日期，需要你在「顺延」卡片里确认后才带过来。

**能同时记日程和任务吗？**
可以，而且日程可以关联目标（`goalId`），点了日程就知道对应哪件目标。

**支持多设备吗？**
数据跟着 profile 走。把 profile 目录同步/迁移到另一台机器即可。

**为什么包名还叫 `hungerg-daily-goals`？**
历史 id，为了不中断已安装实例的更新，保留原名；项目对外叫 Gleam。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。最近几版：

- `3.17.x` —— 头部寄语改为「做事 + 文学」混合语料；标签切换改为纯 CSS 过渡（去掉整页快照，切换不再卡顿）
- `3.16.x` —— 修复切换时重复弹跳与旧画面残影
- `3.15.x` —— 头部新增可点击的轮播祝愿带
- `3.14.x` —— 全新晶体图标、开屏动画、入口按钮高光

## 开发

```powershell
node --check client.js

node test/service.test.mjs
node test/client-registration.test.mjs
node test/rollover.test.mjs
node test/schedule-link.test.mjs
node test/category-dynamic.test.mjs
```

测试不依赖任何框架，直接 `node 文件` 跑；覆盖业务规则、迁移、时区、重复任务、日程冲突、界面结构与文案边界。

## 路线图

- [ ] 周视图（一周的日程一屏看完）
- [ ] 任务拖拽排序 / 拖到日历上定时间
- [ ] 更细的统计（月度趋势、分类占比变化）
- [ ] 导出为 Markdown / ICS

## 贡献

Issue 和 PR 都欢迎。改动前建议先跑一遍上面的测试；界面改动请附一张前后对比图。

## License

[MIT](LICENSE) © 2026 Spark
