import { randomUUID } from 'node:crypto'

// 纯本地插件：不注入模型、语音或远程 AI 服务。

const DOMAIN_NAME = 'hungerg_daily_tasks'
const STATE_KEY = 'current'
const TIME_ZONE = 'Asia/Shanghai'
const API_PATH = '/api/daily-tasks'
const REQUEST_BODY_LIMIT = 8 * 1024 * 1024
const PRIORITIES = new Set(['low', 'normal', 'high'])
const APPEARANCES = new Set(['light', 'dark'])
const JOURNAL_SCOPE_ORDER = ['daily', 'weekly', 'monthly', 'yearly']
const JOURNAL_SCOPES = new Set(JOURNAL_SCOPE_ORDER)
const REPEATS = new Set(['none', 'daily', 'weekdays'])
const SCHEDULE_MODES = new Set(['student', 'work'])
const PLAN_KINDS = new Set(['workday', 'weekend', 'custom'])
const CATEGORIES = new Set(['life', 'course', 'self', 'other'])
const CATEGORY_SOURCES = new Set(['auto', 'manual'])
const CATEGORY_TONES = new Set(['brand', 'success', 'warn', 'idle', 'error'])
const CUSTOM_CATEGORY_ID_RE = /^custom_[a-f0-9-]{36}$/
const FIXED_CATEGORY_META = [
  { id: 'life', name: '生活', icon: '🧹', tone: 'success', custom: false },
  { id: 'course', name: '大学课程', icon: '📚', tone: 'brand', custom: false },
  { id: 'self', name: '自主学习', icon: '🧠', tone: 'warn', custom: false },
  { id: 'other', name: '其他', icon: '📌', tone: 'idle', custom: false },
]
const LIFE_KEYWORDS = ['倒垃圾', '灌水', '擦药', '喷鞋', '喷床', '桌子整理', '洗衣', '洗内裤', '洗袜子', '打扫', '扫地', '拖地', '收拾', '内务', '生活', '做饭', '洗碗', '晒衣服']
const SELF_KEYWORDS = ['挖洞', '网安', '网络安全', 'ai news', 'github', 'agent', 'codex', '插件', '公众号', 'api key', '考研', '实践', '项目学习', '漏洞', 'ctf', '技术', '编程']
const COURSE_KEYWORDS = ['课程', '作业', '实验', '预习', '复习', '考试', '备考', '概率论', '物理', 'python', '数据结构', '数据科学', '课堂', '大学']
const AUTO_CATEGORY_BLUEPRINTS = [
  { name: '运动健身', icon: '🏃', tone: 'success', keywords: ['游泳', '跳绳', '运动', '健身', '跑步', '散步', '骑行', '篮球', '足球', '羽毛球', '乒乓球', '排球', '锻炼', '瑜伽', '俯卧撑', '引体向上', '打球', '舞蹈'] },
  { name: '工作事务', icon: '💼', tone: 'brand', keywords: ['工作', '会议', '汇报', '邮件', '客户', '策划', '执行', '开会', '部长', '年度总结', '报告', '项目进度', '答辩'] },
  { name: '健康医疗', icon: '🩺', tone: 'error', keywords: ['体检', '看病', '就医', '复诊', '医院', '牙齿', '牙医', '吃药', '复查'] },
  { name: '个人护理', icon: '🪒', tone: 'success', keywords: ['剪胡子', '剃须', '胡须', '剪指甲', '指甲', '美甲', '理发', '修眉', '刮胡子', '个人护理', '洗澡', '洗头'] },
  { name: '出行办事', icon: '🚇', tone: 'brand', keywords: ['出行', '乘车', '高铁', '飞机', '办事', '银行', '缴费', '快递', '取件', '报销'] },
  { name: '阅读资讯', icon: '📖', tone: 'warn', keywords: ['阅读', '读书', '看书', '文章', '资讯', '新闻', '博客', '公众号文章'] },
  { name: '社交沟通', icon: '💬', tone: 'brand', keywords: ['聊天', '沟通', '联系', '聚会', '约见', '拜访', '送礼', '送东西', '人情', '老师', '同学', '朋友'] },
  { name: '财务理财', icon: '💰', tone: 'warn', keywords: ['理财', '账单', '报销', '预算', '存款', '转账', '记账'] },
  { name: '娱乐休闲', icon: '🎮', tone: 'idle', keywords: ['游戏', '电影', '音乐', '娱乐', '休息', '追剧', '动漫', '听歌'] },
  { name: '手工创作', icon: '🎨', tone: 'warn', keywords: ['雕刻', '木工', '手工', '编织', '拼装', '模型', '绘画', '练字', '创作'] },
  { name: '家庭事务', icon: '🏠', tone: 'success', keywords: ['家庭', '家人', '家务', '采购', '冰箱', '收纳', '换床单'] },
  { name: '宠物照料', icon: '🐾', tone: 'success', keywords: ['宠物', '猫', '狗', '喂猫', '喂狗', '铲屎', '遛狗'] },
]
const FEISHU_NOTE_SUFFIX = ' · 来自飞书今日 goals'
const FEISHU_CREDENTIAL_KEY = 'hungerg-daily-goals/feishu-webhook'
const FEISHU_WEBHOOK_RE = /^https:\/\/open\.feishu\.cn\/open-apis\/bot\/v2\/hook\/[A-Za-z0-9_-]+$/
const FEISHU_PUSH_TIMEOUT_MS = 10_000
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const ISO_DATE_TIME_RE = /^(\d{4})-(\d{2})-(\d{2})T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/
const REVIEW_TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const SCHEDULE_TIME_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const SYSTEM_PROMPT_TEXT = '用户明确给出当天/每天任务、要求写入 DSH 会话顶部“拾光”快捷图标、查看/勾选/编辑/删除今日任务、查看历史或统计、管理分类或模板时，使用 daily_tasks 工具。先 list 检查；批量添加用 add_many；删除或修改需用户明确要求。普通未完成任务不会自动跨日顺延，只有用户明确确认时才用 carryover 顺延；daily/weekdays 重复任务会自动生成实例，工作日重复跳过周末。分类可用固定 id 或 board.categories 返回的自定义分类 id，category=auto 使用本地规则分类，未命中固定类型时会自动总结并创建自定义分类。任务可设置 dueAt（null 或带时区的 ISO 8601 时间）；board.settings 可查看提醒与每日复盘设置，settings_update 和 dailyReview_mark 只修改本地设置。全天日程用 schedule_save 新增或更新、schedule_delete 删除、schedule_set_completed 切换完成；日期默认今天，时间用 HH:mm，end 若填写须晚于 start。settings.schedule 设置 student/work 模式与工作起止时间（默认 student、09:00-18:00，workEnd 必须晚于 workStart）。timetable_save 用 weekday 1-7 的 entries 整体替换课表。schedule_template_save 从今日日程或直接字段保存日程模板，schedule_template_apply 按日期生成未完成日程，schedule_template_delete 删除。plan_template_save 将今日 tasks+schedule 快照为 workday/weekend/custom 计划模板，plan_template_apply 按日期批量生成未完成任务和日程，plan_template_delete 删除；应用日期默认今天。需要记录或删除日志时，用 journal_save 按日/周/月/年保存、journal_delete 按 id 删除；周/月/年自动归一到对应周期起点。导出恢复使用本地 /api/daily-tasks/export 与 /restore 接口。飞书同步只能由用户通过 UI/Host API 显式配置、授权和发送，daily_tasks 不提供同步动作；不要自动创建飞书任务、日程或发送消息。日程时间槽优先用 schedule_save 的 goalId 直接选择今日未完成目标，不让用户重复输入标题。'

function invalid(message) {
  throw new Error(message)
}

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function requiredString(value, label, maxLength) {
  if (typeof value !== 'string' || value.trim().length === 0) invalid(`${label} 不能为空`)
  const text = value.trim()
  if (text.length > maxLength) invalid(`${label} 不能超过 ${maxLength} 个字符`)
  return text
}

function optionalString(value, label, maxLength) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') invalid(`${label} 必须是文本`)
  const text = value.trim()
  if (text.length > maxLength) invalid(`${label} 不能超过 ${maxLength} 个字符`)
  return text
}

function validDate(value) {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false
  const parsed = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value
}

function inputDate(value, label = '日期') {
  if (!validDate(value)) invalid(`${label}必须是有效的 YYYY-MM-DD 日期`)
  return value
}

function validScheduleTime(value) {
  return typeof value === 'string' && SCHEDULE_TIME_RE.test(value)
}

function inputScheduleTime(value, label) {
  if (!validScheduleTime(value)) invalid(`${label}必须是 00:00-23:59 的 HH:mm 时间`)
  return value
}

function inputScheduleEnd(value, start) {
  if (value === undefined || value === null) return null
  const end = inputScheduleTime(value, '结束时间')
  if (end <= start) invalid('结束时间必须晚于开始时间')
  return end
}

function validIsoDateTime(value) {
  if (typeof value !== 'string') return false
  const match = ISO_DATE_TIME_RE.exec(value)
  if (match === null || !Number.isFinite(Date.parse(value))) return false
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth
}

function inputDueAt(value) {
  if (value === undefined || value === null) return null
  if (!validIsoDateTime(value)) invalid('到期时间必须是 null 或有效的 ISO 8601 时间字符串')
  return value
}

function defaultSettings() {
  return {
    appearance: 'light',
    reminders: { enabled: false, leadMinutes: 30 },
    dailyReview: { enabled: false, time: '21:30', lastPreviewDate: null },
    schedule: { mode: 'student', workStart: '09:00', workEnd: '18:00' },
    sync: { feishu: { enabled: false, authorizedAt: null, lastSentAt: null } },
  }
}

function nullableIsoDateTime(value) {
  return value === null ? null : validIsoDateTime(value) ? value : null
}

function normalizeSettings(value) {
  const defaults = defaultSettings()
  if (!isRecord(value)) return defaults
  const reminders = isRecord(value.reminders) ? value.reminders : {}
  const dailyReview = isRecord(value.dailyReview) ? value.dailyReview : {}
  const schedule = isRecord(value.schedule) ? value.schedule : {}
  const sync = isRecord(value.sync) ? value.sync : {}
  const feishu = isRecord(sync.feishu) ? sync.feishu : {}
  const scheduleMode = SCHEDULE_MODES.has(schedule.mode) ? schedule.mode : defaults.schedule.mode
  const workStart = validScheduleTime(schedule.workStart) ? schedule.workStart : defaults.schedule.workStart
  const workEnd = validScheduleTime(schedule.workEnd) ? schedule.workEnd : defaults.schedule.workEnd
  return {
    appearance: APPEARANCES.has(value.appearance) ? value.appearance : defaults.appearance,
    reminders: {
      enabled: typeof reminders.enabled === 'boolean' ? reminders.enabled : defaults.reminders.enabled,
      leadMinutes: Number.isInteger(reminders.leadMinutes) && reminders.leadMinutes >= 1 && reminders.leadMinutes <= 10080
        ? reminders.leadMinutes
        : defaults.reminders.leadMinutes,
    },
    dailyReview: {
      enabled: typeof dailyReview.enabled === 'boolean' ? dailyReview.enabled : defaults.dailyReview.enabled,
      time: typeof dailyReview.time === 'string' && REVIEW_TIME_RE.test(dailyReview.time) ? dailyReview.time : defaults.dailyReview.time,
      lastPreviewDate: validDate(dailyReview.lastPreviewDate) ? dailyReview.lastPreviewDate : null,
    },
    schedule: workEnd > workStart
      ? { mode: scheduleMode, workStart, workEnd }
      : { ...defaults.schedule },
    sync: {
      feishu: {
        enabled: typeof feishu.enabled === 'boolean' ? feishu.enabled : false,
        authorizedAt: nullableIsoDateTime(feishu.authorizedAt),
        lastSentAt: nullableIsoDateTime(feishu.lastSentAt),
      },
    },
  }
}

function validateSettings(settings) {
  if (!isRecord(settings) || !isRecord(settings.reminders) || !isRecord(settings.dailyReview) || !isRecord(settings.schedule) || !isRecord(settings.sync) || !isRecord(settings.sync.feishu)) invalid('任务面板设置无效')
  if (!APPEARANCES.has(settings.appearance)) invalid('外观模式只能是 light 或 dark')
  if (typeof settings.reminders.enabled !== 'boolean') invalid('提醒开关必须是布尔值')
  if (!Number.isInteger(settings.reminders.leadMinutes) || settings.reminders.leadMinutes < 1 || settings.reminders.leadMinutes > 10080) invalid('提前提醒时间必须是 1 到 10080 的整数')
  if (typeof settings.dailyReview.enabled !== 'boolean') invalid('每日复盘开关必须是布尔值')
  if (typeof settings.dailyReview.time !== 'string' || !REVIEW_TIME_RE.test(settings.dailyReview.time)) invalid('每日复盘时间必须是 HH:mm')
  if (settings.dailyReview.lastPreviewDate !== null && !validDate(settings.dailyReview.lastPreviewDate)) invalid('每日复盘预览日期无效')
  if (!SCHEDULE_MODES.has(settings.schedule.mode)) invalid('日程模式只能是 student 或 work')
  if (!validScheduleTime(settings.schedule.workStart)) invalid('工作开始时间必须是 HH:mm')
  if (!validScheduleTime(settings.schedule.workEnd)) invalid('工作结束时间必须是 HH:mm')
  if (settings.schedule.workEnd <= settings.schedule.workStart) invalid('工作结束时间必须晚于工作开始时间')
  if (typeof settings.sync.feishu.enabled !== 'boolean') invalid('飞书同步开关必须是布尔值')
  if (settings.sync.feishu.authorizedAt !== null && !validIsoDateTime(settings.sync.feishu.authorizedAt)) invalid('飞书同步授权时间无效')
  if (settings.sync.feishu.lastSentAt !== null && !validIsoDateTime(settings.sync.feishu.lastSentAt)) invalid('飞书同步发送时间无效')
  return settings
}

