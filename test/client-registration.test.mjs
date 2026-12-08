import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import vm from 'node:vm'

const source = await readFile(new URL('../client.js', import.meta.url), 'utf8')
assert.doesNotMatch(source, /\bsetNotice\b/)
assert.match(source, /Warm morning light theme/)
assert.match(source, /'meta\.title': '拾光'/)
assert.match(source, /'meta\.title': 'Gleam'/)
assert.doesNotMatch(source, /'meta\.title': '日序'|'meta\.title': 'Dayline'/)
const loaderPatch = await readFile(new URL('../cordis.patch.yml', import.meta.url), 'utf8')
assert.match(loaderPatch, /name: hungerg-daily-goals/)
assert.doesNotMatch(loaderPatch, /name: 拾光 Gleam/)
const brandSvg = await readFile(new URL('../icon.svg', import.meta.url), 'utf8')
assert.match(brandSvg, /aria-label="拾光 Gleam"/)
assert.match(brandSvg, /<title>拾光 Gleam<\/title>/)
assert.doesNotMatch(brandSvg, /<text>/)
assert.doesNotMatch(source, /data-hg-dark-appearance/)
assert.match(source, /\.hg-daily-panel\[data-hg-appearance="dark"\]/)
assert.match(source, /html body \.hg-daily-panel\[data-hg-appearance="dark"\]\{background:#171827!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-filters\{background:#211e35!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-ring\{background:conic-gradient/)
assert.match(source, /data-hg-appearance="dark"\]\{color-scheme:dark/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-editor,/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-switch:after\{background:#f3edff!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-add-button\{background:linear-gradient\(135deg,#5b3fd6,#a83ec9\)!important;color:#fff!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-picker-menu\{background:#211e35!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-picker-option\{color:#f3edff!important/)
assert.match(source, /data-hg-appearance="dark"\] \.hg-daily-picker-option\[aria-selected="true"\]\{background:#4c3570!important;color:#ffe1f4!important/)
assert.match(source, /@keyframes hg-daily-pop-in/)
assert.match(source, /@keyframes hg-daily-modal-in/)
assert.match(source, /\.hg-daily-picker-menu\{animation:hg-daily-pop-in/)
assert.match(source, /button:not\(\.hg-daily-check\):active:not\(:disabled\)\{transform:scale\(\.97\)\}/)
assert.match(source, /font-family:system-ui,-apple-system/)
assert.match(source, /\.hg-daily-task-title\{font-size:14px/)
assert.match(source, /\.hg-daily-schedule-event-title\{font-size:14px/)
assert.match(source, /\.hg-daily-row\[data-completed="true"\]\{opacity:1\}/)
assert.match(source, /\.hg-daily-trigger\[data-reminder="true"\]:after,\.hg-daily-layer \*/)
assert.match(source, /ReactDOM\.createPortal/)
assert.match(source, /const OVERLAY_THEME = \{/)
assert.match(source, /createExternalStore\(\{ open: false, board: null, todayBoard: null, reviewOpenNonce: 0 \}\)/)
assert.match(source, /function lockOverlaySurface\(element, appearance\)/)
assert.match(source, /function lockTransparentSurface\(element\)/)
assert.match(source, /function overlayAppearance\(rootRef\)/)
assert.match(source, /background-image:none!important/)
assert.match(source, /html body \.hg-select-list,html body \.hg-select-group\{background:transparent!important;background-color:transparent!important;background-image:none!important/)
assert.match(source, /Schedule focus mode: keep the day list and core actions/)
assert.match(source, /data-hg-schedule-focus/)
assert.match(source, /data-hg-schedule-filter/)
assert.match(source, /data-hg-schedule-suggestions/)
assert.match(source, /hg-daily-schedule-goal/)
assert.match(source, /\.hg-daily-schedule-event\[data-completed="true"\] \.hg-daily-check/)
assert.match(source, /scheduleStartsIn:/)
assert.match(source, /\.hg-daily-schedule-focus\{display:flex/)
assert.match(source, /\.hg-time-select\{width:100%;min-width:0\}/)
assert.match(source, /\.hg-daily-field-grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\);gap:14px\}/)
assert.match(source, /@keyframes hg-daily-row-enter/)
assert.match(source, /@keyframes hg-daily-composer-flash/)
assert.match(source, /'data-added': String\(added\)/)
assert.match(source, /\.hg-daily-schedule\[data-hg-schedule-simple="true"\] \.hg-daily-time-row\[data-empty="true"\]\{display:none!important/)
assert.match(source, /\.hg-daily-schedule-editor\[data-hg-schedule-simple="true"\] :is\(\.hg-daily-schedule-date/)
assert.match(source, /\.hg-select-popover\[data-hg-appearance="dark"\]\{background:#211e35!important/)
assert.match(source, /backgroundColor: '#211e35', color: '#f3edff'/)
assert.match(source, /document\.querySelector\?\.\('\.hg-daily-panel'\)/)
assert.doesNotMatch(source, /hg-daily-panel-shell|hg-daily-panel-dawn|hg-daily-aurora|hg-daily-sun-wake/)
assert.match(source, /function CalendarPopover/)
assert.match(source, /\.hg-daily-history-nav\{display:grid;grid-template-columns:36px minmax\(150px,1fr\) 36px auto/)
assert.match(source, /\.hg-select-popover\{background:#211e35!important/)
const instrumented = source.replace(
  "const panelStore = createExternalStore({ open: false, board: null, todayBoard: null, reviewOpenNonce: 0 })",
  "const panelStore = createExternalStore({ open: false, board: null, todayBoard: null, reviewOpenNonce: 0 }); globalThis.__HG_PANEL_STORE__ = panelStore",
).replace(
  "    function TaskEditor({",
  "    globalThis.__HG_TASK_EDITOR__ = TaskEditor\n\n    function TaskEditor({",
).replace(
  "    function plainGoalTitle(value, t) {",
  "    globalThis.__HG_PLAIN_GOAL_TITLE__ = plainGoalTitle\n\n    function plainGoalTitle(value, t) {",
).replace(
  "    function categoriesOf(board) {",
  "    globalThis.__HG_CATEGORIES_OF__ = categoriesOf\n\n    function categoriesOf(board) {",
).replace(
  "    function localCategoryIcon(name) {",
  "    globalThis.__HG_LOCAL_CATEGORY_ICON__ = localCategoryIcon\n\n    function localCategoryIcon(name) {",
).replace(
  "    function CategoryManager({ board, t, busy, onClose, onSave, onDelete }) {",
  "    globalThis.__HG_CATEGORY_MANAGER__ = CategoryManager\n\n    function CategoryManager({ board, t, busy, onClose, onSave, onDelete }) {",
).replace(
  "    function ReviewView({ board, t, busy, onExport, onImport, onOpenToday, onEditJournal, panelId }) {",
  "    globalThis.__HG_REVIEW_VIEW__ = ReviewView\n\n    function ReviewView({ board, t, busy, onExport, onImport, onOpenToday, onEditJournal, panelId }) {",
).replace(
  "    function JournalArchive({ board, t, busy, onEdit }) {",
  "    globalThis.__HG_JOURNAL_ARCHIVE__ = JournalArchive\n\n    function JournalArchive({ board, t, busy, onEdit }) {",
).replace(
  "    function JournalCard({ board, t, busy, onEdit }) {",
  "    globalThis.__HG_JOURNAL_CARD__ = JournalCard\n\n    function JournalCard({ board, t, busy, onEdit }) {",
).replace(
  "    function JournalEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {",
  "    globalThis.__HG_JOURNAL_EDITOR__ = JournalEditor\n\n    function JournalEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {",
).replace(
  "    function journalPeriodFor(scope, date) {",
  "    globalThis.__HG_JOURNAL_PERIOD_FOR__ = journalPeriodFor\n\n    function journalPeriodFor(scope, date) {",
).replace(
  "    function TemplatesView({",
  "    globalThis.__HG_TEMPLATES_VIEW__ = TemplatesView\n\n    function TemplatesView({",
).replace(
  "    function PlanEditor({ t, busy, onSave, onClose }) {",
  "    globalThis.__HG_PLAN_EDITOR__ = PlanEditor\n\n    function PlanEditor({ t, busy, onSave, onClose }) {",
).replace(
  "    function CarryoverCard({ candidates, groups: providedGroups, board, t, selected, busy, onToggle, onToggleAll, onApply, onSkip }) {",
  "    globalThis.__HG_CARRYOVER_CARD__ = CarryoverCard\n\n    function CarryoverCard({ candidates, groups: providedGroups, board, t, selected, busy, onToggle, onToggleAll, onApply, onSkip }) {",
).replace(
  "    function ScheduleView({",
  "    globalThis.__HG_SCHEDULE_VIEW__ = ScheduleView\n\n    function ScheduleView({",
).replace(
  "    function TimetableImport({ t, busy, initialText = '', onImport, onClose }) {",
  "    globalThis.__HG_TIMETABLE_IMPORT__ = TimetableImport\n\n    function TimetableImport({ t, busy, initialText = '', onImport, onClose }) {",
).replace(
  "    function ScheduleEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {",
  "    globalThis.__HG_SCHEDULE_EDITOR__ = ScheduleEditor\n\n    function ScheduleEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {",
).replace(
  "    function SettingsView({",
  "    globalThis.__HG_SETTINGS_VIEW__ = SettingsView\n\n    function SettingsView({",
).replace(
  "    function lockOverlaySurface(element, appearance) {",
  "    globalThis.__HG_LOCK_OVERLAY_SURFACE__ = lockOverlaySurface\n\n    function lockOverlaySurface(element, appearance) {",
).replace(
  "    function lockTransparentSurface(element) {",
  "    globalThis.__HG_LOCK_TRANSPARENT_SURFACE__ = lockTransparentSurface\n\n    function lockTransparentSurface(element) {",
).replace(
  "    function SelectMenu({",
  "    globalThis.__HG_SELECT_MENU__ = SelectMenu\n\n    function SelectMenu({",
).replace(
  "    function TimeField({",
  "    globalThis.__HG_TIME_FIELD__ = TimeField\n\n    function TimeField({",
).replace(
  "    function DateField({",
  "    globalThis.__HG_DATE_FIELD__ = DateField\n\n    function DateField({",
).replace(
  "    function CalendarPopover({",
  "    globalThis.__HG_CALENDAR_POPOVER__ = CalendarPopover\n\n    function CalendarPopover({",
)
let registration
const style = { dataset: {}, textContent: '', remove() {} }
const context = {
  window: { __ModuleLoader__: { load(value) { registration = value } }, setTimeout: () => 0 },
  document: { createElement: () => style, head: { appendChild() {} } },
  console,
}
vm.runInNewContext(instrumented, context, { filename: 'client.js' })
assert.equal(registration.id, 'hungerg-daily-goals')

// 轻量 hook 运行时：只有 TaskOverlay 的渲染会接管 state，其余组件仍走无状态桩。
let hookCtx = null
const React = {
  createElement: (type, props, ...children) => ({ type, props, children }),
  useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
  useEffect: () => {},
  useState: (initial) => {
    if (hookCtx === null) return [typeof initial === 'function' ? initial() : initial, () => {}]
    const ctx = hookCtx
    const index = ctx.index++
    if (!(index in ctx.values)) ctx.values[index] = typeof initial === 'function' ? initial() : initial
    return [ctx.values[index], (next) => {
      ctx.values[index] = typeof next === 'function' ? next(ctx.values[index]) : next
    }]
  },
  useCallback: (callback) => callback,
  useRef: (initial) => {
    if (hookCtx === null) return { current: initial }
    const index = hookCtx.index++
    if (!(index in hookCtx.values)) hookCtx.values[index] = { current: initial }
    return hookCtx.values[index]
  },
}
const plugin = registration.factory((name) => {
  if (name === 'react') return React
  throw new Error(`unexpected require: ${name}`)
})

const slots = []
const effects = []
const ctx = {
  locale: {
    bind: () => (key) => key,
    register: () => () => {},
    subscribe: () => () => {},
    getLocale: () => ({ active: 'zh' }),
  },
  effect(callback) {
    const dispose = callback()
    effects.push(dispose)
    return dispose
  },
  slots: {
    inject(name, callback) {
      assert.equal(name === 'conversation.session.header.actions' || name === 'shell.overlay', true)
      callback()
    },
    register(options, component) {
      slots.push({ options, component })
      return () => {}
    },
  },
}

plugin.apply(ctx)
assert.equal(slots.length, 2)
assert.equal(slots[0].options.name, 'conversation.session.header.actions')
assert.equal(slots[1].options.name, 'shell.overlay')

const triggerElement = slots[0].component({})
const triggerTree = triggerElement.type(triggerElement.props)
assert.equal(triggerTree.type, 'button')
assert.equal(triggerTree.props['data-hg-daily-trigger'], 'true')
assert.ok(findElement(triggerTree, 'BrandMark'))

const overlayElement = slots[1].component({})
const wrappedOverlay = overlayElement.type(overlayElement.props)
assert.equal(wrappedOverlay.type.name, 'TaskOverlay')

const overlayHooks = { values: [], index: 0 }
function renderOverlay(props) {
  overlayHooks.index = 0
  hookCtx = overlayHooks
  try {
    return wrappedOverlay.type(props)
  } finally {
    hookCtx = null
  }
}

assert.equal(context.__HG_PANEL_STORE__.getSnapshot().open, false)
assert.equal(renderOverlay(wrappedOverlay.props), null)
context.__HG_PANEL_STORE__.set({ open: true })

function findElement(node, name) {
  if (Array.isArray(node)) {
    for (const child of node) {
      const found = findElement(child, name)
      if (found) return found
    }
    return undefined
  }
  if (node === null || typeof node !== 'object') return undefined
  if (typeof node.type === 'function' && node.type.name === name) return node
  return findElement(node.children, name)
}

function findAll(node, predicate, found = []) {
  if (Array.isArray(node)) {
    for (const child of node) findAll(child, predicate, found)
    return found
  }
  if (node === null || typeof node !== 'object') return found
  if (predicate(node)) found.push(node)
  findAll(node.children, predicate, found)
  return found
}

const customCategory = { id: 'custom_11111111-1111-4111-8111-111111111111', name: '竞赛准备', icon: '🏆', tone: 'warn', custom: true }
const candidate = {
  id: 'old-task', seriesId: 'old-task', date: '2026-11-26', title: '昨日未完成', notes: '', category: 'life',
  priority: 'normal', repeat: 'none', completed: false, createdAt: '2026-11-26T00:00:00.000Z',
  updatedAt: '2026-11-26T00:00:00.000Z', completedAt: null, carriedFrom: null,
}
const board = {
  today: '2026-11-27',
  date: '2026-11-27',
  isToday: true,
  categories: [
    { id: 'life', name: '生活', icon: '🧹', tone: 'success', custom: false },
    { id: 'course', name: '大学课程', icon: '📚', tone: 'brand', custom: false },
    { id: 'self', name: '自主学习', icon: '🧠', tone: 'warn', custom: false },
    { id: 'other', name: '其他', icon: '📌', tone: 'idle', custom: false },
    customCategory,
  ],
  tasks: [{
    id: 'task-1', seriesId: 'task-1', date: '2026-11-27', title: '整理错题', notes: '', category: 'course',
    priority: 'high', repeat: 'none', completed: false, createdAt: '2026-11-27T00:00:00.000Z',
    updatedAt: '2026-11-27T00:00:00.000Z', completedAt: null, carriedFrom: null,
  }, {
    id: 'task-2', seriesId: 'task-2', date: '2026-11-27', title: '刷竞赛题', notes: '', category: customCategory.id,
    priority: 'normal', repeat: 'daily', dueAt: '2026-11-27T14:00:00.000Z', completed: false, createdAt: '2026-11-27T00:00:00.000Z',
    updatedAt: '2026-11-27T00:00:00.000Z', completedAt: null, carriedFrom: null,
  }],
  stats: { total: 2, completed: 0, remaining: 2, progress: 0 },
  carriedToday: 0,
  carryoverCandidates: [candidate],
  carryoverDismissed: false,
  templates: [{ id: 'template-1', title: '每日错题', notes: '', category: 'course', priority: 'normal', repeat: 'daily' }],
  journal: [{ id: 'journal-1', scope: 'daily', period: '2026-11-27', summary: '昨天完成了错题整理', reminder: '今天先做最重要的一项', next: '明天继续复盘', createdAt: '2026-11-27T00:00:00.000Z', updatedAt: '2026-11-27T00:00:00.000Z' }],
  schedule: [{ id: 'schedule-1', date: '2026-11-27', start: '09:00', end: '10:00', title: '整理错题', notes: '先做数学', completed: false, createdAt: '2026-11-27T00:00:00.000Z', updatedAt: '2026-11-27T00:00:00.000Z' }],
  scheduleTemplates: [{ id: 'schedule-template-1', title: '晚间学习', notes: '', start: '20:00', end: '21:00', createdAt: '2026-11-27T00:00:00.000Z', updatedAt: '2026-11-27T00:00:00.000Z' }],
  timetable: [{ id: 'class-1', weekday: 5, start: '09:00', end: '10:00', title: '高等数学' }],
  planTemplates: [{ id: 'plan-1', name: '标准工作日', kind: 'workday', goals: [{ title: '整理错题', notes: '', category: 'course', priority: 'normal', repeat: 'none', dueAt: null }], schedule: [{ start: '09:00', end: '10:00', title: '整理错题', notes: '' }], createdAt: '2026-11-27T00:00:00.000Z', updatedAt: '2026-11-27T00:00:00.000Z' }],
  insights: { totalCompleted: 9, overallRate: 45, weekRate: 52, streak: 3, bestDay: 5, daily: [{ date: '2026-11-27', total: 2, completed: 1, rate: 50 }] },
  historyDates: ['2026-11-26', '2026-11-27'],
  settings: {
    appearance: 'light',
    schedule: { mode: 'student', workStart: '09:00', workEnd: '18:00' },
    reminders: { enabled: false, leadMinutes: 30 },
    dailyReview: { enabled: false, time: '21:30', lastPreviewDate: null },
    sync: { feishu: { enabled: false, authorizedAt: null, lastSentAt: null } },
  },
  reminderDue: [],
  reviewSummary: { total: 2, completed: 0, remaining: 2, progress: 0, unfinished: ['整理错题', '刷竞赛题'] },
}
context.__HG_PANEL_STORE__.set({ open: true, board, todayBoard: board })
const openOverlayElement = slots[1].component({})
const wrappedOpenOverlay = openOverlayElement.type(openOverlayElement.props)
const openOverlayTree = renderOverlay(wrappedOpenOverlay.props)
assert.equal(openOverlayTree.type, 'div')
assert.equal(openOverlayTree.props.className, 'hg-daily-layer')
const panel = findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-panel')[0]
assert.ok(panel)
assert.equal(panel.props['aria-modal'], 'true')
assert.equal(panel.props['data-hg-appearance'], 'light')
assert.ok(findElement(openOverlayTree, 'TodayJournalStrip'))
assert.equal(findElement(openOverlayTree, 'TaskSummary'), undefined)
assert.equal(findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-energy').length, 0)
assert.equal(findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-carried').length, 0)
assert.equal(findAll(openOverlayTree, (node) => node.props?.['data-hg-ai-status'] === '').length, 0)
assert.ok(findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-day-bar').length === 1)
assert.equal(findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-footer').length, 0)
const header = findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-header')[0]
assert.ok(header)
assert.deepEqual(header.children.map((child) => child.props?.className), [
  'hg-daily-header-decor',
  'hg-daily-header-row',
  undefined,
])
assert.equal(header.children[2].type?.name, 'CheerLine')
assert.deepEqual(header.children[1].children.map((child) => child.props?.className), [
  'hg-daily-heading-icon hg-daily-brand-host',
  'hg-daily-heading',
  'hg-daily-header-actions',
])
assert.ok(findElement(header, 'BrandMark'))
assert.equal(findAll(header, (node) => node.props?.className === 'hg-daily-energy').length, 0)
assert.equal(findAll(header, (node) => node.props?.className === 'hg-daily-tabs').length, 0)
assert.equal(findAll(header, (node) => node.props?.['data-hg-view'] === 'today').length, 0)
const boundary = findAll(openOverlayTree, (node) => typeof node.type === 'function' && node.type.name === 'PanelBoundary')[0]
assert.ok(boundary)
assert.equal(boundary.children.some((child) => child.props?.className === 'hg-daily-energy'), false)
assert.ok(boundary.children.some((child) => child.props?.className === 'hg-daily-tabs'))

const tabs = findAll(openOverlayTree, (node) => node.type === 'button' && node.props?.role === 'tab' && String(node.props?.className || '').includes('hg-daily-tab'))
assert.equal(tabs.length, 5)
const dayTabs = findAll(openOverlayTree, (node) => node.type === 'button' && node.props?.role === 'tab' && String(node.props?.className || '').includes('hg-daily-day-switch') === false && node.props?.['aria-selected'] !== undefined && (node.children.flat().includes('dayGoals') || node.children.flat().includes('daySchedule')))
assert.equal(dayTabs.length, 2)
assert.ok(findAll(openOverlayTree, (node) => node.props?.['data-hg-view'] === 'today').length === 1)
assert.ok(findElement(openOverlayTree, 'CarryoverCard'))
assert.equal(findAll(openOverlayTree, (node) => node.props?.['data-hg-ai-plan-launch'] === '').length, 0)
assert.doesNotMatch(source, /AiPlanComposer|ai_plan|aiPlan|SpeechRecognition|webkitSpeechRecognition|data-hg-voice-input|hg-daily-ai-|hg-daily-voice/)

// 回归：主 Tab 必须真的切换视图（3.8.0 曾把 view/setView 写成常量，导致除今日外全部点不动）。
assert.match(source, /const \[view, setView\] = React\.useState\('today'\)/)
for (const expected of ['today', 'history', 'review', 'templates', 'settings']) {
  const tab = tabs.find((node) => node.props.id === `hg-daily-tab-${expected}`)
  assert.ok(tab, `missing tab ${expected}`)
  tab.props.onClick()
  const tree = renderOverlay(wrappedOpenOverlay.props)
  const selected = findAll(tree, (node) => node.type === 'button' && node.props?.role === 'tab' && node.props?.['aria-selected'] === true && String(node.props?.className || '').includes('hg-daily-tab'))
  assert.deepEqual(selected.map((node) => node.props.id), [`hg-daily-tab-${expected}`])
  const componentName = { review: 'ReviewView', templates: 'TemplatesView', settings: 'SettingsView' }[expected]
  if (componentName) {
    const node = findElement(tree, componentName)
    assert.ok(node, `view ${expected} did not render`)
    assert.equal(node.props.panelId, `hg-daily-view-${expected}`)
  } else {
    assert.equal(findAll(tree, (node) => node.props?.['data-hg-view'] === expected).length, 1, `view ${expected} did not render`)
  }
}

const groupElements = findAll(openOverlayTree, (node) => typeof node.type === 'function' && node.type.name === 'TaskGroup')
assert.equal(groupElements.length, 2)
const customGroup = groupElements.find((node) => node.props.category.id === customCategory.id)
assert.ok(customGroup)
const customGroupTree = customGroup.type(customGroup.props)
assert.equal(customGroupTree.props['data-category'], customCategory.id)
const rowElement = findElement(customGroupTree, 'TaskRow')
assert.ok(rowElement)
const rowTree = rowElement.type(rowElement.props)
assert.equal(rowTree.props['data-task-id'], 'task-2')
assert.equal(findAll(rowTree, (node) => node.props?.['data-hg-task-glyph'] === '').length, 0)
assert.equal(rowTree.props.style['--hg-category-color'], 'var(--dsw-alias-state-warn-primary)')
assert.ok(findAll(rowTree, (node) => node.props?.className === 'hg-daily-due').length === 1)
assert.doesNotMatch(source, /TASK_ICON_RULES|taskPresentation|hg-daily-task-glyph/)
assert.equal(context.__HG_PLAIN_GOAL_TITLE__('🧠 插件完成 功能完善!', (key) => key), '插件完成 功能完善!')
assert.equal(context.__HG_PLAIN_GOAL_TITLE__('🛡️ 南审漏洞复现', (key) => key), '南审漏洞复现')
assert.equal(context.__HG_PLAIN_GOAL_TITLE__('🧠', (key) => key), 'untitledGoal')
assert.equal(context.__HG_CATEGORIES_OF__({ ...board, dismissedAutoCategories: [customCategory.name] }).some((category) => category.id === customCategory.id), false)
assert.doesNotMatch(source, /category_icon_preview|categoryIconAi|categoryIconMatching|onSuggestIcon|iconBusy|iconRevision/)
assert.match(source, /categoryIconAuto/)
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('竞赛准备'), '🏆')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('旅行准备'), '🧳')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('吃饭'), '🍚')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('喝水'), '💧')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('跳绳'), '🪢')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('看花'), '🌸')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('出去玩'), '🎡')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('Python 作业'), '🐍')
assert.equal(context.__HG_LOCAL_CATEGORY_ICON__('完全未知的新领域'), '✨')
assert.doesNotMatch(source, /\}, 2200\)/)
assert.match(source, /setIcon\(localCategoryIcon\(name\.trim\(\)\)\)/)
assert.notEqual(context.__HG_LOCAL_CATEGORY_ICON__('竞赛准备'), context.__HG_LOCAL_CATEGORY_ICON__('旅行准备'))

const chips = findAll(openOverlayTree, (node) => node.type === 'button' && String(node.props?.className || '').split(' ').includes('hg-daily-chip'))
assert.equal(chips.length, 0)
const manageButtons = findAll(openOverlayTree, (node) => node.type === 'button' && node.props?.className === 'hg-daily-manage-button')
assert.equal(manageButtons.length, 1)
assert.equal(manageButtons[0].props['aria-label'], 'manageCategories')
const composer = findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-composer')[0]
assert.ok(composer)
const composerChildren = composer.children.filter(Boolean)
assert.equal(composerChildren[0].props.className, 'hg-daily-composer-row')
assert.equal(composerChildren[0].children.filter(Boolean).length, 2)
assert.equal(composerChildren[1].props.className, 'hg-daily-composer-tools')
assert.equal(composerChildren[1].children.filter(Boolean).length, 3)
assert.ok(findAll(composer, (node) => node.props?.['data-hg-batch-toggle'] === '').length === 1)
assert.equal(findAll(openOverlayTree, (node) => node.props?.className === 'hg-daily-toolbar' && findAll(node, (child) => child.props?.['data-hg-batch-toggle'] === '').length > 0).length, 0)
assert.equal(findAll(openOverlayTree, (node) => node.props?.['data-hg-ai-chip'] === '').length, 0)
assert.doesNotMatch(source, /choose\('ai'\)/)
assert.match(source, /\{ value: 'auto'/)
const pickerElement = findAll(openOverlayTree, (node) => typeof node.type === 'function' && node.type.name === 'CategoryPicker')[0]
assert.ok(pickerElement)
const pickerElementTree = pickerElement.type(pickerElement.props)
const pickerTree = pickerElementTree.type(pickerElementTree.props)
const pickerButton = findAll(pickerTree, (node) => node.type === 'button' && node.props?.['data-hg-category-picker'] === '')[0]
assert.ok(pickerButton)
assert.equal(pickerButton.props['aria-haspopup'], 'listbox')
assert.equal(pickerButton.props['aria-expanded'], false)
assert.equal(findAll(pickerTree, (node) => node.props?.role === 'listbox').length, 0)
assert.match(source, /hg-daily-picker-menu/)
assert.match(source, /role: 'option'/)

const carryoverTree = context.__HG_CARRYOVER_CARD__({ candidates: [candidate], board, t: (key) => key, selected: [], busy: false, onToggle() {}, onToggleAll() {}, onApply() {}, onSkip() {} })
assert.equal(carryoverTree.props['data-hg-carryover'], '')
assert.ok(findAll(carryoverTree, (node) => node.type === 'input' && node.props.type === 'checkbox').length === 1)
const groupedCarryoverTree = context.__HG_CARRYOVER_CARD__({
  candidates: [
    { ...candidate, id: 'life-old', date: '2026-11-25', category: 'life' },
    { ...candidate, id: 'course-new', date: '2026-11-26', category: 'course' },
  ],
  board,
  t: (key) => key,
  selected: ['stale-id'],
  busy: true,
  onToggle() {}, onToggleAll() {}, onApply() {}, onSkip() {},
})
assert.deepEqual(findAll(groupedCarryoverTree, (node) => node.props?.['data-carryover-date']).map((node) => node.props['data-carryover-date']), ['2026-11-25', '2026-11-26'])
assert.ok(findAll(groupedCarryoverTree, (node) => node.props?.['data-carryover-category'] === 'life').length === 1)
assert.ok(findAll(groupedCarryoverTree, (node) => node.props?.['data-carryover-category'] === 'course').length === 1)
assert.ok(findAll(groupedCarryoverTree, (node) => node.type === 'input' && node.props.type === 'checkbox').every((node) => node.props.disabled === true))
assert.ok(findAll(groupedCarryoverTree, (node) => node.type === 'button' && node.children.includes('selectAll')).length === 1)

const journalTree = context.__HG_JOURNAL_CARD__({ board, t: (key) => key, busy: false, onEdit() {} })
assert.equal(journalTree.props['data-hg-journal-card'], 'daily')
assert.equal(context.__HG_JOURNAL_PERIOD_FOR__('monthly', '2026-11-29'), '2026-11-01')
assert.equal(context.__HG_JOURNAL_PERIOD_FOR__('yearly', '2026-11-29'), '2026-01-01')
assert.equal(context.__HG_JOURNAL_PERIOD_FOR__('weekly', '2026-11-29'), '2026-11-23')
assert.ok(findAll(journalTree, (node) => node.props?.className === 'hg-daily-journal-preview-row').length === 3)
assert.equal(findAll(journalTree, (node) => node.type === 'button' && node.props?.['aria-pressed'] !== undefined).length, 3)
const journalEditorTree = context.__HG_JOURNAL_EDITOR__({ board, draft: { scope: 'daily', date: board.today }, t: (key) => key, busy: false, onSave() {}, onDelete() {}, onClose() {} })
assert.ok(findAll(journalEditorTree, (node) => node.props?.['data-hg-journal-editor'] === '').length === 1)
assert.ok(findAll(journalEditorTree, (node) => node.type === 'textarea').length === 3)
assert.ok(findElement(journalEditorTree, 'DateField'))
assert.equal(findAll(journalEditorTree, (node) => node.props?.['data-hg-journal-editor'] === '')[0].props['data-hg-journal-editor'], '')
assert.equal(findAll(journalEditorTree, (node) => node.type === 'button' && node.props?.['aria-pressed'] !== undefined).length, 6)
const weeklyJournalTree = context.__HG_JOURNAL_EDITOR__({ board, draft: { scope: 'weekly', date: board.today }, t: (key) => key, busy: false, onSave() {}, onDelete() {}, onClose() {} })
assert.ok(findAll(weeklyJournalTree, (node) => node.type === 'textarea').length === 2)

const scheduleProps = { board, t: (key) => key, today: board.today, busy: false, onEdit() {}, onToggle() {}, onDelete() {}, onSaveSettings() {}, onImportTimetable() {}, onAddGoalAt() {} }
const scheduleTree = context.__HG_SCHEDULE_VIEW__(scheduleProps)
assert.equal(scheduleTree.props['data-hg-schedule'], 'student')
assert.equal(scheduleTree.props['data-hg-schedule-simple'], 'true')
const scheduleHourRows = findAll(scheduleTree, (node) => node.props?.['data-hour'])
assert.equal(scheduleHourRows.length, 24)
assert.ok(scheduleHourRows.every((node) => typeof node.props['data-empty'] === 'string'))
const scheduleFilters = findAll(scheduleTree, (node) => node.props?.['data-hg-schedule-filter'])
assert.deepEqual(scheduleFilters.map((node) => node.props['data-hg-schedule-filter']), ['all', 'open', 'done'])
assert.equal(scheduleFilters[0].props['aria-pressed'], true)
assert.ok(findAll(scheduleTree, (node) => node.props?.['data-hg-schedule-event'] === 'schedule-1').length === 1)
assert.ok(findAll(scheduleTree, (node) => node.props?.['data-hg-class'] === 'class-1').length === 1)
assert.ok(findAll(scheduleTree, (node) => node.props?.['data-hg-schedule-agenda'] === '').length === 1)
assert.ok(findAll(scheduleTree, (node) => node.type === 'button' && node.children.flat().some((child) => String(child).includes('scheduleNow'))).length === 1)
const studentSlots = findAll(scheduleTree, (node) => node.props?.['data-hg-free-slots'] === 'student')
assert.equal(studentSlots.length, 1)
assert.equal(studentSlots[0].children.filter((node) => node && node.type === 'button').length, 2)
const workBoard = { ...board, settings: { ...board.settings, schedule: { mode: 'work', workStart: '09:00', workEnd: '18:00' } } }
const workScheduleTree = context.__HG_SCHEDULE_VIEW__({ ...scheduleProps, board: workBoard })
assert.equal(workScheduleTree.props['data-hg-schedule'], 'work')
assert.ok(findAll(workScheduleTree, (node) => node.props?.['data-hg-work-block'] === '').length === 1)
assert.ok(findAll(workScheduleTree, (node) => node.type.name === 'TimeField').length === 2)
const workSlots = findAll(workScheduleTree, (node) => node.props?.['data-hg-free-slots'] === 'work')
assert.equal(workSlots.length, 1)
const workSlotButtons = workSlots[0].children.filter((node) => node && node.type === 'button')
assert.equal(workSlotButtons.length, 3)
assert.deepEqual(workSlotButtons.map((node) => node.children[1].split(' ')[0]), ['beforeWork', 'inWork', 'afterWork'])
const timetableTree = context.__HG_TIMETABLE_IMPORT__({ t: (key) => key, busy: false, onImport() {}, onClose() {} })
assert.ok(findAll(timetableTree, (node) => node.props?.['data-hg-timetable-editor'] === '').length === 1)
const prefilledTimetableTree = context.__HG_TIMETABLE_IMPORT__({ t: (key) => key, busy: false, initialText: '周一 08:00-09:40 Math', onImport() {}, onClose() {} })
assert.equal(findAll(prefilledTimetableTree, (node) => node.type === 'textarea')[0].props.value, '周一 08:00-09:40 Math')
const scheduleEditorTree = context.__HG_SCHEDULE_EDITOR__({ board, draft: { date: board.today, start: '09:00', end: null, title: '', notes: '' }, t: (key) => key, busy: false, onSave() {}, onDelete() {}, onClose() {} })
assert.ok(findAll(scheduleEditorTree, (node) => node.props?.['data-hg-schedule-editor'] === '').length === 1)
assert.equal(findAll(scheduleEditorTree, (node) => node.props?.['data-hg-schedule-editor'] === '')[0].props['data-hg-schedule-simple'], 'true')
assert.ok(findAll(scheduleEditorTree, (node) => node.type.name === 'TimeField').length === 2)
assert.equal(findAll(scheduleEditorTree, (node) => node.props?.className === 'hg-daily-duration-button').length, 3)
assert.ok(findAll(scheduleEditorTree, (node) => node.props?.['data-hg-schedule-suggestions'] === '').length === 1)
assert.ok(findAll(scheduleEditorTree, (node) => node.type.name === 'SelectMenu').some((node) => node.props.groups?.length > 0))
assert.ok(findAll(scheduleEditorTree, (node) => node.type.name === 'DateField').every((node) => node.props.readOnly === true))
const conflictEditorTree = context.__HG_SCHEDULE_EDITOR__({ board, draft: { id: 'new', date: board.today, start: '09:30', end: '10:00', title: '冲突' }, t: (key) => key, busy: false, onSave() {}, onDelete() {}, onClose() {} })
assert.ok(findAll(conflictEditorTree, (node) => node.props?.className === 'hg-daily-schedule-conflict').length === 1)
const goalScheduleEditorTree = context.__HG_SCHEDULE_EDITOR__({ board, draft: { date: board.today, start: '14:00', end: null, slotEnd: '15:00', title: '', notes: '', pickGoal: true }, t: (key) => key, busy: false, onSave() {}, onDelete() {}, onClose() {} })
const goalPicker = findAll(goalScheduleEditorTree, (node) => node.type.name === 'SelectMenu' && node.props.groups?.some((group) => group.options.some((option) => option.value === 'task-1')))[0]
assert.ok(goalPicker)
assert.ok(findAll(goalScheduleEditorTree, (node) => node.type.name === 'DateField').every((node) => node.props.readOnly === true))
assert.ok(findAll(goalScheduleEditorTree, (node) => node.type.name === 'TimeField').some((node) => node.props.max === '15:00'))

const reviewTree = context.__HG_REVIEW_VIEW__({ board, t: (key) => key, busy: false, onExport() {}, onImport() {}, onOpenToday() {}, onEditJournal() {} })
assert.equal(reviewTree.props['data-hg-view'], 'review')
assert.ok(findAll(reviewTree, (node) => node.props?.className === 'hg-daily-stat-card').length === 3)
assert.equal(findAll(reviewTree, (node) => String(node.props?.className || '').split(' ').includes('hg-daily-review-summary')).length, 0)
assert.ok(findElement(reviewTree, 'JournalCard'))
assert.equal(findAll(reviewTree, (node) => node.props?.className === 'hg-daily-review-task-columns').length, 0)
assert.doesNotMatch(source, /t\('readOnly'\)/)
assert.match(source, /const JOURNAL_SCOPES = \['daily', 'weekly', 'monthly'\]/)
const insightElement = findElement(reviewTree, 'ReviewInsights')
assert.ok(insightElement)
const insightTree = insightElement.type(insightElement.props)
assert.ok(findAll(insightTree, (node) => node.props?.['data-hg-review-insight'] === '').length === 1)
assert.ok(findAll(insightTree, (node) => node.children?.includes('整理错题')).length > 0)
const archiveElement = findElement(reviewTree, 'JournalArchive')
assert.ok(archiveElement)
const archiveTree = archiveElement.type(archiveElement.props)
assert.ok(findAll(archiveTree, (node) => node.props?.['data-hg-journal-archive'] === '').length === 1)
assert.ok(findAll(archiveTree, (node) => node.props?.['data-archive-scope'] === 'daily').length === 1)
let archiveDraft = null
const interactiveArchiveTree = context.__HG_JOURNAL_ARCHIVE__({ board, t: (key) => key, busy: false, onEdit: (...args) => { archiveDraft = args } })
findAll(interactiveArchiveTree, (node) => node.props?.className === 'hg-daily-archive-entry')[0].props.onClick()
assert.equal(archiveDraft[0], 'daily')
assert.equal(archiveDraft[1], board.journal[0].period)
assert.equal(archiveDraft[2].id, board.journal[0].id)

const templateProps = { board, todayBoard: board, t: (key) => key, busy: false, onSave() {}, onApply() {}, onDelete() {}, onSaveSchedule() {}, onApplySchedule() {}, onDeleteSchedule() {}, onSavePlan() {}, onApplyPlan() {}, onDeletePlan() {} }
const templatesTree = context.__HG_TEMPLATES_VIEW__({ ...templateProps, panelId: 'templates' })
assert.equal(templatesTree.props['data-hg-view'], 'templates')
assert.ok(findAll(templatesTree, (node) => node.props?.className === 'hg-daily-template-card').length === 1)
assert.ok(findAll(templatesTree, (node) => node.type === 'input' && node.props?.['aria-label'] === 'templateSearch').length === 1)
assert.equal(findAll(templatesTree, (node) => node.type === 'button' && node.props?.role === 'tab').length, 3)
const savedSourceBoard = { ...board, templates: [{ ...board.templates[0], sourceTaskId: 'task-1' }] }
const savedSourceTemplatesTree = context.__HG_TEMPLATES_VIEW__({ ...templateProps, board: savedSourceBoard, todayBoard: savedSourceBoard, panelId: 'templates' })
const savedSourceRows = findAll(savedSourceTemplatesTree, (node) => node.props?.className === 'hg-daily-template-save-row')
assert.equal(savedSourceRows.length, 1)
assert.ok(findAll(savedSourceRows[0], (node) => node.children?.includes('刷竞赛题')).length === 1)
const scheduleTemplatesTree = context.__HG_TEMPLATES_VIEW__({ ...templateProps, panelId: 'templates', initialTab: 'schedule' })
assert.ok(findAll(scheduleTemplatesTree, (node) => String(node.props?.className || '').split(' ').includes('hg-daily-schedule-template-card')).length === 1)
const savedScheduleBoard = { ...board, scheduleTemplates: [{ ...board.scheduleTemplates[0], sourceScheduleId: 'schedule-1' }] }
const savedScheduleTemplatesTree = context.__HG_TEMPLATES_VIEW__({ ...templateProps, board: savedScheduleBoard, todayBoard: savedScheduleBoard, panelId: 'templates', initialTab: 'schedule' })
assert.equal(findAll(savedScheduleTemplatesTree, (node) => node.props?.className === 'hg-daily-template-save-row').length, 0)
const plansTree = context.__HG_TEMPLATES_VIEW__({ ...templateProps, panelId: 'templates', initialTab: 'plans' })
assert.ok(findAll(plansTree, (node) => String(node.props?.className || '').split(' ').includes('hg-daily-plan-card')).length === 1)
assert.equal(findAll(plansTree, (node) => node.props?.['data-plan-kind'] === 'workday').length, 1)
assert.equal(findAll(plansTree, (node) => node.props?.['data-plan-kind'] === 'weekend').length, 0)
const planEditorTree = context.__HG_PLAN_EDITOR__({ t: (key) => key, busy: false, onSave() {}, onClose() {} })
assert.ok(findAll(planEditorTree, (node) => node.props?.['data-hg-plan-editor'] === '').length === 1)

const settingsTree = context.__HG_SETTINGS_VIEW__({
  board,
  t: (key) => key,
  busy: false,
  notificationPermission: 'default',
  onSaveSettings() {},
  onRequestNotification() {},
  onPreviewReview() {},
  onSyncConfigure() {},
  onSyncAuthorize() {},
  onSyncToggle() {},
  onSyncPush() {},
  onSyncRevoke() {},
  onManageCategories() {},
})
assert.equal(settingsTree.props['data-hg-view'], 'settings')
const settingSwitches = findAll(settingsTree, (node) => node.type === 'button' && node.props?.role === 'switch')
assert.equal(settingSwitches.length, 2)
assert.ok(settingSwitches.every((node) => node.props['aria-checked'] === false))
assert.ok(findAll(settingsTree, (node) => node.type === 'input' && node.props.type === 'password').length === 0)
assert.ok(findAll(settingsTree, (node) => node.props?.['data-hg-mobile-sync'] === '').length === 1)
assert.equal(findAll(settingsTree, (node) => node.props?.children === 'categoryManagement').length, 0)
const appearanceOptions = findAll(settingsTree, (node) => node.props?.['data-appearance'])
assert.equal(appearanceOptions.length, 2)
assert.equal(appearanceOptions.find((node) => node.props['data-appearance'] === 'light').props['aria-pressed'], true)
assert.equal(appearanceOptions.find((node) => node.props['data-appearance'] === 'dark').props['aria-pressed'], false)

const editorTree = context.__HG_TASK_EDITOR__({
  task: { title: '刷竞赛题', notes: '', category: customCategory.id, categorySource: 'manual', priority: 'normal', repeat: 'daily', dueAt: '2026-11-27T14:00:00.000Z' },
  board,
  t: (key) => key,
  busy: false,
  onSave: () => {},
  onDelete: () => {},
  onClose: () => {},
})
const editorSelects = findAll(editorTree, (node) => node.type.name === 'SelectMenu')
assert.equal(editorSelects.length, 3)
assert.equal(editorSelects[0].props.value, customCategory.id)
assert.equal(editorSelects[0].props.options.length, 6)
assert.ok(editorSelects[0].props.options.some((option) => option.value === 'auto'))
assert.equal(editorSelects[0].props.options.some((option) => option.value === 'ai'), false)
assert.doesNotMatch(source, /category\.ai|aiClassify|aiBatchAdd|choose\('ai'\)/)
assert.ok(findElement(editorTree, 'DateField'))
assert.equal(findElement(editorTree, 'DateField').props.calendar, true)
assert.ok(findElement(editorTree, 'TimeField'))
assert.doesNotMatch(source, /h\('select'|type: 'time'|type: 'date'|datetime-local/)

const managerTree = context.__HG_CATEGORY_MANAGER__({ board, t: (key) => key, busy: false, onClose() {}, onSave() {}, onDelete() {} })
assert.equal(managerTree.props.className, 'hg-daily-editor-backdrop')
assert.ok(findAll(managerTree, (node) => node.props?.['data-hg-category-manager'] === '').length === 1)
assert.ok(findAll(managerTree, (node) => node.type === 'input' && node.props?.placeholder === 'categoryIconAuto').length === 1)

const lockedSurfaceStyles = []
const lockedSurface = { style: { setProperty: (name, value, priority) => lockedSurfaceStyles.push([name, value, priority]) } }
context.__HG_LOCK_OVERLAY_SURFACE__(lockedSurface, 'dark')
assert.ok(lockedSurfaceStyles.some(([name, value, priority]) => name === 'background-color' && value === '#211e35' && priority === 'important'))
assert.ok(lockedSurfaceStyles.some(([name, value, priority]) => name === 'background-image' && value === 'none' && priority === 'important'))
lockedSurfaceStyles.length = 0
context.__HG_LOCK_TRANSPARENT_SURFACE__(lockedSurface)
assert.ok(lockedSurfaceStyles.every(([, , priority]) => priority === 'important'))
assert.ok(lockedSurfaceStyles.some(([name, value]) => name === 'background-color' && value === 'transparent'))

const selectHooks = { values: [], index: 0 }
const renderSelect = () => {
  selectHooks.index = 0
  hookCtx = selectHooks
  try { return context.__HG_SELECT_MENU__({ value: '', onChange: (value) => { selectHooks.chosen = value }, label: 'goal', leadingOptions: [{ value: '', label: 'none' }], groups: [{ label: 'group', options: [{ value: 'task-1', label: 'goal one' }] }], footerAction: { label: 'manage', onClick() {} } }) } finally { hookCtx = null }
}
let selectTree = renderSelect()
findAll(selectTree, (node) => node.props?.className === 'hg-select-trigger')[0].props.onClick()
selectTree = renderSelect()
assert.ok(findAll(selectTree, (node) => node.props?.role === 'option').length === 2)
assert.ok(findAll(selectTree, (node) => node.props?.className === 'hg-select-footer').length === 1)
let selectPopover = findAll(selectTree, (node) => node.props?.className === 'hg-select-popover')[0]
assert.equal(selectPopover.props['data-hg-appearance'], 'light')
assert.equal(selectPopover.props.style.backgroundColor, '#fffaf4')
findAll(selectTree, (node) => node.props?.role === 'option' && node.props['aria-selected'] === true)[0].props.onClick()
assert.equal(selectHooks.chosen, '')
context.document.querySelector = () => ({ getAttribute: () => 'dark' })
findAll(selectTree, (node) => node.props?.className === 'hg-select-trigger')[0].props.onClick()
selectTree = renderSelect()
selectPopover = findAll(selectTree, (node) => node.props?.className === 'hg-select-popover')[0]
assert.equal(selectPopover.props['data-hg-appearance'], 'dark')
assert.equal(selectPopover.props.style.backgroundColor, '#211e35')
assert.equal(selectPopover.props.style.colorScheme, 'dark')
assert.equal(selectPopover.props.style.backgroundImage, 'none')

const timeHooks = { values: [], index: 0 }
const renderTime = () => {
  timeHooks.index = 0
  hookCtx = timeHooks
  try { return context.__HG_TIME_FIELD__({ value: '09:00', onChange: (value) => { timeHooks.chosen = value }, label: 'time' }) } finally { hookCtx = null }
}
let timeTree = renderTime()
let timeSelect = findElement(timeTree, 'SelectMenu')
assert.equal(timeSelect.props.value, '09:00')
assert.equal(timeSelect.props.options.length, 96)
assert.equal(timeSelect.props.options[0].value, '00:00')
assert.equal(timeSelect.props.options.at(-1).value, '23:45')
timeSelect.props.onChange('09:30')
assert.equal(timeHooks.chosen, '09:30')
timeTree = context.__HG_TIME_FIELD__({ value: '17:37', max: '18:00', onChange() {}, label: 'time' })
timeSelect = findElement(timeTree, 'SelectMenu')
assert.ok(timeSelect.props.options.some((option) => option.value === '17:37'))
assert.ok(timeSelect.props.options.every((option) => option.value <= '18:00'))

const dateHooks = { values: [], index: 0 }
const renderDate = () => {
  dateHooks.index = 0
  hookCtx = dateHooks
  try { return context.__HG_DATE_FIELD__({ value: '2026-11-30', onChange: (value) => { dateHooks.chosen = value }, label: 'date', calendar: true, max: '2026-12-31' }) } finally { hookCtx = null }
}
let dateTree = renderDate()
findAll(dateTree, (node) => node.props?.className === 'hg-date-calendar-button')[0].props.onClick()
dateTree = renderDate()
assert.ok(findElement(dateTree, 'CalendarPopover'))
const calendarPortal = findAll(dateTree, (node) => node.props?.className === 'hg-calendar-portal')[0]
assert.equal(calendarPortal.props['data-hg-appearance'], 'dark')
assert.equal(calendarPortal.props.style.backgroundColor, '#211e35')
assert.equal(calendarPortal.props.style.colorScheme, 'dark')
assert.equal(calendarPortal.props.style.backgroundImage, 'none')
const calendarHooks = { values: [], index: 0 }
hookCtx = calendarHooks
let calendarTree
try { calendarTree = context.__HG_CALENDAR_POPOVER__({ value: '2026-11-30', max: '2026-12-31', label: 'date', onSelect: (value) => { calendarHooks.chosen = value }, onClose() {} }) } finally { hookCtx = null }
findAll(calendarTree, (node) => node.props?.['data-selected'] === 'true')[0].props.onClick()
assert.equal(calendarHooks.chosen, '2026-11-30')

console.log('client-factory=ok brand-logo=ok local-only=ok typography=ok dark-popover=ok custom-select=ok custom-time=ok custom-calendar=ok drawer-layout=ok tabs=ok goals-no-icon=ok schedule-agenda=ok schedule-duration=ok schedule-conflict=ok timetable-prefill=ok journal-scopes=ok journal-archive=ok review-insights=ok templates=ok appearance=ok settings=ok')