function settingsPatch(raw) {
  const source = raw.settings === undefined ? { reminders: raw.reminders, dailyReview: raw.dailyReview, schedule: raw.schedule, appearance: raw.appearance } : raw.settings
  if (!isRecord(source)) invalid('settings 必须是对象')
  const allowedRoot = new Set(['appearance', 'reminders', 'dailyReview', 'schedule'])
  if (Object.keys(source).some((key) => !allowedRoot.has(key))) invalid('settings 包含不支持的设置项')
  const patch = {}
  const allowedSections = {
    reminders: new Set(['enabled', 'leadMinutes']),
    dailyReview: new Set(['enabled', 'time']),
    schedule: new Set(['mode', 'workStart', 'workEnd']),
  }
  for (const section of Object.keys(allowedSections)) {
    if (source[section] === undefined) continue
    if (!isRecord(source[section])) invalid(`${section} 设置必须是对象`)
    if (Object.keys(source[section]).some((key) => !allowedSections[section].has(key))) invalid(`${section} 包含不支持的设置项`)
    if (Object.keys(source[section]).length > 0) patch[section] = { ...source[section] }
  }
  if (source.appearance !== undefined) {
    if (!APPEARANCES.has(source.appearance)) invalid('外观模式只能是 light 或 dark')
    patch.appearance = source.appearance
  }
  if (patch.reminders?.enabled !== undefined && typeof patch.reminders.enabled !== 'boolean') invalid('提醒开关必须是布尔值')
  if (patch.reminders?.leadMinutes !== undefined && (!Number.isInteger(patch.reminders.leadMinutes) || patch.reminders.leadMinutes < 1 || patch.reminders.leadMinutes > 10080)) invalid('提前提醒时间必须是 1 到 10080 的整数')
  if (patch.dailyReview?.enabled !== undefined && typeof patch.dailyReview.enabled !== 'boolean') invalid('每日复盘开关必须是布尔值')
  if (patch.dailyReview?.time !== undefined && (typeof patch.dailyReview.time !== 'string' || !REVIEW_TIME_RE.test(patch.dailyReview.time))) invalid('每日复盘时间必须是 HH:mm')
  if (patch.schedule?.mode !== undefined && !SCHEDULE_MODES.has(patch.schedule.mode)) invalid('日程模式只能是 student 或 work')
  if (patch.schedule?.workStart !== undefined && !validScheduleTime(patch.schedule.workStart)) invalid('工作开始时间必须是 HH:mm')
  if (patch.schedule?.workEnd !== undefined && !validScheduleTime(patch.schedule.workEnd)) invalid('工作结束时间必须是 HH:mm')
  if (patch.schedule?.workStart !== undefined && patch.schedule.workEnd !== undefined && patch.schedule.workEnd <= patch.schedule.workStart) invalid('工作结束时间必须晚于工作开始时间')
  if (Object.keys(patch).length === 0) invalid('settings 至少包含一个可修改项')
  return patch
}

function addDays(date, amount) {
  const parsed = new Date(`${date}T00:00:00.000Z`)
  parsed.setUTCDate(parsed.getUTCDate() + amount)
  return parsed.toISOString().slice(0, 10)
}

function customCategoriesOf(board) {
  return Array.isArray(board?.customCategories) ? board.customCategories : []
}

function templatesOf(board) {
  return Array.isArray(board?.templates) ? board.templates : []
}

function journalOf(board) {
  return Array.isArray(board?.journal) ? board.journal : []
}

function journalArchiveOf(board) {
  return JOURNAL_SCOPE_ORDER.map((scope) => {
    const all = journalOf(board).filter((entry) => entry.scope === scope).sort((a, b) => b.period.localeCompare(a.period))
    return { scope, entries: all.slice(0, 100), hasMore: all.length > 100 }
  })
}

function scheduleOf(board) {
  return Array.isArray(board?.schedule) ? board.schedule : []
}

function timetableOf(board) {
  return Array.isArray(board?.timetable) ? board.timetable : []
}

function scheduleTemplatesOf(board) {
  return Array.isArray(board?.scheduleTemplates) ? board.scheduleTemplates : []
}

function planTemplatesOf(board) {
  return Array.isArray(board?.planTemplates) ? board.planTemplates : []
}

function categoryKnown(board, id) {
  return CATEGORIES.has(id) || customCategoriesOf(board).some((category) => category.id === id)
}

function allCategories(board) {
  const dismissed = dismissedCategoryNames(board)
  return [...FIXED_CATEGORY_META, ...customCategoriesOf(board).filter((category) => !dismissed.has(category.name.toLocaleLowerCase('zh-CN')))]
}

function validateCustomCategory(category) {
  if (!isRecord(category)) invalid('自定义分类必须是对象')
  if (typeof category.id !== 'string' || !CUSTOM_CATEGORY_ID_RE.test(category.id)) invalid('自定义分类 id 无效')
  const name = requiredString(category.name, '分类名称', 20)
  const icon = optionalString(category.icon, '分类图标', 8) || '🏷️'
  if (!CATEGORY_TONES.has(category.tone)) invalid('分类颜色无效')
  if (typeof category.createdAt !== 'string' || Number.isNaN(Date.parse(category.createdAt))) invalid('分类创建时间无效')
  return { ...category, name, icon }
}

function fixedCategoryOf(task) {
  const text = `${task?.notes ?? ''} ${task?.title ?? ''}`
  if (text.includes('🧹 生活')) return 'life'
  if (text.includes('📚 大学课程')) return 'course'
  if (text.includes('🧠 自主学习')) return 'self'
  const normalized = text.toLowerCase()
  if (LIFE_KEYWORDS.some((keyword) => normalized.includes(keyword))) return 'life'
  if (SELF_KEYWORDS.some((keyword) => normalized.includes(keyword))) return 'self'
  if (COURSE_KEYWORDS.some((keyword) => normalized.includes(keyword))) return 'course'
  return 'other'
}

function autoCategoryLabel() {
  return '综合事务'
}

function dismissedCategoryNames(board) {
  return new Set((Array.isArray(board?.dismissedAutoCategories) ? board.dismissedAutoCategories : []).map((name) => name.trim().toLocaleLowerCase('zh-CN')))
}

const CATEGORY_ICON_RULES = [
  ['跳绳', '🪢'], ['呼啦圈', '⭕'], ['平板支撑', '🧘'], ['俯卧撑', '🏋️'], ['引体向上', '🏋️'],
  ['篮球', '🏀'], ['足球', '⚽'], ['排球', '🏐'], ['网球', '🎾'], ['乒乓球', '🏓'], ['羽毛球', '🏸'],
  ['跑步', '🏃'], ['慢跑', '🏃'], ['散步', '🚶'], ['游泳', '🏊'], ['冲浪', '🏄'], ['滑雪', '⛷️'], ['溜冰', '⛸️'],
  ['骑行', '🚴'], ['爬山', '⛰️'], ['徒步', '🥾'], ['钓鱼', '🎣'], ['射箭', '🏹'], ['拳击', '🥊'], ['跆拳道', '🥋'],
  ['滑板', '🛹'], ['蹦床', '🤸'], ['舞蹈', '💃'], ['健身', '🏋️'], ['举重', '🏋️'], ['瑜伽', '🧘'], ['运动', '🏃'],
  ['吃饭', '🍚'], ['用餐', '🍽️'], ['早餐', '🥐'], ['午餐', '🍱'], ['晚餐', '🍲'], ['干饭', '🍚'], ['美食', '😋'],
  ['做饭', '🍳'], ['烹饪', '🍳'], ['洗碗', '🍽️'], ['饮食', '🍴'], ['水果', '🍎'], ['蔬菜', '🥬'], ['零食', '🍪'],
  ['喝水', '💧'], ['饮水', '💧'], ['咖啡', '☕'], ['奶茶', '🧋'], ['喝茶', '🍵'], ['饮料', '🥤'],
  ['数学', '📐'], ['概率论', '📊'], ['统计学', '📈'], ['物理', '🔬'], ['化学', '🧪'], ['生物', '🧬'], ['计算机', '💻'],
  ['python', '🐍'], ['编程', '💻'], ['代码', '💻'], ['软件开发', '🛠️'], ['人工智能', '🤖'], ['机器学习', '🤖'],
  ['agent', '🧠'], ['数据结构', '🗄️'], ['数据库', '🗄️'], ['数据科学', '📊'], ['数据分析', '📊'],
  ['英语', '🔤'], ['口语', '🗣️'], ['语言学习', '🗣️'], ['翻译', '🔤'], ['语文', '📖'], ['历史', '🏛️'], ['地理', '🌍'],
  ['法律', '⚖️'], ['经济', '💹'], ['金融', '💰'], ['政治', '🗳️'], ['哲学', '🧠'], ['心理', '🧠'],
  ['作业', '📝'], ['考试', '📝'], ['备考', '📚'], ['复习', '📚'], ['预习', '📖'], ['课程', '📚'], ['学习', '📚'],
  ['阅读', '📖'], ['读书', '📖'], ['写作', '✍️'], ['书法', '🖌️'], ['练字', '🖌️'], ['绘画', '🎨'], ['摄影', '📷'],
  ['拍照', '📷'], ['相机', '📷'], ['音乐', '🎵'], ['吉他', '🎸'], ['钢琴', '🎹'], ['小提琴', '🎻'], ['唱歌', '🎤'], ['听歌', '🎧'],
  ['电影', '🎬'], ['追剧', '📺'], ['动漫', '🎌'], ['游戏', '🎮'], ['娱乐', '🎮'],
  ['工作', '💼'], ['职场', '💼'], ['会议', '🗓️'], ['汇报', '📊'], ['邮件', '📧'], ['客户', '🤝'], ['策划', '📋'],
  ['管理', '📋'], ['执行', '⚙️'], ['测试', '🔍'], ['发布', '🚀'], ['研究', '🔬'], ['实验', '🧪'], ['设计', '🎨'],
  ['竞赛', '🏆'], ['比赛', '🏆'], ['项目', '🧩'], ['插件', '🧩'], ['开发', '💻'],
  ['倒垃圾', '🗑️'], ['垃圾', '🗑️'], ['灌水', '💧'], ['打扫', '🧹'], ['扫地', '🧹'], ['拖地', '🧹'], ['整理', '🧹'],
  ['洗衣', '🧺'], ['洗衣服', '🧺'], ['洗袜子', '🧦'], ['收纳', '📦'], ['采购', '🛒'], ['购物', '🛍️'], ['快递', '📦'],
  ['洗澡', '🚿'], ['洗头', '🚿'], ['刷牙', '🪥'], ['护肤', '🧴'], ['剪胡子', '🪒'], ['剃须', '🪒'], ['剪指甲', '💅'],
  ['美甲', '💅'], ['理发', '✂️'], ['修眉', '✂️'], ['护理', '🧴'], ['睡觉', '😴'], ['休息', '☕'],
  ['旅行', '🧳'], ['旅游', '🧳'], ['出行', '🚇'], ['开车', '🚗'], ['打车', '🚕'], ['高铁', '🚄'], ['飞机', '✈️'],
  ['银行', '🏦'], ['报销', '🧾'], ['记账', '📒'], ['理财', '💰'], ['财务', '💰'], ['预算', '💰'],
  ['社交', '💬'], ['沟通', '💬'], ['聚会', '🥳'], ['拜访', '🤝'], ['送礼', '🎁'], ['联系', '📱'], ['电话', '📞'],
  ['宠物', '🐾'], ['养猫', '🐱'], ['养狗', '🐶'], ['猫', '🐱'], ['狗', '🐶'], ['动物', '🐾'],
  ['雕刻', '🪵'], ['木工', '🪚'], ['手工', '🧵'], ['编织', '🧶'], ['拼装', '🧩'], ['模型', '🧩'], ['创作', '✍️'],
  ['看花', '🌸'], ['赏花', '🌸'], ['花展', '🌸'], ['种花', '🌸'], ['园艺', '🌱'], ['逛公园', '🌳'], ['公园', '🌳'],
  ['出去玩', '🎡'], ['出游', '🎡'], ['游乐园', '🎡'], ['游乐场', '🎡'], ['野餐', '🧺'], ['露营', '⛺'], ['看海', '🌊'], ['看星星', '🌟'],
  ['看日出', '🌅'], ['看日落', '🌇'], ['逛街', '🛍️'], ['看展', '🖼️'],
  ['环保', '🌱'], ['公益', '🤝'], ['志愿', '🤝'],
  ['健康', '🩺'], ['医疗', '🩺'], ['看病', '🩺'], ['体检', '🩺'], ['复诊', '🏥'], ['吃药', '💊'], ['牙齿', '🦷'], ['伤口', '🩹'],
  ['家庭', '🏠'], ['家人', '👨‍👩‍👧'], ['家务', '🧹'], ['收纳整理', '📦'],
  ['综合', '🧭'], ['杂项', '🧭'], ['其他', '🧭'], ['未分类', '🧭'],
]
function categoryIconForName(name) {
  const raw = String(name ?? '').normalize('NFKC').trim()
  const explicit = raw.match(/^(\p{Extended_Pictographic}\uFE0F?)/u)?.[1]
  if (explicit) return explicit
  const blueprint = AUTO_CATEGORY_BLUEPRINTS.find((category) => category.name === raw)
  if (blueprint) return blueprint.icon
  const text = raw.toLocaleLowerCase('zh-CN')
  let best = null
  for (const [keyword, icon] of CATEGORY_ICON_RULES) {
    const normalizedKeyword = keyword.toLocaleLowerCase('zh-CN')
    if (!text.includes(normalizedKeyword)) continue
    if (best === null || normalizedKeyword.length > best.keyword.length) best = { keyword: normalizedKeyword, icon }
  }
  if (best) return best.icon
  return '✨'
}

function ensureAutoCategory(board, task, now) {
  const text = `${task?.notes ?? ''} ${task?.title ?? ''}`.toLowerCase()
  const reusable = customCategoriesOf(board).find((category) => category.autoManaged && Array.isArray(category.keywords) && category.keywords.some((keyword) => text.includes(keyword)))
  if (reusable !== undefined) return reusable.id
  const blueprint = AUTO_CATEGORY_BLUEPRINTS.find((candidate) => candidate.keywords.some((keyword) => text.includes(keyword)))
  const name = blueprint?.name ?? autoCategoryLabel()
  if (dismissedCategoryNames(board).has(name.toLocaleLowerCase('zh-CN'))) return 'other'
  const existing = customCategoriesOf(board).find((category) => category.name === name)
  if (existing !== undefined) return existing.id
  const tones = ['brand', 'success', 'warn', 'idle', 'error']
  const category = {
    id: `custom_${randomUUID()}`,
    name,
    icon: blueprint?.icon ?? categoryIconForName(name),
    tone: blueprint?.tone ?? tones[customCategoriesOf(board).length % tones.length],
    custom: true,
    autoManaged: true,
    keywords: blueprint?.keywords ?? [],
    createdAt: now,
  }
  board.customCategories.push(category)
  return category.id
}

function pruneUnusedAutoCategories(board) {
  const used = new Set(board.tasks.map((task) => task.category))
  for (const template of templatesOf(board)) used.add(template.category)
  for (const plan of planTemplatesOf(board)) {
    if (!isRecord(plan) || !Array.isArray(plan.goals)) continue
    for (const goal of plan.goals) if (isRecord(goal)) used.add(goal.category)
  }
  const before = customCategoriesOf(board).length
  const dismissed = dismissedCategoryNames(board)
  const broadNames = new Set(AUTO_CATEGORY_BLUEPRINTS.map((category) => category.name))
  for (const category of customCategoriesOf(board)) {
    if (used.has(category.id) || !category.autoManaged || broadNames.has(category.name)) continue
    const legacyLabel = ['🗂️', '📁', '🏷️'].includes(category.icon)
    if (legacyLabel && !dismissed.has(category.name.toLocaleLowerCase('zh-CN'))) {
      board.dismissedAutoCategories.push(category.name)
      board.dismissedAutoCategories = board.dismissedAutoCategories.slice(-200)
      dismissed.add(category.name.toLocaleLowerCase('zh-CN'))
    }
  }
  board.customCategories = customCategoriesOf(board).filter((category) => !category.autoManaged || used.has(category.id))
  return (before - board.customCategories.length) + (board.dismissedAutoCategories.length > 200 ? 1 : 0)
}

function inferCategory(task, board = null, now = new Date().toISOString()) {
  const fixed = fixedCategoryOf(task)
  if (fixed !== 'other') return fixed
  return board === null ? 'other' : ensureAutoCategory(board, task, now)
}

function categorySignatureOf(task) {
  return `${task?.title ?? ''}\u0000${task?.notes ?? ''}`
}

function normalizeIdentityText(value, stripEmoji = false) {
  const raw = String(value ?? '').normalize('NFKC')
  let cleaned = (stripEmoji ? raw.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, ' ') : raw)
    .replace(/\s+/g, ' ')
    .replace(/^[\s:：,，.。!！?？]+|[\s:：,，.。!！?？]+$/g, '')
    .trim()
    .toLocaleLowerCase('zh-CN')
  if (!stripEmoji) cleaned = cleaned.replace(/^用户\s*\d{1,2}\/\d{1,2}\s*清单新增\s*[；;，,\s]*/u, '').trim()
  return cleaned || raw.trim().toLocaleLowerCase('zh-CN')
}

function titleIdentity(task) {
  return normalizeIdentityText(task?.title, true)
}

function taskIdentity(task) {
  return `${task?.category ?? 'other'}\u0000${titleIdentity(task)}\u0000${normalizeIdentityText(task?.notes)}`
}

function migrateBoardInPlace(board, now = new Date().toISOString()) {
  if (!isRecord(board) || !Array.isArray(board.tasks)) return false
  let changed = false
  if (board.customCategories === undefined) {
    board.customCategories = []
    changed = true
  }
  if (board.dismissedAutoCategories === undefined) {
    board.dismissedAutoCategories = []
    changed = true
  } else if (!Array.isArray(board.dismissedAutoCategories) || board.dismissedAutoCategories.some((name) => typeof name !== 'string' || name.trim().length === 0 || name.length > 20)) {
    invalid('已删除自动分类列表无效')
  }
  if (board.templates === undefined) {
    board.templates = []
    changed = true
  }
  if (board.journal === undefined) {
    board.journal = []
    changed = true
  } else if (Array.isArray(board.journal)) {
    for (const entry of board.journal) {
      if (!isRecord(entry)) continue
      for (const field of ['summary', 'reminder', 'next']) {
        if (typeof entry[field] !== 'string') continue
        const text = entry[field].trim()
        if (text.length > 2000) invalid(`日志${field === 'summary' ? '总结' : field === 'reminder' ? '提醒' : '计划'}不能超过 2000 个字符`)
        if (entry[field] !== text) {
          entry[field] = text
          changed = true
        }
      }
    }
  }
  if (board.schedule === undefined) {
    board.schedule = []
    changed = true
  } else if (Array.isArray(board.schedule)) {
    for (const entry of board.schedule) {
      if (!isRecord(entry) || entry.goalId !== undefined) continue
      entry.goalId = null
      changed = true
    }
  }
  for (const field of ['timetable', 'scheduleTemplates', 'planTemplates']) {
    if (board[field] === undefined) {
      board[field] = []
      changed = true
    }
  }
  for (const template of scheduleTemplatesOf(board)) {
    if (!isRecord(template) || template.sourceScheduleId !== undefined) continue
    template.sourceScheduleId = null
    changed = true
  }
  if (board.carryoverDismissedDate === undefined) {
    board.carryoverDismissedDate = null
    changed = true
  }
  const settings = normalizeSettings(board.settings)
  if (JSON.stringify(board.settings) !== JSON.stringify(settings)) {
    board.settings = settings
    changed = true
  }
  for (const task of board.tasks) {
    if (!isRecord(task)) continue
    if (task.dueAt === undefined) {
      task.dueAt = null
      changed = true
    }
    if (task.notes === undefined || task.notes === null) {
      task.notes = ''
      changed = true
    }
    if (task.carriedFrom === undefined) {
      task.carriedFrom = null
      changed = true
    }
    if (task.completedAt === undefined) {
      task.completedAt = null
      changed = true
    }
    let sourceCategory
    if (typeof task.notes === 'string' && task.notes.endsWith(FEISHU_NOTE_SUFFIX)) {
      const sourceGroup = task.notes.slice(0, -FEISHU_NOTE_SUFFIX.length).trim()
      sourceCategory = sourceGroup === '🧹 生活' ? 'life' : sourceGroup === '📚 大学课程' ? 'course' : sourceGroup === '🧠 自主学习' ? 'self' : undefined
      task.notes = ['🧹 生活', '📚 大学课程', '🧠 自主学习'].includes(sourceGroup) ? '' : sourceGroup
      changed = true
    }
    if (!categoryKnown(board, task.category) || !CATEGORY_SOURCES.has(task.categorySource)) {
      const preserved = categoryKnown(board, task.category) && task.category !== 'other'
      task.category = preserved ? task.category : sourceCategory ?? inferCategory(task, board, now)
      task.categorySource = preserved || sourceCategory !== undefined ? 'manual' : 'auto'
      task.categorySignature = categorySignatureOf(task)
      changed = true
    }
    if (task.categorySource === 'auto') {
      const inferred = inferCategory(task, board, now)
      const signature = categorySignatureOf(task)
      if (task.category !== inferred || task.categorySignature !== signature) {
        task.category = inferred
        task.categorySignature = signature
        changed = true
      }
    }
  }
  for (const template of Array.isArray(board.templates) ? board.templates : []) {
    if (!isRecord(template)) continue
    if (template.dueAt === undefined) {
      template.dueAt = null
      changed = true
    }
    if (template.notes === undefined || template.notes === null) {
      template.notes = ''
      changed = true
    }
    if (template.sourceTaskId === undefined) {
      template.sourceTaskId = null
      changed = true
    }
    if (!categoryKnown(board, template.category) || !CATEGORY_SOURCES.has(template.categorySource)) {
      const preserved = categoryKnown(board, template.category) && template.category !== 'other'
      template.category = preserved ? template.category : inferCategory(template, board, now)
      template.categorySource = preserved ? 'manual' : 'auto'
      template.categorySignature = categorySignatureOf(template)
      changed = true
    }
    if (template.categorySource === 'auto') {
      const inferred = inferCategory(template, board, now)
      const signature = categorySignatureOf(template)
      if (template.category !== inferred || template.categorySignature !== signature) {
        template.category = inferred
        template.categorySignature = signature
        changed = true
      }
    }
  }
  if (pruneUnusedAutoCategories(board) > 0) changed = true
  for (const category of customCategoriesOf(board)) {
    if (!['🏷️', '📁', '🗂️'].includes(category.icon)) continue
    category.icon = categoryIconForName(category.name)
    changed = true
  }
  return changed
}

function validateTask(task) {
  if (!isRecord(task)) invalid('任务记录必须是对象')
  if (typeof task.id !== 'string' || task.id.length === 0 || task.id.length > 100) invalid('任务 id 无效')
  if (typeof task.seriesId !== 'string' || task.seriesId.length === 0 || task.seriesId.length > 100) invalid('任务系列 id 无效')
  if (!validDate(task.date)) invalid('任务日期无效')
  if (task.dueAt !== null && !validIsoDateTime(task.dueAt)) invalid('到期时间必须是 null 或有效的 ISO 8601 时间字符串')
  if (typeof task.title !== 'string' || task.title.trim().length === 0 || task.title.length > 200) invalid('任务标题无效')
  if (typeof task.notes !== 'string' || task.notes.length > 2000) invalid('任务备注无效')
  if (task.category !== undefined && !CATEGORIES.has(task.category) && !CUSTOM_CATEGORY_ID_RE.test(task.category)) invalid('任务分类无效')
  if (task.categorySource !== undefined && !CATEGORY_SOURCES.has(task.categorySource)) invalid('任务分类来源无效')
  if (task.categorySignature !== undefined && typeof task.categorySignature !== 'string') invalid('任务分类签名无效')
  if (!PRIORITIES.has(task.priority)) invalid('任务优先级无效')
  if (!REPEATS.has(task.repeat)) invalid('任务重复规则无效')
  if (typeof task.completed !== 'boolean') invalid('任务完成状态无效')
  if (task.completedAt !== null && task.completedAt !== undefined && (typeof task.completedAt !== 'string' || Number.isNaN(Date.parse(task.completedAt)))) invalid('任务完成时间无效')
  if (typeof task.createdAt !== 'string' || Number.isNaN(Date.parse(task.createdAt))) invalid('任务创建时间无效')
  if (typeof task.updatedAt !== 'string' || Number.isNaN(Date.parse(task.updatedAt))) invalid('任务更新时间无效')
  if (task.carriedFrom !== null && task.carriedFrom !== undefined && (typeof task.carriedFrom !== 'string' || task.carriedFrom.length === 0)) invalid('任务顺延来源无效')
  return task
}

function validateTemplate(template) {
  if (!isRecord(template)) invalid('任务模板必须是对象')
  if (typeof template.id !== 'string' || template.id.length === 0 || template.id.length > 100) invalid('任务模板 id 无效')
  if (template.dueAt !== null && !validIsoDateTime(template.dueAt)) invalid('到期时间必须是 null 或有效的 ISO 8601 时间字符串')
  if (typeof template.title !== 'string' || template.title.trim().length === 0 || template.title.length > 200) invalid('任务模板标题无效')
  if (typeof template.notes !== 'string' || template.notes.length > 2000) invalid('任务模板备注无效')
  if (typeof template.category !== 'string') invalid('任务模板分类无效')
  if (!CATEGORY_SOURCES.has(template.categorySource)) invalid('任务模板分类来源无效')
  if (typeof template.categorySignature !== 'string') invalid('任务模板分类签名无效')
  if (!PRIORITIES.has(template.priority)) invalid('任务模板优先级无效')
  if (!REPEATS.has(template.repeat)) invalid('任务模板重复规则无效')
  if (typeof template.createdAt !== 'string' || Number.isNaN(Date.parse(template.createdAt))) invalid('任务模板创建时间无效')
  if (typeof template.updatedAt !== 'string' || Number.isNaN(Date.parse(template.updatedAt))) invalid('任务模板更新时间无效')
  if (template.sourceTaskId !== null && template.sourceTaskId !== undefined && (typeof template.sourceTaskId !== 'string' || template.sourceTaskId.length === 0)) invalid('任务模板来源无效')
  return template
}

function validateJournalEntry(entry) {
  if (!isRecord(entry)) invalid('日志必须是对象')
  if (typeof entry.id !== 'string' || entry.id.length === 0 || entry.id.length > 100) invalid('日志 id 无效')
  if (!JOURNAL_SCOPES.has(entry.scope)) invalid('随笔范围只能是 daily、weekly、monthly 或 yearly')
  if (!validDate(entry.period)) invalid('随笔周期无效')
  if (entry.scope !== 'daily' && journalPeriod(entry.scope, entry.period) !== entry.period) invalid('周/月/年记周期必须归一')
  for (const [field, label] of [['summary', '随笔总结'], ['reminder', '随笔提醒'], ['next', '随笔下一步']]) {
    if (typeof entry[field] !== 'string' || entry[field].trim().length > 2000) invalid(`${label}必须是文本且不能超过 2000 个字符`)
  }
  if (!validIsoDateTime(entry.createdAt)) invalid('日志创建时间无效')
  if (!validIsoDateTime(entry.updatedAt)) invalid('日志更新时间无效')
  return entry
}

function validateScheduleEntry(entry) {
  if (!isRecord(entry)) invalid('日程记录必须是对象')
  if (typeof entry.id !== 'string' || entry.id.length === 0 || entry.id.length > 100) invalid('日程 id 无效')
  if (!validDate(entry.date)) invalid('日程日期无效')
  if (!validScheduleTime(entry.start)) invalid('日程开始时间必须是 00:00-23:59 的 HH:mm 时间')
  if (entry.end !== null && !validScheduleTime(entry.end)) invalid('日程结束时间必须是 null 或 00:00-23:59 的 HH:mm 时间')
  if (entry.end !== null && entry.end <= entry.start) invalid('日程结束时间必须晚于开始时间')
  if (typeof entry.title !== 'string' || entry.title !== entry.title.trim() || entry.title.trim().length === 0 || entry.title.trim().length > 200) invalid('日程标题必须是 trim 后 1-200 个字符的文本')
  if (typeof entry.notes !== 'string' || entry.notes !== entry.notes.trim() || entry.notes.trim().length > 2000) invalid('日程备注必须是 trim 后最多 2000 个字符的文本')
  if (typeof entry.completed !== 'boolean') invalid('日程完成状态无效')
  if (entry.goalId !== null && (typeof entry.goalId !== 'string' || entry.goalId.length === 0 || entry.goalId.length > 100)) invalid('日程关联目标 id 无效')
  if (!validIsoDateTime(entry.createdAt)) invalid('日程创建时间无效')
  if (!validIsoDateTime(entry.updatedAt)) invalid('日程更新时间无效')
  return entry
}

function validateTimetableEntry(entry) {
  if (!isRecord(entry)) invalid('课表条目必须是对象')
  if (typeof entry.id !== 'string' || entry.id.length === 0 || entry.id.length > 100) invalid('课表条目 id 无效')
  if (!Number.isInteger(entry.weekday) || entry.weekday < 1 || entry.weekday > 7) invalid('课表星期必须是 1 到 7 的整数')
  if (!validScheduleTime(entry.start)) invalid('课表开始时间必须是 HH:mm')
  if (!validScheduleTime(entry.end)) invalid('课表结束时间必须是 HH:mm')
  if (entry.end <= entry.start) invalid('课表结束时间必须晚于开始时间')
  if (typeof entry.title !== 'string' || entry.title !== entry.title.trim() || entry.title.trim().length === 0 || entry.title.trim().length > 200) invalid('课表标题必须是 trim 后 1-200 个字符的文本')
  return entry
}

function validateScheduleTemplate(template) {
  if (!isRecord(template)) invalid('日程模板必须是对象')
  if (typeof template.id !== 'string' || template.id.length === 0 || template.id.length > 100) invalid('日程模板 id 无效')
  if (!validScheduleTime(template.start)) invalid('日程模板开始时间必须是 HH:mm')
  if (template.end !== null && !validScheduleTime(template.end)) invalid('日程模板结束时间必须是 null 或 HH:mm')
  if (template.end !== null && template.end <= template.start) invalid('日程模板结束时间必须晚于开始时间')
  if (typeof template.title !== 'string' || template.title !== template.title.trim() || template.title.trim().length === 0 || template.title.trim().length > 200) invalid('日程模板标题必须是 trim 后 1-200 个字符的文本')
  if (typeof template.notes !== 'string' || template.notes !== template.notes.trim() || template.notes.trim().length > 2000) invalid('日程模板备注必须是 trim 后最多 2000 个字符的文本')
  if (!validIsoDateTime(template.createdAt)) invalid('日程模板创建时间无效')
  if (!validIsoDateTime(template.updatedAt)) invalid('日程模板更新时间无效')
  if (template.sourceScheduleId !== null && (typeof template.sourceScheduleId !== 'string' || template.sourceScheduleId.length === 0 || template.sourceScheduleId.length > 100)) invalid('日程模板来源 id 无效')
  return template
}

function validatePlanGoal(goal) {
  if (!isRecord(goal)) invalid('计划目标必须是对象')
  if (typeof goal.title !== 'string' || goal.title !== goal.title.trim() || goal.title.trim().length === 0 || goal.title.trim().length > 200) invalid('计划目标标题必须是 trim 后 1-200 个字符的文本')
  if (typeof goal.notes !== 'string' || goal.notes !== goal.notes.trim() || goal.notes.trim().length > 2000) invalid('计划目标备注必须是 trim 后最多 2000 个字符的文本')
  if (typeof goal.category !== 'string') invalid('计划目标分类无效')
  if (!PRIORITIES.has(goal.priority)) invalid('计划目标优先级无效')
  if (!REPEATS.has(goal.repeat)) invalid('计划目标重复规则无效')
  if (goal.dueAt !== null && !validIsoDateTime(goal.dueAt)) invalid('计划目标到期时间必须是 null 或有效的 ISO 8601 时间字符串')
  return goal
}

function validatePlanSchedule(entry) {
  if (!isRecord(entry)) invalid('计划日程必须是对象')
  if (!validScheduleTime(entry.start)) invalid('计划日程开始时间必须是 HH:mm')
  if (entry.end !== null && !validScheduleTime(entry.end)) invalid('计划日程结束时间必须是 null 或 HH:mm')
  if (entry.end !== null && entry.end <= entry.start) invalid('计划日程结束时间必须晚于开始时间')
  if (typeof entry.title !== 'string' || entry.title !== entry.title.trim() || entry.title.trim().length === 0 || entry.title.trim().length > 200) invalid('计划日程标题必须是 trim 后 1-200 个字符的文本')
  if (typeof entry.notes !== 'string' || entry.notes !== entry.notes.trim() || entry.notes.trim().length > 2000) invalid('计划日程备注必须是 trim 后最多 2000 个字符的文本')
  return entry
}

function validatePlanTemplate(template) {
  if (!isRecord(template)) invalid('计划模板必须是对象')
  if (typeof template.id !== 'string' || template.id.length === 0 || template.id.length > 100) invalid('计划模板 id 无效')
  if (typeof template.name !== 'string' || template.name !== template.name.trim() || template.name.trim().length === 0 || template.name.trim().length > 100) invalid('计划模板名称必须是 trim 后 1-100 个字符的文本')
  if (!PLAN_KINDS.has(template.kind)) invalid('计划模板类型只能是 workday、weekend 或 custom')
  if (!Array.isArray(template.goals) || template.goals.length > 500) invalid('计划模板目标列表无效')
  if (!Array.isArray(template.schedule) || template.schedule.length > 500) invalid('计划模板日程列表无效')
  for (const goal of template.goals) validatePlanGoal(goal)
  for (const entry of template.schedule) validatePlanSchedule(entry)
  if (!validIsoDateTime(template.createdAt)) invalid('计划模板创建时间无效')
  if (!validIsoDateTime(template.updatedAt)) invalid('计划模板更新时间无效')
  return template
}

function validateBoard(board) {
  if (!isRecord(board)) invalid('任务面板数据必须是对象')
  if (board.version !== 1) invalid('不支持的任务面板数据版本')
  if (board.lastActiveDate !== null && !validDate(board.lastActiveDate)) invalid('任务面板日期无效')
  validateSettings(normalizeSettings(board.settings))
  if (board.carryoverDismissedDate !== null && board.carryoverDismissedDate !== undefined && !validDate(board.carryoverDismissedDate)) invalid('顺延提示关闭日期无效')
  if (!Array.isArray(board.tasks) || board.tasks.length > 10000) invalid('任务面板任务列表无效')
  if (board.customCategories !== undefined && !Array.isArray(board.customCategories)) invalid('自定义分类列表无效')
  if (board.dismissedAutoCategories !== undefined && (!Array.isArray(board.dismissedAutoCategories) || board.dismissedAutoCategories.length > 200 || board.dismissedAutoCategories.some((name) => typeof name !== 'string' || name.trim().length === 0 || name.length > 20))) invalid('已删除自动分类列表无效')
  if (board.templates !== undefined && (!Array.isArray(board.templates) || board.templates.length > 500)) invalid('任务模板列表无效')
  if (board.journal !== undefined && !Array.isArray(board.journal)) invalid('日志列表无效')
  if (!Array.isArray(board.schedule)) invalid('全天日程列表无效')
  if (!Array.isArray(board.timetable) || board.timetable.length > 500) invalid('课表列表无效')
  if (!Array.isArray(board.scheduleTemplates) || board.scheduleTemplates.length > 500) invalid('日程模板列表无效')
  if (!Array.isArray(board.planTemplates) || board.planTemplates.length > 200) invalid('计划模板列表无效')
  const scheduleIds = new Set()
  for (const entry of scheduleOf(board)) {
    validateScheduleEntry(entry)
    if (scheduleIds.has(entry.id)) invalid('日程 id 重复')
    scheduleIds.add(entry.id)
  }
  const timetableIds = new Set()
  for (const entry of timetableOf(board)) {
    validateTimetableEntry(entry)
    if (timetableIds.has(entry.id)) invalid('课表条目 id 重复')
    timetableIds.add(entry.id)
  }
  const scheduleTemplateIds = new Set()
  for (const template of scheduleTemplatesOf(board)) {
    validateScheduleTemplate(template)
    if (scheduleTemplateIds.has(template.id)) invalid('日程模板 id 重复')
    scheduleTemplateIds.add(template.id)
  }
  const journalIds = new Set()
  const journalPeriods = new Set()
  for (const entry of journalOf(board)) {
    validateJournalEntry(entry)
    if (journalIds.has(entry.id)) invalid('日志 id 重复')
    const key = `${entry.scope}\u0000${entry.period}`
    if (journalPeriods.has(key)) invalid('日志周期重复')
    journalIds.add(entry.id)
    journalPeriods.add(key)
  }
  const categoryIds = new Set(CATEGORIES)
  const categoryNames = new Set(['生活', '大学课程', '自主学习', '其他'])
  for (const rawCategory of customCategoriesOf(board)) {
    const category = validateCustomCategory(rawCategory)
    if (categoryIds.has(category.id)) invalid('自定义分类 id 重复')
    if (categoryNames.has(category.name)) invalid('分类名称已存在')
    categoryIds.add(category.id)
    categoryNames.add(category.name)
  }
  const ids = new Set()
  for (const task of board.tasks) {
    validateTask(task)
    if (task.category !== undefined && !categoryIds.has(task.category)) invalid('任务分类不存在')
    if (ids.has(task.id)) invalid('任务 id 重复')
    ids.add(task.id)
  }
  for (const entry of scheduleOf(board)) {
    if (entry.goalId === null || entry.goalId === undefined) continue
    const goal = board.tasks.find((task) => task.id === entry.goalId && task.date === entry.date)
    if (goal === undefined) invalid('日程关联的目标不存在或日期不匹配')
  }
  const templateIds = new Set()
  for (const template of templatesOf(board)) {
    validateTemplate(template)
    if (!categoryIds.has(template.category)) invalid('任务模板分类不存在')
    if (templateIds.has(template.id)) invalid('任务模板 id 重复')
    templateIds.add(template.id)
  }
  const planTemplateIds = new Set()
  for (const template of planTemplatesOf(board)) {
    validatePlanTemplate(template)
    for (const goal of template.goals) {
      if (!categoryIds.has(goal.category)) invalid('计划模板目标分类不存在')
    }
    if (planTemplateIds.has(template.id)) invalid('计划模板 id 重复')
    planTemplateIds.add(template.id)
  }
  return board
}

// 存储层：Domain Storage schema、迁移与校验。
const boardSchema = {
  parse(value) {
    const next = structuredClone(value)
    migrateBoardInPlace(next)
    return validateBoard(next)
  },
}

const domainSpec = {
  name: DOMAIN_NAME,
  version: 1,
  layout: 'single',
  tables: {
    board: { valueSchema: boardSchema },
  },
}

function initialBoard() {
  return {
    version: 1,
    lastActiveDate: null,
    tasks: [],
    customCategories: [],
    dismissedAutoCategories: [],
    templates: [],
    journal: [],
    schedule: [],
    timetable: [],
    scheduleTemplates: [],
    planTemplates: [],
    carryoverDismissedDate: null,
    settings: defaultSettings(),
  }
}

function dateInShanghai(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const values = Object.fromEntries(parts.filter((part) => part.type !== 'literal').map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

function dueAtForDate(dueAt, targetDate) {
  if (dueAt === null || dueAt === undefined) return null
  const instant = new Date(dueAt)
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(instant)
  const values = Object.fromEntries(parts.filter((part) => part.type !== 'literal').map((part) => [part.type, part.value]))
  return `${targetDate}T${values.hour}:${values.minute}:${values.second}.${String(instant.getUTCMilliseconds()).padStart(3, '0')}+08:00`
}

function weekdayOf(date) {
  return new Date(`${date}T00:00:00Z`).getUTCDay()
}

function journalPeriod(scope, date) {
  if (scope === 'daily') return date
  if (scope === 'weekly') return addDays(date, -((weekdayOf(date) + 6) % 7))
  if (scope === 'monthly') return `${date.slice(0, 7)}-01`
  if (scope === 'yearly') return `${date.slice(0, 4)}-01-01`
  return date
}

function normalizeInput(raw, index = 0, board = initialBoard(), now = new Date().toISOString()) {
  if (!isRecord(raw)) invalid(`第 ${index + 1} 项任务必须是对象`)
  const priority = raw.priority ?? 'normal'
  const repeat = raw.repeat ?? 'none'
  const requestedCategory = raw.category ?? 'auto'
  if (!PRIORITIES.has(priority)) invalid('优先级只能是 low、normal 或 high')
  if (!REPEATS.has(repeat)) invalid('重复规则只能是 none、daily 或 weekdays')
  if (requestedCategory !== 'auto' && !categoryKnown(board, requestedCategory)) invalid('分类不存在，请先创建或选择已有分类')
  const title = requiredString(raw.title, '任务标题', 200)
  const notes = optionalString(raw.notes, '任务备注', 2000)
  const category = requestedCategory === 'auto' ? inferCategory({ title, notes }, board, now) : requestedCategory
  const categorySource = requestedCategory === 'auto' ? 'auto' : 'manual'
  return {
    title,
    notes,
    dueAt: inputDueAt(raw.dueAt),
    category,
    categorySource,
    priority,
    repeat,
  }
}

function makeTask(input, date, now) {
  const id = randomUUID()
  return {
    id,
    seriesId: id,
    date,
    ...input,
    dueAt: input.dueAt ?? null,
    category: input.category ?? 'other',
    categorySource: input.categorySource ?? 'auto',
    categorySignature: categorySignatureOf(input),
    completed: false,
    createdAt: now,
    updatedAt: now,
    completedAt: null,
    carriedFrom: null,
  }
}

function latestBySeries(board) {
  const latest = new Map()
  for (const task of board.tasks) {
    const previous = latest.get(task.seriesId)
    if (previous === undefined || task.date > previous.date || (task.date === previous.date && (Date.parse(task.updatedAt) > Date.parse(previous.updatedAt) || (Date.parse(task.updatedAt) === Date.parse(previous.updatedAt) && task.id.localeCompare(previous.id) > 0)))) {
      latest.set(task.seriesId, task)
    }
  }
  return latest
}

function materializeRepeatsInPlace(board, today, now = new Date().toISOString()) {
  const latest = latestBySeries(board)
  const todaySeries = new Set(board.tasks.filter((task) => task.date === today).map((task) => task.seriesId))
  const todayIdentities = new Set(board.tasks.filter((task) => task.date === today).map(taskIdentity))
  const weekday = weekdayOf(today)
  let created = 0

  for (const previous of latest.values()) {
    if (previous.date >= today || todaySeries.has(previous.seriesId) || todayIdentities.has(taskIdentity(previous))) continue
    const repeatsToday = previous.repeat === 'daily' || (previous.repeat === 'weekdays' && weekday !== 0 && weekday !== 6)
    if (!repeatsToday) continue

    const task = {
      ...previous,
      id: randomUUID(),
      date: today,
      dueAt: dueAtForDate(previous.dueAt, today),
      completed: false,
      createdAt: now,
      updatedAt: now,
      completedAt: null,
      carriedFrom: null,
    }
    board.tasks.push(task)
    todaySeries.add(task.seriesId)
    todayIdentities.add(taskIdentity(task))
    created += 1
  }

  board.lastActiveDate = today
  return created
}

function carryoverCandidateOf(task) {
  return {
    id: task.id,
    seriesId: task.seriesId,
    date: task.date,
    title: task.title,
    notes: task.notes,
    dueAt: task.dueAt ?? null,
    category: task.category,
    priority: task.priority,
    repeat: task.repeat,
  }
}

function carryoverEligibleTasks(board, today) {
  const earliest = addDays(today, -1)
  const todaySeries = new Set(board.tasks.filter((task) => task.date === today).map((task) => task.seriesId))
  const todayIdentities = new Set(board.tasks.filter((task) => task.date === today).map(taskIdentity))
  const categoryOrder = new Map(allCategories(board).map((category, index) => [category.id, index]))
  const rank = { high: 0, normal: 1, low: 2 }
  const seen = new Set()
  const candidates = []
  const latest = [...latestBySeries(board).values()].sort((a, b) =>
    b.date.localeCompare(a.date) || Date.parse(b.updatedAt) - Date.parse(a.updatedAt) || a.id.localeCompare(b.id))
  for (const task of latest) {
    const identity = taskIdentity(task)
    if (task.date >= today || task.date < earliest || task.repeat !== 'none' || task.completed || todaySeries.has(task.seriesId) || todayIdentities.has(identity) || seen.has(identity)) continue
    seen.add(identity)
    candidates.push(task)
  }
  return candidates.sort((a, b) =>
    b.date.localeCompare(a.date)
    || (categoryOrder.get(a.category) ?? Number.MAX_SAFE_INTEGER) - (categoryOrder.get(b.category) ?? Number.MAX_SAFE_INTEGER)
    || (rank[a.priority] ?? 1) - (rank[b.priority] ?? 1)
    || titleIdentity(a).localeCompare(titleIdentity(b), 'zh-CN')
    || a.id.localeCompare(b.id))
}

function groupCarryoverCandidates(candidates, board) {
  const categories = allCategories(board)
  const categoryById = new Map(categories.map((category) => [category.id, category]))
  const dates = []
  for (const task of candidates) {
    let dateGroup = dates.find((group) => group.date === task.date)
    if (dateGroup === undefined) {
      dateGroup = { date: task.date, count: 0, categories: [] }
      dates.push(dateGroup)
    }
    const category = categoryById.get(task.category) ?? categories.find((item) => item.id === 'other')
    let categoryGroup = dateGroup.categories.find((group) => group.category.id === category.id)
    if (categoryGroup === undefined) {
      categoryGroup = { category: { ...category }, tasks: [] }
      dateGroup.categories.push(categoryGroup)
    }
    categoryGroup.tasks.push(carryoverCandidateOf(task))
    dateGroup.count += 1
  }
  return dates
}

function percentage(completed, total) {
  return total === 0 ? 0 : Math.round((completed / total) * 100)
}

function buildReviewInsights(board, today, nowDate) {
  const todayTasks = board.tasks.filter((task) => task.date === today)
  const completed = todayTasks.filter((task) => task.completed && task.completedAt && !Number.isNaN(Date.parse(task.completedAt)))
    .sort((a, b) => Date.parse(b.completedAt) - Date.parse(a.completedAt) || a.title.localeCompare(b.title, 'zh-CN'))
  const rank = { high: 0, normal: 1, low: 2 }
  const open = todayTasks.filter((task) => !task.completed).sort((a, b) => {
    const aOverdue = validIsoDateTime(a.dueAt) && Date.parse(a.dueAt) < nowDate.getTime() ? 0 : 1
    const bOverdue = validIsoDateTime(b.dueAt) && Date.parse(b.dueAt) < nowDate.getTime() ? 0 : 1
    return aOverdue - bOverdue || rank[a.priority] - rank[b.priority] || Number(b.carriedFrom !== null) - Number(a.carriedFrom !== null) || (a.dueAt ?? '9999').localeCompare(b.dueAt ?? '9999') || a.createdAt.localeCompare(b.createdAt)
  })
  const since = addDays(today, -6)
  const series = new Map()
  for (const task of board.tasks.filter((item) => item.date >= since && item.date <= today)) {
    const entries = series.get(task.seriesId) ?? []
    entries.push(task)
    series.set(task.seriesId, entries)
  }
  const stuck = []
  for (const entries of series.values()) {
    const sorted = entries.sort((a, b) => b.date.localeCompare(a.date) || b.updatedAt.localeCompare(a.updatedAt))
    const latest = sorted[0]
    if (sorted.length < 2 || latest.completed) continue
    stuck.push({ id: latest.id, title: latest.title, date: latest.date, count: sorted.length, since: sorted.at(-1).date })
  }
  stuck.sort((a, b) => b.count - a.count || b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-CN'))
  const items = []
  if (completed.length > 0) items.push({ kind: 'progress', count: completed.length, tasks: completed.slice(0, 3).map((task) => ({ id: task.id, title: task.title, date: task.date })) })
  if (open.length > 0) items.push({ kind: 'focus', count: open.length, tasks: open.slice(0, 3).map((task) => ({ id: task.id, title: task.title, date: task.date, priority: task.priority, overdue: validIsoDateTime(task.dueAt) && Date.parse(task.dueAt) < nowDate.getTime(), carried: task.carriedFrom !== null })) })
  if (stuck.length > 0) items.push({ kind: 'stuck', count: stuck.length, tasks: stuck.slice(0, 3) })
  return { date: today, items }
}

function buildInsights(board, anchorDate) {
  const byDate = new Map()
  for (const task of board.tasks) {
    const entry = byDate.get(task.date) ?? { date: task.date, total: 0, completed: 0 }
    entry.total += 1
    if (task.completed) entry.completed += 1
    byDate.set(task.date, entry)
  }
  const days = [...byDate.values()].map((entry) => ({ ...entry, rate: percentage(entry.completed, entry.total) }))
  const total = board.tasks.length
  const totalCompleted = board.tasks.filter((task) => task.completed).length
  const daily = Array.from({ length: 7 }, (_, index) => addDays(anchorDate, index - 6))
    .map((date) => {
      const entry = byDate.get(date)
      return { date, total: entry?.total ?? 0, completed: entry?.completed ?? 0, rate: percentage(entry?.completed ?? 0, entry?.total ?? 0) }
    })
  const weekTotal = daily.reduce((sum, day) => sum + day.total, 0)
  const weekCompleted = daily.reduce((sum, day) => sum + day.completed, 0)
  const completedDates = new Set(days.filter((day) => day.completed > 0).map((day) => day.date))
  let streak = 0
  let cursor = anchorDate
  while (completedDates.has(cursor)) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  const bestDay = days.slice().sort((a, b) => b.completed - a.completed || b.rate - a.rate || b.date.localeCompare(a.date))[0] ?? null
  return {
    totalCompleted,
    overallRate: percentage(totalCompleted, total),
    weekRate: percentage(weekCompleted, weekTotal),
    streak,
    bestDay,
    daily,
  }
}

function toView(board, date, now = new Date()) {
  const nowDate = now instanceof Date ? now : new Date(now)
  const today = dateInShanghai(nowDate)
  const viewedDate = inputDate(date ?? today, '查看日期')
  const rank = { high: 0, normal: 1, low: 2 }
  const sortTasks = (a, b) => Number(a.completed) - Number(b.completed) || rank[a.priority] - rank[b.priority] || a.createdAt.localeCompare(b.createdAt)
  const tasks = board.tasks
    .filter((task) => task.date === viewedDate)
    .slice()
    .sort(sortTasks)
    .map((task) => ({ ...task, dueAt: task.dueAt ?? null, category: categoryKnown(board, task.category) ? task.category : inferCategory(task, board, nowDate.toISOString()) }))
  const completed = tasks.filter((task) => task.completed).length
  const total = tasks.length
  const settings = normalizeSettings(board.settings)
  const reminderThreshold = nowDate.getTime() + settings.reminders.leadMinutes * 60_000
  const reminderDue = board.tasks
    .filter((task) => task.date === today && !task.completed && validIsoDateTime(task.dueAt) && Date.parse(task.dueAt) <= reminderThreshold)
    .slice()
    .sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt) || sortTasks(a, b))
    .map((task) => ({ id: task.id, title: task.title, dueAt: task.dueAt, category: task.category }))
  const todayTasks = board.tasks.filter((task) => task.date === today)
  const todayCompleted = todayTasks.filter((task) => task.completed).length
  const unfinished = todayTasks.filter((task) => !task.completed).map((task) => task.title)
  const isToday = viewedDate === today
  const carryoverDismissed = board.carryoverDismissedDate === today
  const carryoverCandidates = isToday && !carryoverDismissed ? carryoverEligibleTasks(board, today) : []
  const sortedSchedule = scheduleOf(board).slice().sort((a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start))
  const prioritySchedule = sortedSchedule.filter((entry) => entry.date === viewedDate || entry.date === today)
  const remainingSchedule = sortedSchedule.filter((entry) => entry.date !== viewedDate && entry.date !== today)
  const visibleSchedule = [...prioritySchedule, ...remainingSchedule].slice(0, 500)
  return {
    today,
    date: viewedDate,
    tasks,
    schedule: visibleSchedule.map((entry) => ({ ...entry })),
    timetable: timetableOf(board).map((entry) => ({ ...entry })),
    scheduleTemplates: scheduleTemplatesOf(board).map((template) => ({ ...template })),
    planTemplates: structuredClone(planTemplatesOf(board)),
    categories: allCategories(board),
    dismissedAutoCategories: Array.isArray(board.dismissedAutoCategories) ? [...board.dismissedAutoCategories] : [],
    templates: templatesOf(board).map((template) => ({ ...template, dueAt: template.dueAt ?? null })),
    journal: journalOf(board)
      .slice()
      .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt) || a.id.localeCompare(b.id))
      .slice(0, 100)
      .map((entry) => ({ ...entry })),
    journalArchive: journalArchiveOf(board).map((group) => ({ ...group, entries: group.entries.map((entry) => ({ ...entry })) })),
    settings,
    reminderDue,
    review: buildReviewInsights(board, today, nowDate),
    reviewSummary: {
      total: todayTasks.length,
      completed: todayCompleted,
      remaining: todayTasks.length - todayCompleted,
      progress: percentage(todayCompleted, todayTasks.length),
      unfinished,
    },
    stats: {
      total,
      completed,
      remaining: total - completed,
      progress: percentage(completed, total),
    },
    carriedToday: tasks.filter((task) => task.carriedFrom !== null && task.carriedFrom !== undefined).length,
    isToday,
    carryoverCandidates: carryoverCandidates.map(carryoverCandidateOf),
    carryoverGroups: groupCarryoverCandidates(carryoverCandidates, board),
    carryoverDismissed,
    insights: buildInsights(board, today),
    historyDates: [...new Set([...board.tasks.map((task) => task.date), ...scheduleOf(board).map((entry) => entry.date)])].sort((a, b) => b.localeCompare(a)),
  }
}

function result(board, message, date) {
  return {
    ok: true,
    message,
    board: toView(board, date),
  }
}

function stringIds(value, label, maxItems = 500) {
  if (!Array.isArray(value) || value.length === 0) invalid(`${label}必须是非空数组`)
  if (value.length > maxItems) invalid(`${label}最多包含 ${maxItems} 项`)
  return [...new Set(value.map((id) => requiredString(id, label, 100)))]
}

function templateInput(raw, board, task, now = new Date().toISOString()) {
  const title = requiredString(raw.title ?? task?.title, '任务标题', 200)
  const notes = optionalString(raw.notes ?? task?.notes, '任务备注', 2000)
  const dueAt = raw.dueAt === undefined ? task?.dueAt ?? null : raw.dueAt
  const priority = raw.priority ?? task?.priority ?? 'normal'
  const repeat = raw.repeat ?? task?.repeat ?? 'none'
  const requestedCategory = raw.category ?? task?.category ?? 'auto'
  const input = normalizeInput({ title, notes, dueAt, priority, repeat, category: requestedCategory }, 0, board, now)
  if (raw.category === undefined && task !== undefined) input.categorySource = task.categorySource
  if (input.categorySource === 'auto') input.category = inferCategory(input, board, now)
  return input
}

function timetableInput(entries) {
  if (!Array.isArray(entries)) invalid('entries 必须是数组')
  if (entries.length > 500) invalid('课表最多包含 500 项')
  return entries.map((raw, index) => {
    if (!isRecord(raw)) invalid(`第 ${index + 1} 项课表必须是对象`)
    const start = inputScheduleTime(raw.start, '课表开始时间')
    const end = inputScheduleTime(raw.end, '课表结束时间')
    if (end <= start) invalid('课表结束时间必须晚于开始时间')
    if (!Number.isInteger(raw.weekday) || raw.weekday < 1 || raw.weekday > 7) invalid('课表星期必须是 1 到 7 的整数')
    return {
      id: requiredString(raw.id, '课表条目 id', 100),
      weekday: raw.weekday,
      start,
      end,
      title: requiredString(raw.title, '课表标题', 200),
    }
  })
}

function scheduleTemplateInput(raw, source) {
  const start = inputScheduleTime(raw.start ?? source?.start, '日程模板开始时间')
  return {
    title: requiredString(raw.title ?? source?.title, '日程模板标题', 200),
    notes: optionalString(raw.notes ?? source?.notes, '日程模板备注', 2000),
    start,
    end: inputScheduleEnd(raw.end === undefined ? source?.end : raw.end, start),
  }
}

function scheduleMinutes(value) {
  const [hour, minute] = String(value).split(':').map(Number)
  return hour * 60 + minute
}

function scheduleRangesOverlap(left, right) {
  const leftEnd = left.end ?? `${String(Math.floor((scheduleMinutes(left.start) + 30) / 60)).padStart(2, '0')}:${String((scheduleMinutes(left.start) + 30) % 60).padStart(2, '0')}`
  const rightEnd = right.end ?? `${String(Math.floor((scheduleMinutes(right.start) + 30) / 60)).padStart(2, '0')}:${String((scheduleMinutes(right.start) + 30) % 60).padStart(2, '0')}`
  return scheduleMinutes(left.start) < scheduleMinutes(rightEnd) && scheduleMinutes(right.start) < scheduleMinutes(leftEnd)
}

function webhookOf(record) {
  const webhookUrl = record?.payload?.webhookUrl
  return typeof webhookUrl === 'string' && FEISHU_WEBHOOK_RE.test(webhookUrl) ? webhookUrl : null
}

function pushMessage(view, scope) {
  const summary = view.reviewSummary
  const heading = `【拾光】${view.today}`
  if (scope === 'review') {
    const done = view.tasks.filter((task) => task.completed).map((task) => task.title).slice(0, 5)
    const unfinished = summary.unfinished.slice(0, 8)
    return [
      heading,
      '今日复盘',
      `已完成 ${summary.completed}/${summary.total}（${summary.progress}%），还剩 ${summary.remaining} 项。`,
      done.length > 0 ? `今天的进展：${done.join('、')}` : '今天的进展：还没有已完成项，先挑最小的一件开始。',
      unfinished.length > 0 ? `仍未完成：${unfinished.join('、')}` : '仍未完成：无',
      '',
      '请用一分钟回答：',
      '1. 今天哪件事最有进展？',
      '2. 哪件事卡住了，下一步是什么？',
      '3. 明天最先做哪一件？',
    ].join('\n')
  }
  if (scope === 'summary') {
    const unfinished = summary.unfinished.length > 0 ? summary.unfinished.map((title) => `• ${title}`).join('\n') : '• 无'
    return `${heading}\n完成 ${summary.completed}/${summary.total}，进度 ${summary.progress}%\n未完成：\n${unfinished}`
  }
  const lines = view.tasks.map((task) => `${task.completed ? '✅' : '⬜'} ${task.title}${task.dueAt ? `（${task.dueAt}）` : ''}`)
  return `${heading}\n${lines.length > 0 ? lines.join('\n') : '今天还没有任务'}`
}

// 业务层：所有任务、日程、分类、模板、日志与复盘操作统一经过 createService。
function createService(table, credentials, options = {}) {
  const serviceOptions = typeof options === 'function' ? { fetchImpl: options } : options ?? {}
  const fetchImpl = serviceOptions.fetchImpl ?? serviceOptions.fetch ?? globalThis.fetch

  async function readWebhook() {
    if (!credentials || typeof credentials.readRecord !== 'function') return null
    try {
      return webhookOf(await credentials.readRecord(FEISHU_CREDENTIAL_KEY))
    } catch {
      return null
    }
  }

  async function snapshot(date) {
    const nowDate = new Date()
    const today = dateInShanghai(nowDate)
    const viewedDate = date === undefined ? today : inputDate(date, '查看日期')
    const now = nowDate.toISOString()
    const board = await table.update(STATE_KEY, (current) => {
      const next = structuredClone(current)
      migrateBoardInPlace(next, now)
      materializeRepeatsInPlace(next, today, now)
      next.lastActiveDate = today
      return next
    })
    return toView(board, viewedDate, nowDate)
  }

  function draftBoard(current, today, now) {
    const next = structuredClone(current)
    migrateBoardInPlace(next, now)
    materializeRepeatsInPlace(next, today, now)
    next.lastActiveDate = today
    return next
  }

  function mutateToday(mutate, date) {
    return table.update(STATE_KEY, (current) => {
      const now = new Date().toISOString()
      const today = dateInShanghai(new Date(now))
      const next = draftBoard(current, today, now)
      mutate(next, today, now)
      validateBoard(next)
      return next
    })
  }

  function updateTaskFields(task, raw, now) {
    if (raw.title !== undefined) task.title = requiredString(raw.title, '任务标题', 200)
    if (raw.notes !== undefined) task.notes = optionalString(raw.notes, '任务备注', 2000)
    if (raw.dueAt !== undefined) task.dueAt = inputDueAt(raw.dueAt)
    if (raw.priority !== undefined) {
      if (!PRIORITIES.has(raw.priority)) invalid('优先级只能是 low、normal 或 high')
      task.priority = raw.priority
    }
    if (raw.repeat !== undefined) {
      if (!REPEATS.has(raw.repeat)) invalid('重复规则只能是 none、daily 或 weekdays')
      task.repeat = raw.repeat
    }
    task.updatedAt = now
  }

  async function handleAction(raw) {
    if (!isRecord(raw) || typeof raw.action !== 'string') invalid('缺少操作类型')
    const action = raw.action

    if (action === 'list' || action === 'snapshot' || action === 'history') {
      const board = await snapshot(raw.date)
      return { ok: true, message: action === 'history' ? '已读取历史任务' : '已读取拾光', board }
    }

    if (action === 'add') {
      const board = await mutateToday((next, today, now) => {
        const input = normalizeInput(raw, 0, next, now)
        next.tasks.push(makeTask(input, today, now))
      })
      return result(board, '已添加任务')
    }

    if (action === 'add_many') {
      if (!Array.isArray(raw.tasks) || raw.tasks.length === 0) invalid('tasks 必须是非空数组')
      if (raw.tasks.length > 100) invalid('一次最多添加 100 项任务')
      const board = await mutateToday((next, today, now) => {
        const inputs = raw.tasks.map((task, index) => normalizeInput(task, index, next, now))
        for (const input of inputs) next.tasks.push(makeTask(input, today, now))
      })
      return result(board, `已添加 ${raw.tasks.length} 项任务`)
    }

    if (action === 'update') {
      const id = requiredString(raw.id, '任务 id', 100)
      const board = await mutateToday((next, today, now) => {
        const task = next.tasks.find((candidate) => candidate.id === id && candidate.date === today)
        if (task === undefined) invalid('找不到今天的这项任务')
        updateTaskFields(task, raw, now)
        if (raw.category !== undefined) {
          if (raw.category === 'auto') {
            task.category = inferCategory(task, next, now)
            task.categorySource = 'auto'
          } else {
            if (!categoryKnown(next, raw.category)) invalid('分类不存在，请先创建或选择已有分类')
            task.category = raw.category
            task.categorySource = 'manual'
          }
        } else if (task.categorySource === 'auto') {
          task.category = inferCategory(task, next, now)
        }
        if (task.categorySource === 'auto') task.categorySignature = categorySignatureOf(task)
      })
      return result(board, '已更新任务')
    }

    if (action === 'set_completed') {
      const id = requiredString(raw.id, '任务 id', 100)
      if (typeof raw.completed !== 'boolean') invalid('completed 必须是布尔值')
      const board = await mutateToday((next, today, now) => {
        const task = next.tasks.find((candidate) => candidate.id === id && candidate.date === today)
        if (task === undefined) invalid('找不到今天的这项任务')
        task.completed = raw.completed
        task.completedAt = raw.completed ? now : null
        task.updatedAt = now
      })
      return result(board, raw.completed ? '任务已完成' : '任务已恢复为待办')
    }

    if (action === 'delete') {
      const id = requiredString(raw.id, '任务 id', 100)
      const board = await mutateToday((next, today) => {
        const task = next.tasks.find((candidate) => candidate.id === id && candidate.date === today)
        if (task === undefined) invalid('找不到今天的这项任务')
        const removedIds = new Set(task.carriedFrom !== null && task.carriedFrom !== undefined
          ? [task.id]
          : next.tasks.filter((candidate) => candidate.seriesId === task.seriesId).map((candidate) => candidate.id))
        next.tasks = next.tasks.filter((candidate) => !removedIds.has(candidate.id))
        for (const entry of next.schedule) {
          if (removedIds.has(entry.goalId)) entry.goalId = null
        }
        pruneUnusedAutoCategories(next)
      })
      return result(board, '已删除任务')
    }

    if (action === 'schedule_save') {
      const id = raw.id === undefined ? null : requiredString(raw.id, '日程 id', 100)
      const requestedDate = raw.date === undefined ? null : inputDate(raw.date, '日程日期')
      const start = inputScheduleTime(raw.start, '开始时间')
      const end = inputScheduleEnd(raw.end, start)
      const goalId = raw.goalId === undefined || raw.goalId === null ? null : requiredString(raw.goalId, '目标 id', 100)
      const title = raw.title === undefined ? undefined : requiredString(raw.title, '日程标题', 200)
      const notes = raw.notes === undefined ? undefined : optionalString(raw.notes, '日程备注', 2000)
      const board = await mutateToday((next, today, now) => {
        const date = requestedDate ?? today
        const existing = id === null ? undefined : next.schedule.find((entry) => entry.id === id)
        if (id !== null && existing === undefined) invalid('找不到这项日程')
        const goal = goalId === null ? undefined : next.tasks.find((task) => task.id === goalId && task.date === date)
        if (goalId !== null && goal === undefined) invalid('找不到这一天的这项目标')
        const resolvedTitle = goal?.title ?? title ?? existing?.title
        if (resolvedTitle === undefined || resolvedTitle.trim().length === 0) invalid('日程标题不能为空')
        if (goal?.completed && existing === undefined) invalid('已完成目标不能再次安排')
        if (existing === undefined && goalId !== null && next.schedule.some((entry) => entry.date === date && entry.start === start && entry.goalId === goalId)) invalid('这个目标已经安排在同一时间')
        const candidate = { start, end, title: resolvedTitle }
        const scheduleConflict = next.schedule.find((entry) => entry.id !== existing?.id && entry.date === date && scheduleRangesOverlap(candidate, entry))
        if (scheduleConflict) invalid(`与已有日程“${scheduleConflict.title}”时间重叠`)
        if (next.settings.schedule.mode === 'student') {
          const weekday = weekdayOf(date) || 7
          const classConflict = timetableOf(next).find((entry) => entry.weekday === weekday && scheduleRangesOverlap(candidate, entry))
          if (classConflict) invalid(`与课堂“${classConflict.title}”时间重叠`)
        }
        const entry = existing ?? {
          id: randomUUID(),
          completed: false,
          createdAt: now,
          goalId: null,
        }
        entry.date = date
        entry.start = start
        entry.end = end
        entry.goalId = raw.goalId === undefined ? (existing?.goalId ?? null) : goalId
        entry.title = requiredString(resolvedTitle, '日程标题', 200)
        entry.notes = optionalString(notes ?? existing?.notes, '日程备注', 2000)
        entry.updatedAt = now
        if (existing === undefined) next.schedule.push(entry)
      }, requestedDate ?? undefined)
      return result(board, id === null ? '已添加日程' : '已更新日程', requestedDate ?? undefined)
    }

    if (action === 'schedule_delete') {
      const id = requiredString(raw.id, '日程 id', 100)
      const board = await mutateToday((next) => {
        if (!next.schedule.some((entry) => entry.id === id)) invalid('找不到这项日程')
        next.schedule = next.schedule.filter((entry) => entry.id !== id)
      })
      return result(board, '已删除日程')
    }

    if (action === 'schedule_set_completed') {
      const id = requiredString(raw.id, '日程 id', 100)
      if (typeof raw.completed !== 'boolean') invalid('completed 必须是布尔值')
      const board = await mutateToday((next, _today, now) => {
        const entry = next.schedule.find((candidate) => candidate.id === id)
        if (entry === undefined) invalid('找不到这项日程')
        entry.completed = raw.completed
        entry.updatedAt = now
      })
      return result(board, raw.completed ? '日程已完成' : '日程已恢复为待办')
    }

    if (action === 'timetable_save') {
      const entries = timetableInput(raw.entries)
      const board = await mutateToday((next) => {
        next.timetable = entries
      })
      return result(board, '已保存课表')
    }

    if (action === 'category_create') {
      const name = requiredString(raw.name, '分类名称', 20)
      const requestedIcon = optionalString(raw.icon, '分类图标', 8)
      const tone = raw.tone ?? 'brand'
      if (!CATEGORY_TONES.has(tone)) invalid('分类颜色无效')
      const board = await mutateToday((next, _today, now) => {
        if (allCategories(next).some((category) => category.name === name || (category.custom && category.name.toLowerCase() === name.toLowerCase()))) invalid('分类名称已存在')
        const icon = requestedIcon || categoryIconForName(name)
        next.customCategories.push({ id: `custom_${randomUUID()}`, name, icon, tone, custom: true, createdAt: now })
        next.dismissedAutoCategories = next.dismissedAutoCategories.filter((dismissed) => dismissed.toLocaleLowerCase('zh-CN') !== name.toLocaleLowerCase('zh-CN'))
      })
      return result(board, `已创建分类“${name}”`)
    }

    if (action === 'category_update') {
      const id = requiredString(raw.categoryId, '分类 id', 100)
      const board = await mutateToday((next) => {
        const category = next.customCategories.find((candidate) => candidate.id === id)
        if (category === undefined) invalid('找不到这个自定义分类')
        if (raw.name !== undefined) {
          const name = requiredString(raw.name, '分类名称', 20)
          if (allCategories(next).some((candidate) => candidate.id !== id && (candidate.name === name || (candidate.custom && candidate.name.toLowerCase() === name.toLowerCase())))) invalid('分类名称已存在')
          category.name = name
          next.dismissedAutoCategories = next.dismissedAutoCategories.filter((dismissed) => dismissed.toLocaleLowerCase('zh-CN') !== name.toLocaleLowerCase('zh-CN'))
        }
        if (raw.icon !== undefined) category.icon = optionalString(raw.icon, '分类图标', 8) || '🏷️'
        if (raw.tone !== undefined) {
          if (!CATEGORY_TONES.has(raw.tone)) invalid('分类颜色无效')
          category.tone = raw.tone
        }
      })
      return result(board, '已更新分类')
    }

    if (action === 'category_delete') {
      const id = requiredString(raw.categoryId, '分类 id', 100)
      const reassignTo = raw.reassignTo ?? 'other'
      const board = await mutateToday((next, _today, now) => {
        const category = next.customCategories.find((candidate) => candidate.id === id)
        if (category === undefined) invalid('找不到这个自定义分类')
        if (reassignTo === id || !categoryKnown(next, reassignTo)) invalid('请选择有效的目标分类')
        for (const task of next.tasks) {
          if (task.category === id) {
            task.category = reassignTo
            task.categorySource = 'manual'
            task.categorySignature = categorySignatureOf(task)
            task.updatedAt = now
          }
        }
        for (const template of next.templates) {
          if (template.category === id) {
            template.category = reassignTo
            template.categorySource = 'manual'
            template.categorySignature = categorySignatureOf(template)
            template.updatedAt = now
          }
        }
        for (const plan of next.planTemplates) {
          for (const goal of plan.goals) {
            if (goal.category === id) {
              goal.category = reassignTo
              plan.updatedAt = now
            }
          }
        }
        next.customCategories = next.customCategories.filter((candidate) => candidate.id !== id)
        if (!next.dismissedAutoCategories.includes(category.name)) next.dismissedAutoCategories.push(category.name)
        next.dismissedAutoCategories = next.dismissedAutoCategories.slice(-200)
        pruneUnusedAutoCategories(next)
      })
      return result(board, '已删除分类，相关任务已移动')
    }

    if (action === 'carryover') {
      if (raw.all !== undefined && typeof raw.all !== 'boolean') invalid('all 必须是布尔值')
      if (raw.all === true && raw.ids !== undefined) invalid('carryover 的 ids 与 all 不能同时使用')
      if (raw.all !== true && raw.ids === undefined) invalid('carryover 需要 ids 或 all=true')
      const ids = raw.all === true ? null : stringIds(raw.ids, 'ids', 10000)
      let created = 0
      const board = await mutateToday((next, today, now) => {
        const eligible = new Map(carryoverEligibleTasks(next, today).map((task) => [task.id, task]))
        const selected = ids ?? [...eligible.keys()]
        const todayIdentities = new Set(next.tasks.filter((task) => task.date === today).map(taskIdentity))
        for (const id of selected) {
          let source = eligible.get(id)
          if (source === undefined) {
            const previous = next.tasks.find((task) => task.id === id)
            if (previous !== undefined) source = [...eligible.values()].find((task) => taskIdentity(task) === taskIdentity(previous))
          }
          if (source !== undefined) {
            const identity = taskIdentity(source)
            if (todayIdentities.has(identity)) continue
            next.tasks.push({
              ...source,
              id: randomUUID(),
              date: today,
              dueAt: dueAtForDate(source.dueAt, today),
              completed: false,
              createdAt: now,
              updatedAt: now,
              completedAt: null,
              carriedFrom: source.id,
            })
            todayIdentities.add(identity)
            created += 1
            continue
          }
          const previous = next.tasks.find((task) => task.id === id)
          const alreadyCarried = previous !== undefined && previous.repeat === 'none' && previous.date < today && next.tasks.some((task) => task.date === today && (task.seriesId === previous.seriesId || taskIdentity(task) === taskIdentity(previous)))
          if (!alreadyCarried) invalid('选中的任务不是可顺延的普通未完成任务')
        }
      })
      return result(board, created === 0 ? '没有需要顺延的任务' : `已顺延 ${created} 项任务`)
    }

    if (action === 'dismiss_carryover') {
      const board = await mutateToday((next, today) => {
        next.carryoverDismissedDate = today
      })
      return result(board, '今日顺延提示已关闭')
    }

    if (action === 'settings_update') {
      const patch = settingsPatch(raw)
      const board = await mutateToday((next) => {
        if (patch.appearance !== undefined) next.settings.appearance = patch.appearance
        if (patch.reminders?.enabled !== undefined) next.settings.reminders.enabled = patch.reminders.enabled
        if (patch.reminders?.leadMinutes !== undefined) next.settings.reminders.leadMinutes = patch.reminders.leadMinutes
        if (patch.dailyReview?.enabled !== undefined) next.settings.dailyReview.enabled = patch.dailyReview.enabled
        if (patch.dailyReview?.time !== undefined) next.settings.dailyReview.time = patch.dailyReview.time
        if (patch.schedule !== undefined) next.settings.schedule = { ...next.settings.schedule, ...patch.schedule }
        validateSettings(next.settings)
      })
      return result(board, '已更新本地设置')
    }

    if (action === 'dailyReview_mark') {
      const board = await mutateToday((next, today) => {
        if (next.settings.dailyReview.lastPreviewDate !== today) next.settings.dailyReview.lastPreviewDate = today
      })
      return result(board, '今日复盘已标记')
    }

    if (action === 'dailyReview_claim') {
      let claimed = false
      const board = await mutateToday((next, today) => {
        if (next.settings.dailyReview.lastPreviewDate !== today) {
          next.settings.dailyReview.lastPreviewDate = today
          claimed = true
        }
      })
      return { ok: true, message: claimed ? '已认领今日复盘提醒' : '今日复盘提醒已认领', board: toView(board), claimed }
    }

    if (action === 'journal_save') {
      const scope = raw.scope
      if (!JOURNAL_SCOPES.has(scope)) invalid('scope 只能是 daily、weekly、monthly 或 yearly')
      const requestedDate = raw.date === undefined ? null : inputDate(raw.date, '随笔日期')
      const input = {
        summary: optionalString(raw.summary, '随笔总结', 2000),
        reminder: optionalString(raw.reminder, '随笔提醒', 2000),
        next: optionalString(raw.next, '随笔下一步', 2000),
      }
      const board = await mutateToday((next, today, now) => {
        const date = requestedDate ?? today
        const period = journalPeriod(scope, date)
        const existing = next.journal.find((entry) => entry.scope === scope && entry.period === period)
        if (existing === undefined) {
          next.journal.push({
            id: randomUUID(),
            scope,
            period,
            ...input,
            createdAt: now,
            updatedAt: now,
          })
        } else {
          existing.summary = input.summary
          existing.reminder = input.reminder
          existing.next = input.next
          existing.updatedAt = now
        }
      }, requestedDate ?? undefined)
      return result(board, `已保存${scope === 'daily' ? '日记' : scope === 'weekly' ? '周记' : scope === 'monthly' ? '月记' : '年记'}`)
    }

    if (action === 'journal_delete') {
      const id = requiredString(raw.id, '随笔 id', 100)
      const board = await mutateToday((next) => {
        const entry = next.journal.find((candidate) => candidate.id === id)
        if (entry === undefined) invalid('找不到这篇随笔')
        next.journal = next.journal.filter((candidate) => candidate.id !== id)
      })
      return result(board, '已删除随笔')
    }

    if (action === 'template_save') {
      const id = raw.id === undefined ? null : requiredString(raw.id, '任务 id', 100)
      if (id === null && raw.title === undefined) invalid('template_save 需要今日任务 id 或任务标题')
      const board = await mutateToday((next, today, now) => {
        const task = id === null ? undefined : next.tasks.find((candidate) => candidate.id === id && candidate.date === today)
        if (id !== null && task === undefined) invalid('找不到今天的这项任务')
        const input = templateInput(raw, next, task, now)
        next.templates.push({
          id: randomUUID(),
          ...input,
          categorySignature: categorySignatureOf(input),
          sourceTaskId: task?.id ?? null,
          createdAt: now,
          updatedAt: now,
        })
      })
      return result(board, '已保存任务模板')
    }

    if (action === 'template_apply') {
      if (raw.templateId !== undefined && raw.ids !== undefined) invalid('template_apply 的 templateId 与 ids 不能同时使用')
      if (raw.templateId === undefined && raw.ids === undefined) invalid('template_apply 需要 templateId 或 ids')
      const templateId = raw.templateId === undefined ? null : requiredString(raw.templateId, 'templateId', 100)
      const ids = templateId === null ? stringIds(raw.ids, 'ids') : null
      const requestedDate = raw.date === undefined ? null : inputDate(raw.date, '应用日期')
      const dueAtOverride = raw.dueAt === undefined ? undefined : inputDueAt(raw.dueAt)
      const board = await mutateToday((next, today, now) => {
        const targetDate = requestedDate ?? today
        const selected = templateId === null ? ids : [templateId]
        for (const id of selected) {
          const template = next.templates.find((candidate) => candidate.id === id)
          if (template === undefined) invalid('找不到这个任务模板')
          next.tasks.push(makeTask({
            title: template.title,
            notes: template.notes,
            dueAt: dueAtOverride === undefined ? dueAtForDate(template.dueAt, targetDate) : dueAtOverride,
            category: template.category,
            categorySource: template.categorySource,
            priority: template.priority,
            repeat: template.repeat,
          }, targetDate, now))
        }
      }, requestedDate ?? undefined)
      return result(board, '已应用任务模板', requestedDate ?? undefined)
    }

    if (action === 'template_delete') {
      const id = requiredString(raw.id, '模板 id', 100)
      const board = await mutateToday((next) => {
        const template = next.templates.find((candidate) => candidate.id === id)
        if (template === undefined) invalid('找不到这个任务模板')
        next.templates = next.templates.filter((candidate) => candidate.id !== id)
      })
      return result(board, '已删除任务模板')
    }

    if (action === 'schedule_template_save') {
      const sourceId = raw.id === undefined ? null : requiredString(raw.id, '日程 id', 100)
      const board = await mutateToday((next, today, now) => {
        const source = sourceId === null ? undefined : next.schedule.find((entry) => entry.id === sourceId && entry.date === today)
        if (sourceId !== null && source === undefined) invalid('找不到今天的这项日程')
        const input = scheduleTemplateInput(raw, source)
        next.scheduleTemplates.push({
          id: randomUUID(),
          ...input,
          sourceScheduleId: source?.id ?? null,
          createdAt: now,
          updatedAt: now,
        })
      })
      return result(board, '已保存日程模板')
    }

    if (action === 'schedule_template_apply') {
      const id = requiredString(raw.id, '日程模板 id', 100)
      const requestedDate = raw.date === undefined ? null : inputDate(raw.date, '应用日期')
      const board = await mutateToday((next, today, now) => {
        const template = next.scheduleTemplates.find((candidate) => candidate.id === id)
        if (template === undefined) invalid('找不到这个日程模板')
        next.schedule.push({
          id: randomUUID(),
          date: requestedDate ?? today,
          title: template.title,
          notes: template.notes,
          start: template.start,
          end: template.end,
          completed: false,
          goalId: null,
          createdAt: now,
          updatedAt: now,
        })
      }, requestedDate ?? undefined)
      return result(board, '已应用日程模板', requestedDate ?? undefined)
    }

    if (action === 'schedule_template_delete') {
      const id = requiredString(raw.id, '日程模板 id', 100)
      const board = await mutateToday((next) => {
        if (!next.scheduleTemplates.some((template) => template.id === id)) invalid('找不到这个日程模板')
        next.scheduleTemplates = next.scheduleTemplates.filter((template) => template.id !== id)
      })
      return result(board, '已删除日程模板')
    }

    if (action === 'plan_template_save') {
      const name = requiredString(raw.name, '计划模板名称', 100)
      if (!PLAN_KINDS.has(raw.kind)) invalid('计划模板类型只能是 workday、weekend 或 custom')
      const kind = raw.kind
      const board = await mutateToday((next, today, now) => {
        next.planTemplates.push({
          id: randomUUID(),
          name,
          kind,
          goals: next.tasks
            .filter((task) => task.date === today)
            .map((task) => ({
              title: task.title,
              notes: task.notes,
              category: task.category,
              priority: task.priority,
              repeat: task.repeat,
              dueAt: task.dueAt ?? null,
            })),
          schedule: next.schedule
            .filter((entry) => entry.date === today)
            .map((entry) => ({ start: entry.start, end: entry.end, title: entry.title, notes: entry.notes })),
          createdAt: now,
          updatedAt: now,
        })
      })
      return result(board, '已保存计划模板')
    }

    if (action === 'plan_template_apply') {
      const id = requiredString(raw.id, '计划模板 id', 100)
      const requestedDate = raw.date === undefined ? null : inputDate(raw.date, '应用日期')
      const board = await mutateToday((next, today, now) => {
        const template = next.planTemplates.find((candidate) => candidate.id === id)
        if (template === undefined) invalid('找不到这个计划模板')
        const targetDate = requestedDate ?? today
        for (const goal of template.goals) {
          next.tasks.push(makeTask({
            ...goal,
            dueAt: dueAtForDate(goal.dueAt, targetDate),
            categorySource: 'manual',
          }, targetDate, now))
        }
        for (const entry of template.schedule) {
          next.schedule.push({
            id: randomUUID(),
            date: targetDate,
            start: entry.start,
            end: entry.end,
            title: entry.title,
            notes: entry.notes,
            completed: false,
            goalId: null,
            createdAt: now,
            updatedAt: now,
          })
        }
      }, requestedDate ?? undefined)
      return result(board, '已应用计划模板', requestedDate ?? undefined)
    }

    if (action === 'plan_template_delete') {
      const id = requiredString(raw.id, '计划模板 id', 100)
      const board = await mutateToday((next) => {
        if (!next.planTemplates.some((template) => template.id === id)) invalid('找不到这个计划模板')
        next.planTemplates = next.planTemplates.filter((template) => template.id !== id)
      })
      return result(board, '已删除计划模板')
    }

    invalid(`不支持的操作：${action}`)
  }

  async function syncStatus() {
    const settings = normalizeSettings(table.get(STATE_KEY)?.settings)
    return {
      provider: 'feishu',
      credentialConfigured: (await readWebhook()) !== null,
      enabled: settings.sync.feishu.enabled,
      authorized: settings.sync.feishu.authorizedAt !== null,
      lastSentAt: settings.sync.feishu.lastSentAt,
    }
  }

  async function configureSync(raw) {
    const webhookUrl = requiredString(raw?.webhookUrl, '飞书 Webhook 地址', 500)
    if (!FEISHU_WEBHOOK_RE.test(webhookUrl)) invalid('飞书 Webhook 地址无效，仅支持 https://open.feishu.cn/open-apis/bot/v2/hook/...')
    if (!credentials || typeof credentials.modifyRecord !== 'function') invalid('飞书凭据服务不可用')
    if ((await readWebhook()) !== webhookUrl) {
      await mutateToday((next) => {
        next.settings.sync.feishu.enabled = false
        next.settings.sync.feishu.authorizedAt = null
      })
    }
    try {
      await credentials.modifyRecord(FEISHU_CREDENTIAL_KEY, async () => ({ kind: 'grant', payload: { webhookUrl } }))
    } catch {
      invalid('飞书 Webhook 保存失败')
    }
    return syncStatus()
  }

  async function authorizeSync(raw) {
    if (typeof raw?.authorized !== 'boolean') invalid('authorized 必须是布尔值')
    if (raw.authorized && (await readWebhook()) === null) invalid('请先配置有效的飞书 Webhook')
    await mutateToday((next, _today, now) => {
      next.settings.sync.feishu.authorizedAt = raw.authorized ? now : null
      if (!raw.authorized) next.settings.sync.feishu.enabled = false
    })
    return syncStatus()
  }

  async function toggleSync(raw) {
    if (typeof raw?.enabled !== 'boolean') invalid('enabled 必须是布尔值')
    if (raw.enabled) {
      const settings = normalizeSettings(table.get(STATE_KEY)?.settings)
      if (settings.sync.feishu.authorizedAt === null || (await readWebhook()) === null) invalid('启用飞书同步前必须先配置凭据并明确授权')
    }
    await mutateToday((next) => {
      next.settings.sync.feishu.enabled = raw.enabled
    })
    return syncStatus()
  }

  async function pushSync(raw) {
    const scope = raw?.scope
    if (scope !== 'summary' && scope !== 'tasks' && scope !== 'review') invalid('scope 只能是 summary、tasks 或 review')
    const settings = normalizeSettings(table.get(STATE_KEY)?.settings)
    if (!settings.sync.feishu.enabled || settings.sync.feishu.authorizedAt === null) invalid('飞书同步尚未启用或未授权')
    const webhookUrl = await readWebhook()
    if (webhookUrl === null) invalid('飞书 Webhook 凭据缺失或无效')
    if (typeof fetchImpl !== 'function') invalid('当前运行环境不支持飞书推送')
    const view = await snapshot()
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), FEISHU_PUSH_TIMEOUT_MS)
    let response
    try {
      response = await fetchImpl(webhookUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ msg_type: 'text', content: { text: pushMessage(view, scope) } }),
        signal: controller.signal,
      })
      if (response.ok === false) invalid(`飞书机器人返回 HTTP ${response.status}`)
      const text = typeof response.text === 'function' ? await response.text() : ''
      if (text.length > 0) {
        let payload
        try {
          payload = JSON.parse(text)
        } catch {
          invalid('飞书机器人返回了无效响应')
        }
        if (isRecord(payload) && payload.code !== undefined && payload.code !== 0) invalid('飞书机器人拒绝了推送，请检查 Webhook 与权限')
      }
    } catch (error) {
      if (error instanceof Error && /^飞书机器人(?:返回 HTTP|拒绝|返回了无效)/.test(error.message)) throw error
      invalid('飞书推送失败：请求超时或网络不可用')
    } finally {
      clearTimeout(timer)
    }
    const sentAt = new Date().toISOString()
    await table.update(STATE_KEY, (current) => {
      const next = structuredClone(current)
      migrateBoardInPlace(next)
      next.settings.sync.feishu.lastSentAt = sentAt
      validateBoard(next)
      return next
    })
    return syncStatus()
  }

  async function revokeSync() {
    await mutateToday((next) => {
      next.settings.sync.feishu.enabled = false
      next.settings.sync.feishu.authorizedAt = null
    })
    if (credentials && typeof credentials.deleteRecord === 'function') {
      try {
        await credentials.deleteRecord(FEISHU_CREDENTIAL_KEY)
      } catch {
        invalid('飞书 Webhook 删除失败')
      }
    }
    return syncStatus()
  }

  function exportBoard() {
    const next = structuredClone(table.get(STATE_KEY))
    migrateBoardInPlace(next)
    validateBoard(next)
    return {
      version: next.version,
      lastActiveDate: next.lastActiveDate,
      tasks: next.tasks,
      customCategories: next.customCategories,
      dismissedAutoCategories: next.dismissedAutoCategories,
      templates: next.templates,
      journal: next.journal,
      schedule: next.schedule,
      timetable: next.timetable,
      scheduleTemplates: next.scheduleTemplates,
      planTemplates: next.planTemplates,
      carryoverDismissedDate: next.carryoverDismissedDate,
      settings: normalizeSettings(next.settings),
    }
  }

  async function restoreBoard(rawBoard, date) {
    const next = structuredClone(rawBoard)
    migrateBoardInPlace(next)
    next.settings.sync.feishu.enabled = false
    next.settings.sync.feishu.authorizedAt = null
    validateBoard(next)
    await table.put(STATE_KEY, next)
    return toView(next, date)
  }

  return { snapshot, handleAction, exportBoard, restoreBoard, syncStatus, configureSync, authorizeSync, toggleSync, pushSync, revokeSync }
}

// 接口层：确定性 daily_tasks 工具，只映射本地业务动作。
function toolDefinition(service) {
  return {
    name: 'daily_tasks',
    description: '管理 DSH“拾光”面板、全天日程、课表、历史统计、分类、任务/日程/计划模板与日志。用户要求查看、新增、勾选、编辑、删除任务或日程，或管理分类/模板/日周记时使用；批量新增前先 list，删除或修改需用户明确授权。普通未完成任务不会自动顺延，只有用户明确确认时才执行 carryover；每天/工作日重复会自动生成实例。',
    parameters: {
      type: 'object',
      additionalProperties: false,
      properties: {
        action: {
          type: 'string',
          enum: ['list', 'snapshot', 'history', 'add', 'add_many', 'update', 'set_completed', 'delete', 'schedule_save', 'schedule_delete', 'schedule_set_completed', 'timetable_save', 'schedule_template_save', 'schedule_template_apply', 'schedule_template_delete', 'plan_template_save', 'plan_template_apply', 'plan_template_delete', 'carryover', 'dismiss_carryover', 'settings_update', 'dailyReview_mark', 'dailyReview_claim', 'journal_save', 'journal_delete', 'template_save', 'template_apply', 'template_delete', 'category_create', 'category_update', 'category_delete'],
          description: '要执行的操作。schedule_save 新增或更新全天日程，可用 goalId 直接关联今日未完成目标并自动取标题；schedule_delete 按 id 删除，schedule_set_completed 切换完成状态；timetable_save 整体替换课表；schedule_template_save/schedule_template_apply/schedule_template_delete 管理日程模板；plan_template_save 快照今日任务和日程，plan_template_apply 批量创建，plan_template_delete 删除；carryover 为显式顺延，settings_update/dailyReview_mark 管理本地设置，dailyReview_claim 原子认领今日复盘提醒，journal_save 按日/周/月/年覆盖保存、journal_delete 按 id 删除，template_save/template_apply/template_delete 管理任务模板。',
        },
        date: {
          type: 'string',
          description: 'list/snapshot/history/template_apply/schedule_template_apply/plan_template_apply/journal_save/schedule_save 可选：YYYY-MM-DD 查看、应用或记录日期，默认今天。',
        },
        id: {
          type: 'string',
          description: 'update/set_completed/delete/journal_delete/template_delete/schedule_delete/schedule_set_completed/schedule_template_apply/schedule_template_delete/plan_template_apply/plan_template_delete 必填：任务、日志、模板或日程 id；template_save 可用今日任务 id，schedule_template_save 可用今日日程 id，schedule_save 可选已有日程 id。',
        },
        goalId: {
          type: ['string', 'null'],
          description: 'schedule_save 可选：关联今日未完成目标 id；传入后自动使用目标标题，null 表示普通日程。',
        },
        ids: {
          type: 'array',
          description: 'carryover 或 template_apply 必填：任务 id 或模板 id 数组；carryover 不能与 all 同用，template_apply 不能与 templateId 同用。',
          items: { type: 'string' },
        },
        all: {
          type: 'boolean',
          description: 'carryover 可选：true 顺延全部普通未完成候选，不能与 ids 同用。',
        },
        templateId: {
          type: 'string',
          description: 'template_apply 必填：单个模板 id，与 ids 二选一。',
        },
        title: {
          type: 'string',
          description: 'add/update 的任务标题；template_save 无 id 时必填；schedule_save 新建时必填，但传入 goalId 时可省略并自动使用目标标题，更新时省略则保留；schedule_template_save 无来源日程 id 时必填。',
        },
        notes: {
          type: 'string',
          description: 'add/update/template_save/schedule_save/schedule_template_save 可选备注。',
        },
        start: {
          type: 'string',
          pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$',
          description: 'schedule_save 必填：HH:mm 开始时间，范围 00:00-23:59；schedule_template_save 无来源日程 id 时必填。',
        },
        end: {
          type: ['string', 'null'],
          pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$',
          description: 'schedule_save/schedule_template_save 可选：null 或 HH:mm 结束时间；若填写必须晚于 start。',
        },
        scope: {
          type: 'string',
          enum: ['daily', 'weekly', 'monthly', 'yearly'],
          description: 'journal_save 必填：日记、周记、月记或年记；周/月/年自动归一到对应周期起点。',
        },
        summary: {
          type: 'string',
          description: 'journal_save 可选：随笔总结，可为空，trim 后最多 2000 字。',
        },
        reminder: {
          type: 'string',
          description: 'journal_save 可选：随笔提醒，可为空，trim 后最多 2000 字。',
        },
        next: {
          type: 'string',
          description: 'journal_save 可选：随笔下一步，可为空，trim 后最多 2000 字。',
        },
        dueAt: {
          type: ['string', 'null'],
          description: 'add/update/template_save/template_apply 可选：null 或带时区的 ISO 8601 到期时间。',
        },
        settings: {
          type: 'object',
          additionalProperties: false,
          description: 'settings_update 可选：appearance 外观、reminders.enabled/leadMinutes、dailyReview.enabled/time 与 schedule.mode/workStart/workEnd。',
          properties: {
            appearance: {
              type: 'string',
              enum: ['light', 'dark'],
              description: '可选：界面外观，默认 light。',
            },
            reminders: {
              type: 'object',
              additionalProperties: false,
              properties: {
                enabled: { type: 'boolean' },
                leadMinutes: { type: 'integer', minimum: 1, maximum: 10080 },
              },
            },
            dailyReview: {
              type: 'object',
              additionalProperties: false,
              properties: {
                enabled: { type: 'boolean' },
                time: { type: 'string', pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$' },
              },
            },
            schedule: {
              type: 'object',
              additionalProperties: false,
              description: '可选：学生/工作模式与工作起止时间；默认 student、09:00、18:00，workEnd 必须晚于 workStart。',
              properties: {
                mode: { type: 'string', enum: ['student', 'work'] },
                workStart: { type: 'string', pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$' },
                workEnd: { type: 'string', pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$' },
              },
            },
          },
        },
        category: {
          type: 'string',
          description: 'add/update 可选：auto 使用本地规则分类，未匹配固定类型时自动创建自定义分类；也可指定 board.categories 中的分类 id。template_save 可使用 auto 或 board.categories 中的分类 id。',
        },
        categoryId: {
          type: 'string',
          description: 'category_update/category_delete 必填：自定义分类 id。',
        },
        name: {
          type: 'string',
          description: 'category_create 必填、category_update 可选：分类名称，最多 20 字；plan_template_save 必填：计划模板名称，最多 100 字。',
        },
        kind: {
          type: 'string',
          enum: ['workday', 'weekend', 'custom'],
          description: 'plan_template_save 必填：计划模板类型。',
        },
        icon: {
          type: 'string',
          description: 'category_create/category_update 可选：分类图标或 emoji。',
        },
        tone: {
          type: 'string',
          enum: ['brand', 'success', 'warn', 'idle', 'error'],
          description: 'category_create/category_update 可选：分类强调色。',
        },
        reassignTo: {
          type: 'string',
          description: 'category_delete 可选：删除后任务转入的分类 id，默认 other。',
        },
        priority: {
          type: 'string',
          enum: ['low', 'normal', 'high'],
          description: '可选优先级，默认 normal。',
        },
        repeat: {
          type: 'string',
          enum: ['none', 'daily', 'weekdays'],
          description: '可选重复规则，默认 none；daily/weekdays 自动生成实例。',
        },
        completed: {
          type: 'boolean',
          description: 'set_completed/schedule_set_completed 必填：true 完成，false 恢复待办。',
        },
        entries: {
          type: 'array',
          maxItems: 500,
          description: 'timetable_save 必填：完整课表条目数组，整体替换现有课表；空数组清空课表。',
          items: {
            type: 'object',
            additionalProperties: false,
            properties: {
              id: { type: 'string', minLength: 1, maxLength: 100, description: '课表条目 id。' },
              weekday: { type: 'integer', minimum: 1, maximum: 7, description: '星期，周一 1 到周日 7。' },
              start: { type: 'string', pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$', description: 'HH:mm 开始时间。' },
              end: { type: 'string', pattern: '^(?:[01]\\d|2[0-3]):[0-5]\\d$', description: 'HH:mm 结束时间，必须晚于 start。' },
              title: { type: 'string', minLength: 1, maxLength: 200, description: '课程或安排标题。' },
            },
            required: ['id', 'weekday', 'start', 'end', 'title'],
          },
        },
        tasks: {
          type: 'array',
          description: 'add_many 必填：要批量添加的任务。',
          items: {
            type: 'object',
            additionalProperties: false,
            properties: {
              title: { type: 'string', description: '任务标题。' },
              notes: { type: 'string', description: '可选备注。' },
              dueAt: { type: ['string', 'null'], description: '可选：null 或带时区的 ISO 8601 到期时间。' },
              category: { type: 'string', description: '可选：auto 使用本地规则分类；也可指定 board.categories 中的分类 id。' },
              priority: { type: 'string', enum: ['low', 'normal', 'high'], description: '可选优先级。' },
              repeat: { type: 'string', enum: ['none', 'daily', 'weekdays'], description: '可选重复规则。' },
            },
            required: ['title'],
          },
        },
      },
      required: ['action'],
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          ok: { type: 'boolean', const: true },
          message: { type: 'string' },
          board: { description: '指定日期的任务、全天日程、课表、分类、任务/日程/计划模板、日志、设置、提醒、复盘摘要、统计、顺延候选、洞察与历史日期。' },
          claimed: { type: 'boolean', description: 'dailyReview_claim 返回：是否首次认领今日复盘提醒。' },
        },
        required: ['ok', 'message', 'board'],
      },
      render: (_args, value) => [{ type: 'text', text: `${value.message}\n${JSON.stringify(value.board)}` }],
    },
    async execute(args) {
      return service.handleAction(args)
    },
    presentCall: (args) => ({
      card: 'generic',
      title: args.action === 'list' || args.action === 'snapshot' || args.action === 'history' ? '查看拾光' : '更新拾光',
      kind: 'other',
      rawInput: args,
    }),
  }
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  })
  res.end(body)
}

async function readJsonBody(req) {
  if (!String(req.headers['content-type'] ?? '').toLowerCase().startsWith('application/json')) invalid('请求必须是 application/json')
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > REQUEST_BODY_LIMIT) invalid('请求内容过大')
    chunks.push(chunk)
  }
  if (size === 0) invalid('请求内容不能为空')
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    invalid('请求 JSON 格式无效')
  }
}

function checkSameOrigin(req) {
  const fetchSite = req.headers['sec-fetch-site']
  if (fetchSite === 'cross-site') invalid('不允许跨站访问每日任务接口')
  const origin = req.headers.origin
  if (typeof origin !== 'string' || origin.length === 0) return
  let originHost
  try {
    originHost = new URL(origin).host
  } catch {
    invalid('Origin 无效')
  }
  if (originHost !== req.headers.host) invalid('不允许跨源访问每日任务接口')
}

function methodNotAllowed(res, allowed) {
  sendJson(res, 405, { ok: false, error: `仅支持 ${allowed}` })
}

// 接口层：同源本地 HTTP API，供 React 客户端使用。
function createRoutes(service) {
  const main = {
    kind: 'exact',
    path: API_PATH,
    async handler(req, res) {
      try {
        checkSameOrigin(req)
        if (req.method === 'GET') {
          sendJson(res, 200, { ok: true, board: await service.snapshot() })
          return
        }
        if (req.method !== 'POST') {
          methodNotAllowed(res, 'GET 和 POST')
          return
        }
        const body = await readJsonBody(req)
        sendJson(res, 200, await service.handleAction(body))
      } catch (error) {
        sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
      }
    },
  }
  const exportRoute = {
    kind: 'exact',
    path: `${API_PATH}/export`,
    async handler(req, res) {
      try {
        checkSameOrigin(req)
        if (req.method !== 'GET') {
          methodNotAllowed(res, 'GET')
          return
        }
        sendJson(res, 200, { ok: true, data: service.exportBoard() })
      } catch (error) {
        sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
      }
    },
  }
  const restoreRoute = {
    kind: 'exact',
    path: `${API_PATH}/restore`,
    async handler(req, res) {
      try {
        checkSameOrigin(req)
        if (req.method !== 'POST') {
          methodNotAllowed(res, 'POST')
          return
        }
        const body = await readJsonBody(req)
        if (!isRecord(body) || !Object.hasOwn(body, 'board')) invalid('请求必须包含 board')
        sendJson(res, 200, { ok: true, board: await service.restoreBoard(body.board) })
      } catch (error) {
        sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
      }
    },
  }
  function syncRoute(path, method, execute) {
    return {
      kind: 'exact',
      path: `${API_PATH}/sync${path}`,
      async handler(req, res) {
        try {
          checkSameOrigin(req)
          if (req.method !== method) {
            methodNotAllowed(res, method)
            return
          }
          const hasJsonBody = String(req.headers['content-type'] ?? '').toLowerCase().startsWith('application/json')
          const body = hasJsonBody ? await readJsonBody(req) : {}
          sendJson(res, 200, { ok: true, status: await execute(body) })
        } catch (error) {
          sendJson(res, 400, { ok: false, error: error instanceof Error ? error.message : String(error) })
        }
      },
    }
  }

  return [
    main,
    exportRoute,
    restoreRoute,
    syncRoute('', 'GET', () => service.syncStatus()),
    syncRoute('/configure', 'POST', (body) => service.configureSync(body)),
    syncRoute('/authorize', 'POST', (body) => service.authorizeSync(body)),
    syncRoute('/toggle', 'POST', (body) => service.toggleSync(body)),
    syncRoute('/push', 'POST', (body) => service.pushSync(body)),
    syncRoute('/revoke', 'POST', () => service.revokeSync()),
  ]
}

function createRoute(service) {
  return createRoutes(service)[0]
}

export const inject = ['storageDomain', 'credentials', 'webServer', 'tools', 'systemPrompt', 'clientModules']

export async function apply(ctx) {
  const domain = await ctx.storageDomain.open(domainSpec)
  ctx.effect(() => () => domain.close(), 'hungerg-daily-goals: close storage domain')

  const table = domain.table('board')
  if (table.get(STATE_KEY) === undefined) await table.put(STATE_KEY, initialBoard())

  const service = createService(table, ctx.credentials)

  ctx.effect(() => ctx.tools.register(toolDefinition(service)), 'hungerg-daily-goals: agent tool')
  ctx.effect(() => ctx.systemPrompt.section({
    name: 'hungerg:daily-tasks',
    order: 2450,
    text: SYSTEM_PROMPT_TEXT,
  }), 'hungerg-daily-goals: prompt guidance')
  for (const route of createRoutes(service)) {
    ctx.effect(() => ctx.webServer.register(route), `hungerg-daily-goals: local API ${route.path}`)
  }
  ctx.effect(() => {
    const timer = setTimeout(() => ctx.clientModules.rebuilt('hungerg-daily-goals'), 100)
    return () => clearTimeout(timer)
  }, 'hungerg-daily-goals: publish client artifact')
}
