import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
const instrumented = `${source}\nexport { createService, initialBoard, makeTask, dateInShanghai, createRoutes, readJsonBody, toolDefinition, SYSTEM_PROMPT_TEXT, toView, normalizeSettings, validateSettings, settingsPatch, normalizeInput }\n`
const moduleUrl = `data:text/javascript;base64,${Buffer.from(instrumented).toString('base64')}`
const { createService, initialBoard, makeTask, dateInShanghai, createRoutes, readJsonBody, toolDefinition, SYSTEM_PROMPT_TEXT, toView, normalizeSettings, validateSettings, settingsPatch, normalizeInput, inject } = await import(moduleUrl)

function createTable(seed = initialBoard()) {
  let state = structuredClone(seed)
  const table = {
    get() {
      return state
    },
    async put(_key, value) {
      state = structuredClone(value)
      return state
    },
    async update(_key, mutate) {
      state = mutate(structuredClone(state))
      return state
    },
  }
  return table
}

function shift(date, amount) {
  const value = new Date(`${date}T00:00:00.000Z`)
  value.setUTCDate(value.getUTCDate() + amount)
  return value.toISOString().slice(0, 10)
}

function task(title, date, options = {}) {
  const timestamp = `${date}T00:00:00.000Z`
  const value = makeTask({ title, notes: '', category: 'other', priority: 'normal', repeat: 'none' }, date, timestamp)
  if (options.completed) {
    value.completed = true
    value.completedAt = timestamp
  }
  return { ...value, ...options }
}

function request(body, method = 'POST', headers = {}) {
  const payload = body === undefined ? undefined : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body))
  return {
    method,
    headers: { host: 'localhost', ...(payload === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
    async *[Symbol.asyncIterator]() {
      if (payload !== undefined) yield payload
    },
  }
}

async function invoke(route, req) {
  const response = {
    status: 0,
    headers: {},
    body: '',
    writeHead(status, headers) {
      this.status = status
      this.headers = headers
    },
    end(body) {
      this.body = body
    },
  }
  await route.handler(req, response)
  return { status: response.status, headers: response.headers, payload: JSON.parse(response.body) }
}

const today = dateInShanghai()
const yesterday = shift(today, -1)
const table = createTable()
const service = createService(table)

const first = await service.handleAction({ action: 'list' })
assert.equal(first.ok, true)
assert.equal(first.board.today, today)
assert.equal(first.board.date, today)
assert.equal(first.board.isToday, true)
assert.deepEqual(first.board.templates, [])
assert.deepEqual(first.board.journal, [])
assert.deepEqual(first.board.schedule, [])
assert.deepEqual(first.board.timetable, [])
assert.deepEqual(first.board.scheduleTemplates, [])
assert.deepEqual(first.board.planTemplates, [])
assert.deepEqual(initialBoard().schedule, [])
assert.deepEqual(initialBoard().timetable, [])
assert.deepEqual(initialBoard().scheduleTemplates, [])
assert.deepEqual(initialBoard().planTemplates, [])
assert.equal(first.board.carryoverDismissed, false)
assert.deepEqual(first.board.carryoverCandidates, [])
assert.deepEqual(first.board.historyDates, [])
assert.equal(first.board.insights.daily.length, 7)
assert.equal(first.board.insights.totalCompleted, 0)
assert.equal(first.board.insights.overallRate, 0)
assert.equal(first.board.insights.weekRate, 0)
assert.equal(first.board.insights.streak, 0)
assert.equal(first.board.insights.bestDay, null)
assert.deepEqual(first.board.categories.map((category) => category.id), ['life', 'course', 'self', 'other'])
assert.equal(first.board.stats.total, 0)
assert.deepEqual(first.board.settings, {
  appearance: 'light',
  reminders: { enabled: false, leadMinutes: 30 },
  dailyReview: { enabled: false, time: '21:30', lastPreviewDate: null },
  schedule: { mode: 'student', workStart: '09:00', workEnd: '18:00' },
  sync: { feishu: { enabled: false, authorizedAt: null, lastSentAt: null } },
})
assert.deepEqual(first.board.reminderDue, [])
assert.deepEqual(first.board.reviewSummary, { total: 0, completed: 0, remaining: 0, progress: 0, unfinished: [] })
await assert.rejects(() => service.handleAction({ action: 'list', date: '2026-02-30' }), /有效的 YYYY-MM-DD/)
await assert.rejects(() => service.handleAction({ action: 'add', title: '无效到期时间', dueAt: '2026-11-27' }), /ISO 8601/)
await assert.rejects(() => service.handleAction({ action: 'add', title: '无效日期', dueAt: '2026-02-30T10:00:00.000Z' }), /ISO 8601/)

const legacyScheduleSeed = { ...initialBoard(), lastActiveDate: today }
delete legacyScheduleSeed.schedule
delete legacyScheduleSeed.timetable
delete legacyScheduleSeed.scheduleTemplates
delete legacyScheduleSeed.planTemplates
delete legacyScheduleSeed.settings.schedule
const legacyScheduleService = createService(createTable(legacyScheduleSeed))
const migratedSchedule = await legacyScheduleService.handleAction({ action: 'list' })
assert.deepEqual(migratedSchedule.board.schedule, [])
assert.deepEqual(migratedSchedule.board.timetable, [])
assert.deepEqual(migratedSchedule.board.scheduleTemplates, [])
assert.deepEqual(migratedSchedule.board.planTemplates, [])
assert.deepEqual(migratedSchedule.board.settings.schedule, { mode: 'student', workStart: '09:00', workEnd: '18:00' })
const migratedScheduleExport = legacyScheduleService.exportBoard()
assert.deepEqual(migratedScheduleExport.schedule, [])
assert.deepEqual(migratedScheduleExport.timetable, [])
assert.deepEqual(migratedScheduleExport.scheduleTemplates, [])
assert.deepEqual(migratedScheduleExport.planTemplates, [])

const scheduleService = createService(createTable())
const savedSchedule = await scheduleService.handleAction({
  action: 'schedule_save',
  start: '09:00',
  title: '  晨会  ',
  notes: '  带上资料  ',
})
const morningSchedule = savedSchedule.board.schedule[0]
assert.equal(savedSchedule.board.date, today)
assert.equal(morningSchedule.date, today)
assert.equal(morningSchedule.start, '09:00')
assert.equal(morningSchedule.end, null)
assert.equal(morningSchedule.title, '晨会')
assert.equal(morningSchedule.notes, '带上资料')
assert.equal(morningSchedule.completed, false)
assert.equal(typeof morningSchedule.id, 'string')
assert.match(morningSchedule.createdAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
assert.match(morningSchedule.updatedAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
await assert.rejects(() => scheduleService.handleAction({ action: 'schedule_save', start: '09:00' }), /日程标题/)

const earlySchedule = await scheduleService.handleAction({ action: 'schedule_save', start: '08:30', title: '晨读' })
const scheduleFutureDate = shift(today, 1)
const futureSchedule = await scheduleService.handleAction({ action: 'schedule_save', date: scheduleFutureDate, start: '08:00', end: '09:00', title: '出行' })
assert.deepEqual(futureSchedule.board.schedule.map((entry) => entry.id), [earlySchedule.board.schedule[0].id, morningSchedule.id, futureSchedule.board.schedule[2].id])
const updatedSchedule = await scheduleService.handleAction({
  action: 'schedule_save',
  id: morningSchedule.id,
  date: today,
  start: '10:00',
  end: '11:00',
})
const updatedMorning = updatedSchedule.board.schedule.find((entry) => entry.id === morningSchedule.id)
assert.equal(updatedSchedule.board.schedule.length, 3)
assert.equal(updatedMorning.createdAt, morningSchedule.createdAt)
assert.equal(updatedMorning.title, morningSchedule.title)
assert.equal(updatedMorning.notes, morningSchedule.notes)
assert.equal(updatedMorning.start, '10:00')
assert.equal(updatedMorning.end, '11:00')
assert.ok(Date.parse(updatedMorning.updatedAt) >= Date.parse(morningSchedule.updatedAt))
const clearedScheduleEnd = await scheduleService.handleAction({ action: 'schedule_save', id: morningSchedule.id, start: '10:00' })
assert.equal(clearedScheduleEnd.board.schedule.find((entry) => entry.id === morningSchedule.id).end, null)

const completedSchedule = await scheduleService.handleAction({ action: 'schedule_set_completed', id: morningSchedule.id, completed: true })
assert.equal(completedSchedule.board.schedule.find((entry) => entry.id === morningSchedule.id).completed, true)
const reopenedSchedule = await scheduleService.handleAction({ action: 'schedule_set_completed', id: morningSchedule.id, completed: false })
assert.equal(reopenedSchedule.board.schedule.find((entry) => entry.id === morningSchedule.id).completed, false)
const deletedFutureSchedule = await scheduleService.handleAction({ action: 'schedule_delete', id: futureSchedule.board.schedule[2].id })
assert.equal(deletedFutureSchedule.board.schedule.some((entry) => entry.id === futureSchedule.board.schedule[2].id), false)
assert.equal(scheduleService.exportBoard().schedule.length, 2)
await assert.rejects(() => scheduleService.handleAction({ action: 'schedule_save', id: 'missing', start: '09:00' }), /找不到这项日程/)
await assert.rejects(() => scheduleService.handleAction({ action: 'schedule_delete', id: 'missing' }), /找不到这项日程/)
await assert.rejects(() => scheduleService.handleAction({ action: 'schedule_set_completed', id: 'missing', completed: true }), /找不到这项日程/)
await assert.rejects(() => scheduleService.handleAction({ action: 'schedule_set_completed', id: morningSchedule.id, completed: 'true' }), /布尔值/)

const scheduleValidationService = createService(createTable())
for (const start of [undefined, null, '', '9:00', '24:00', '23:60', '09:00:00', 900]) {
  await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', start, title: '校验时间' }), /HH:mm/)
}
for (const end of ['09:00', '08:59', '24:00', '9:00', '09:00:00', 900]) {
  await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', start: '09:00', end, title: '校验结束时间' }), /结束时间/)
}
await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', start: '09:00', end: '10:00', title: '   ' }), /标题/)
await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', start: '09:00', title: 'x'.repeat(201) }), /200/)
await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', start: '09:00', title: '备注过长', notes: 'x'.repeat(2001) }), /2000/)
await assert.rejects(() => scheduleValidationService.handleAction({ action: 'schedule_save', date: '2026-02-30', start: '09:00', title: '无效日期' }), /YYYY-MM-DD/)
const midnightSchedule = await scheduleValidationService.handleAction({ action: 'schedule_save', start: '00:00', end: '00:01', title: ' midnight ' })
assert.equal(midnightSchedule.board.schedule[0].start, '00:00')
assert.equal(midnightSchedule.board.schedule[0].end, '00:01')
const lastMinuteSchedule = await scheduleValidationService.handleAction({ action: 'schedule_save', start: '23:59', end: null, title: 'last minute' })
assert.equal(lastMinuteSchedule.board.schedule[1].start, '23:59')
assert.equal(lastMinuteSchedule.board.schedule[1].end, null)
const maxScheduleText = await scheduleValidationService.handleAction({
  action: 'schedule_save',
  start: '12:00',
  title: `  ${'t'.repeat(200)}  `,
  notes: `  ${'n'.repeat(2000)}  `,
})
assert.equal(maxScheduleText.board.schedule[1].title.length, 200)
assert.equal(maxScheduleText.board.schedule[1].notes.length, 2000)

const scheduleExport = scheduleService.exportBoard()
const restoredScheduleService = createService(createTable())
await restoredScheduleService.restoreBoard(scheduleExport)
assert.deepEqual(restoredScheduleService.exportBoard().schedule, scheduleExport.schedule)
const validScheduleEntry = scheduleExport.schedule[0]
const beforeInvalidScheduleRestore = restoredScheduleService.exportBoard()
const invalidScheduleRestores = [
  null,
  {},
  [{ ...validScheduleEntry, date: '2026-02-30' }],
  [{ ...validScheduleEntry, start: '24:00' }],
  [{ ...validScheduleEntry, end: validScheduleEntry.start }],
  [{ ...validScheduleEntry, title: '   ' }],
  [{ ...validScheduleEntry, notes: 'n'.repeat(2001) }],
  [{ ...validScheduleEntry, completed: 'false' }],
  [{ ...validScheduleEntry, createdAt: '2026-11-27' }],
  [validScheduleEntry, { ...validScheduleEntry }],
]
for (const schedule of invalidScheduleRestores) {
  await assert.rejects(() => restoredScheduleService.restoreBoard({ ...initialBoard(), schedule }), /日程/)
  assert.deepEqual(restoredScheduleService.exportBoard(), beforeInvalidScheduleRestore)
}

const manyScheduleEntries = Array.from({ length: 501 }, (_, index) => ({
  id: `schedule-${index}`,
  date: '2026-01-01',
  start: `${String(Math.floor(index / 60)).padStart(2, '0')}:${String(index % 60).padStart(2, '0')}`,
  end: null,
  title: `entry ${index}`,
  notes: '',
  completed: false,
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
})).reverse()
const boundedScheduleView = toView({ ...initialBoard(), schedule: manyScheduleEntries }, today)
assert.equal(boundedScheduleView.schedule.length, 500)
assert.equal(boundedScheduleView.schedule[0].id, 'schedule-0')
assert.equal(boundedScheduleView.schedule.at(-1).id, 'schedule-499')
assert.equal(boundedScheduleView.schedule.some((entry) => entry.id === 'schedule-500'), false)

const timetableService = createService(createTable())
const timetableEntries = [
  { id: 'timetable-math', weekday: 1, start: '08:00', end: '09:40', title: '  高等数学  ' },
  { id: 'timetable-lab', weekday: 3, start: '14:00', end: '15:40', title: '物理实验' },
]
const savedTimetable = await timetableService.handleAction({ action: 'timetable_save', entries: timetableEntries })
assert.deepEqual(savedTimetable.board.timetable, [
  { id: 'timetable-math', weekday: 1, start: '08:00', end: '09:40', title: '高等数学' },
  { id: 'timetable-lab', weekday: 3, start: '14:00', end: '15:40', title: '物理实验' },
])
const replacementTimetable = await timetableService.handleAction({
  action: 'timetable_save',
  entries: [{ id: 'timetable-weekend', weekday: 7, start: '00:00', end: '00:01', title: '周末安排' }],
})
assert.deepEqual(replacementTimetable.board.timetable.map((entry) => entry.id), ['timetable-weekend'])
const clearedTimetable = await timetableService.handleAction({ action: 'timetable_save', entries: [] })
assert.deepEqual(clearedTimetable.board.timetable, [])
await timetableService.handleAction({ action: 'timetable_save', entries: timetableEntries })
const timetableBeforeInvalid = timetableService.exportBoard()
const invalidTimetableActions = [
  { entries: undefined },
  { entries: null },
  { entries: {} },
  { entries: Array.from({ length: 501 }, (_, index) => ({ ...timetableEntries[0], id: `t-${index}` })) },
  { entries: [timetableEntries[0], { ...timetableEntries[0] }] },
  { entries: [{ ...timetableEntries[0], id: undefined }] },
  { entries: [{ ...timetableEntries[0], weekday: 0 }] },
  { entries: [{ ...timetableEntries[0], weekday: 8 }] },
  { entries: [{ ...timetableEntries[0], weekday: 1.5 }] },
  { entries: [{ ...timetableEntries[0], start: '9:00' }] },
  { entries: [{ ...timetableEntries[0], end: null }] },
  { entries: [{ ...timetableEntries[0], end: timetableEntries[0].start }] },
  { entries: [{ ...timetableEntries[0], end: '07:59' }] },
  { entries: [{ ...timetableEntries[0], title: '   ' }] },
  { entries: [{ ...timetableEntries[0], title: 'x'.repeat(201) }] },
]
for (const input of invalidTimetableActions) {
  await assert.rejects(() => timetableService.handleAction({ action: 'timetable_save', ...input }))
  assert.deepEqual(timetableService.exportBoard(), timetableBeforeInvalid)
}
const timetableView = toView(timetableService.exportBoard(), today)
timetableView.timetable[0].title = '视图修改'
assert.equal(timetableService.exportBoard().timetable[0].title, '高等数学')
const restoredTimetableService = createService(createTable())
await restoredTimetableService.restoreBoard(timetableBeforeInvalid)
assert.deepEqual(restoredTimetableService.exportBoard().timetable, timetableBeforeInvalid.timetable)
const restoredTimetableBeforeInvalid = restoredTimetableService.exportBoard()
for (const timetable of [
  {},
  [{ ...timetableEntries[0], id: '' }],
  [{ ...timetableEntries[0], weekday: 0 }],
  [{ ...timetableEntries[0], start: '24:00' }],
  [{ ...timetableEntries[0], end: timetableEntries[0].start }],
  [{ ...timetableEntries[0], title: ' 未 trim  ' }],
  [timetableEntries[0], { ...timetableEntries[0], title: '物理实验' }],
]) {
  await assert.rejects(() => restoredTimetableService.restoreBoard({ ...initialBoard(), timetable }), /课表/)
  assert.deepEqual(restoredTimetableService.exportBoard(), restoredTimetableBeforeInvalid)
}

const scheduleTemplateService = createService(createTable())
const scheduleTemplateSource = await scheduleTemplateService.handleAction({
  action: 'schedule_save',
  start: '09:30',
  end: '11:00',
  title: '导师讨论',
  notes: '带进展文档',
})
const sourceSchedule = scheduleTemplateSource.board.schedule[0]
const futureScheduleTemplateSource = await scheduleTemplateService.handleAction({
  action: 'schedule_save',
  date: shift(today, 1),
  start: '15:00',
  end: '16:00',
  title: '未来日程',
})
const savedScheduleTemplate = await scheduleTemplateService.handleAction({ action: 'schedule_template_save', id: sourceSchedule.id })
const firstScheduleTemplate = savedScheduleTemplate.board.scheduleTemplates[0]
assert.deepEqual(Object.keys(firstScheduleTemplate).sort(), ['createdAt', 'end', 'id', 'notes', 'sourceScheduleId', 'start', 'title', 'updatedAt'])
assert.equal(firstScheduleTemplate.title, sourceSchedule.title)
assert.equal(firstScheduleTemplate.sourceScheduleId, sourceSchedule.id)
assert.equal(firstScheduleTemplate.notes, sourceSchedule.notes)
assert.equal(firstScheduleTemplate.start, sourceSchedule.start)
assert.equal(firstScheduleTemplate.end, sourceSchedule.end)
assert.match(firstScheduleTemplate.createdAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
assert.match(firstScheduleTemplate.updatedAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
const overriddenScheduleTemplate = await scheduleTemplateService.handleAction({
  action: 'schedule_template_save',
  id: sourceSchedule.id,
  title: '  晚间讨论  ',
  notes: '  带测试结果  ',
  start: '19:00',
  end: '20:00',
})
assert.equal(overriddenScheduleTemplate.board.scheduleTemplates[1].title, '晚间讨论')
assert.equal(overriddenScheduleTemplate.board.scheduleTemplates[1].notes, '带测试结果')
assert.equal(overriddenScheduleTemplate.board.scheduleTemplates[1].start, '19:00')
assert.equal(overriddenScheduleTemplate.board.scheduleTemplates[1].end, '20:00')
const directScheduleTemplate = await scheduleTemplateService.handleAction({
  action: 'schedule_template_save',
  start: '07:00',
  title: '晨跑',
})
assert.equal(directScheduleTemplate.board.scheduleTemplates[2].end, null)
assert.equal(directScheduleTemplate.board.scheduleTemplates[2].sourceScheduleId, null)
assert.equal(directScheduleTemplate.board.scheduleTemplates[2].notes, '')
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', id: futureScheduleTemplateSource.board.schedule[1].id }), /今天的这项日程/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', id: 'missing' }), /今天的这项日程/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', title: '缺少时间' }), /HH:mm/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', start: '09:00' }), /标题/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', start: '09:00', end: '09:00', title: '无效结束' }), /晚于开始时间/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_save', start: '09:00', end: '08:59', title: '无效结束' }), /晚于开始时间/)
const appliedScheduleTemplate = await scheduleTemplateService.handleAction({ action: 'schedule_template_apply', id: firstScheduleTemplate.id })
const appliedTemplateSchedule = appliedScheduleTemplate.board.schedule.find((entry) => entry.title === firstScheduleTemplate.title && entry.id !== sourceSchedule.id)
assert.ok(appliedTemplateSchedule)
assert.equal(appliedScheduleTemplate.board.date, today)
assert.equal(appliedTemplateSchedule.date, today)
assert.equal(appliedTemplateSchedule.start, firstScheduleTemplate.start)
assert.equal(appliedTemplateSchedule.end, firstScheduleTemplate.end)
assert.equal(appliedTemplateSchedule.completed, false)
assert.notEqual(appliedTemplateSchedule.id, sourceSchedule.id)
const scheduleTemplateFutureDate = shift(today, 2)
const futureAppliedScheduleTemplate = await scheduleTemplateService.handleAction({ action: 'schedule_template_apply', id: firstScheduleTemplate.id, date: scheduleTemplateFutureDate })
assert.equal(futureAppliedScheduleTemplate.board.date, scheduleTemplateFutureDate)
assert.ok(futureAppliedScheduleTemplate.board.schedule.some((entry) => entry.date === scheduleTemplateFutureDate && entry.title === firstScheduleTemplate.title && entry.completed === false))
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_apply', id: 'missing' }), /找不到这个日程模板/)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_apply', id: firstScheduleTemplate.id, date: '2026-02-30' }), /YYYY-MM-DD/)
const scheduleTemplateExport = scheduleTemplateService.exportBoard()
const restoredScheduleTemplateService = createService(createTable())
await restoredScheduleTemplateService.restoreBoard(scheduleTemplateExport)
assert.deepEqual(restoredScheduleTemplateService.exportBoard().scheduleTemplates, scheduleTemplateExport.scheduleTemplates)
const restoredScheduleTemplateBeforeInvalid = restoredScheduleTemplateService.exportBoard()
for (const scheduleTemplates of [
  {},
  [{ ...firstScheduleTemplate, id: '' }],
  [{ ...firstScheduleTemplate, start: '24:00' }],
  [{ ...firstScheduleTemplate, end: firstScheduleTemplate.start }],
  [{ ...firstScheduleTemplate, title: '   ' }],
  [{ ...firstScheduleTemplate, notes: 'x'.repeat(2001) }],
  [{ ...firstScheduleTemplate, sourceScheduleId: 123 }],
  [{ ...firstScheduleTemplate, createdAt: '2026-11-27' }],
  [firstScheduleTemplate, { ...firstScheduleTemplate }],
]) {
  await assert.rejects(() => restoredScheduleTemplateService.restoreBoard({ ...initialBoard(), scheduleTemplates }), /日程模板/)
  assert.deepEqual(restoredScheduleTemplateService.exportBoard(), restoredScheduleTemplateBeforeInvalid)
}
const scheduleCountBeforeTemplateDelete = scheduleTemplateService.exportBoard().schedule.length
const deletedScheduleTemplate = await scheduleTemplateService.handleAction({ action: 'schedule_template_delete', id: firstScheduleTemplate.id })
assert.equal(deletedScheduleTemplate.board.scheduleTemplates.some((template) => template.id === firstScheduleTemplate.id), false)
assert.equal(scheduleTemplateService.exportBoard().schedule.length, scheduleCountBeforeTemplateDelete)
await assert.rejects(() => scheduleTemplateService.handleAction({ action: 'schedule_template_delete', id: 'missing' }), /找不到这个日程模板/)

const created = await service.handleAction({ action: 'category_create', name: '竞赛准备', icon: '🏆', tone: 'warn' })
const custom = created.board.categories.find((category) => category.custom)
assert.ok(custom)
assert.equal(custom.name, '竞赛准备')
assert.equal(custom.tone, 'warn')

await assert.rejects(() => service.handleAction({ action: 'category_create', name: '竞赛准备' }), /分类名称已存在/)
await assert.rejects(() => service.handleAction({ action: 'add', title: '刷题', category: 'custom_missing' }), /分类不存在/)

const autoService = createService(createTable())
const autoSwim = await autoService.handleAction({ action: 'add', title: '游泳', category: 'auto' })
const sportsCategory = autoSwim.board.categories.find((category) => category.name === '运动健身')
assert.ok(sportsCategory)
assert.equal(sportsCategory.autoManaged, true)
assert.equal(autoSwim.board.tasks[0].category, sportsCategory.id)
const autoRope = await autoService.handleAction({ action: 'add', title: '跳绳', category: 'auto' })
assert.equal(autoRope.board.tasks[0].category, sportsCategory.id)
assert.equal(autoRope.board.categories.filter((category) => category.name === '运动健身').length, 1)
const autoHobby = await autoService.handleAction({ action: 'add', title: '雕刻木头', category: 'auto' })
const hobbyTask = autoHobby.board.tasks.find((task) => task.title === '雕刻木头')
assert.equal(autoHobby.board.categories.find((category) => category.id === hobbyTask.category).name, '手工创作')
const autoGift = await autoService.handleAction({ action: 'add', title: '给老师送东西', category: 'auto' })
const giftTask = autoGift.board.tasks.find((task) => task.title === '给老师送东西')
const giftCategory = autoGift.board.categories.find((category) => category.id === giftTask.category)
assert.equal(giftCategory.name, '社交沟通')
assert.notEqual(giftTask.category, 'course')
const autoWork = await autoService.handleAction({ action: 'add', title: '部长年度总结报告', category: 'auto' })
const workTask = autoWork.board.tasks.find((task) => task.title === '部长年度总结报告')
assert.equal(autoWork.board.categories.find((category) => category.id === workTask.category).name, '工作事务')

assert.throws(() => normalizeInput({ title: 'AI 分类已移除', category: 'ai' }, 0, initialBoard(), `${today}T00:00:00.000Z`), /分类不存在/)
await assert.rejects(() => service.handleAction({ action: 'add', title: 'AI 分类已移除', category: 'ai' }), /分类不存在/)
await assert.rejects(() => service.handleAction({ action: 'add_many', tasks: [{ title: 'AI 分类已移除', category: 'ai' }] }), /分类不存在/)
const overriddenSource = normalizeInput({ title: '手动分类', category: 'other', categorySource: 'ai' }, 0, initialBoard(), `${today}T00:00:00.000Z`)
assert.equal(overriddenSource.category, 'other')
assert.equal(overriddenSource.categorySource, 'manual')

const legacyAiTable = createTable({
  ...initialBoard(),
  lastActiveDate: today,
  tasks: [task('概率论作业', today, { category: 'life', categorySource: 'ai', categorySignature: 'stale-signature' })],
})
const legacyAiMigration = await createService(legacyAiTable).handleAction({ action: 'list' })
assert.equal(legacyAiMigration.board.tasks[0].category, 'life')
assert.equal(legacyAiMigration.board.tasks[0].categorySource, 'manual')
assert.equal(legacyAiMigration.board.tasks[0].categorySignature, '概率论作业\u0000')

const added = await service.handleAction({ action: 'add', title: '刷竞赛题', category: custom.id, priority: 'high', dueAt: '2026-11-27T09:00:00.000+08:00' })
const taskView = added.board.tasks[0]
assert.equal(taskView.category, custom.id)
assert.equal(taskView.categorySource, 'manual')
assert.equal(taskView.priority, 'high')
assert.equal(taskView.dueAt, '2026-11-27T09:00:00.000+08:00')
const clearedDueAt = await service.handleAction({ action: 'update', id: taskView.id, dueAt: null })
assert.equal(clearedDueAt.board.tasks[0].dueAt, null)

const renamed = await service.handleAction({ action: 'category_update', categoryId: custom.id, name: '竞赛冲刺', tone: 'error' })
assert.equal(renamed.board.categories.find((category) => category.id === custom.id).name, '竞赛冲刺')
assert.equal(renamed.board.categories.find((category) => category.id === custom.id).tone, 'error')

const removed = await service.handleAction({ action: 'category_delete', categoryId: custom.id, reassignTo: 'course' })
assert.equal(removed.board.categories.some((category) => category.id === custom.id), false)
assert.equal(removed.board.tasks[0].category, 'course')
assert.equal(removed.board.tasks[0].categorySource, 'manual')

const repeatTable = createTable({
  ...initialBoard(),
  lastActiveDate: yesterday,
  tasks: [
    task('ordinary unfinished', yesterday),
    task('daily unfinished', yesterday, { repeat: 'daily' }),
    task('weekday unfinished', yesterday, { repeat: 'weekdays' }),
  ],
})
const repeatService = createService(repeatTable)
const repeatView = await repeatService.handleAction({ action: 'snapshot' })
const weekday = new Date(`${today}T00:00:00.000Z`).getUTCDay()
assert.equal(repeatView.board.tasks.some((item) => item.title === 'ordinary unfinished'), false)
assert.equal(repeatView.board.tasks.some((item) => item.title === 'daily unfinished'), true)
assert.equal(repeatView.board.tasks.some((item) => item.title === 'weekday unfinished'), weekday !== 0 && weekday !== 6)
assert.equal(repeatView.board.tasks.every((item) => item.carriedFrom === null), true)
assert.equal(repeatTable.get().lastActiveDate, today)

const carryoverTable = createTable({
  ...initialBoard(),
  lastActiveDate: yesterday,
  tasks: [
    task('carry first', yesterday, { notes: 'first note', priority: 'high', dueAt: `${yesterday}T09:00:00.000+08:00` }),
    task('carry second', yesterday),
    task('finished ordinary', yesterday, { completed: true }),
    task('repeated daily', yesterday, { repeat: 'daily' }),
  ],
})
const carryoverService = createService(carryoverTable)
const beforeCarryover = await carryoverService.handleAction({ action: 'list' })
const firstCandidate = beforeCarryover.board.carryoverCandidates.find((item) => item.title === 'carry first')
const secondCandidate = beforeCarryover.board.carryoverCandidates.find((item) => item.title === 'carry second')
assert.ok(firstCandidate)
assert.ok(secondCandidate)
assert.equal(beforeCarryover.board.carryoverCandidates.some((item) => item.repeat !== 'none'), false)
assert.equal(beforeCarryover.board.carryoverCandidates.some((item) => item.title === 'finished ordinary'), false)
assert.deepEqual(Object.keys(firstCandidate).sort(), ['category', 'date', 'dueAt', 'id', 'notes', 'priority', 'repeat', 'seriesId', 'title'])

const partial = await carryoverService.handleAction({ action: 'carryover', ids: [firstCandidate.id] })
const carried = partial.board.tasks.find((item) => item.carriedFrom === firstCandidate.id)
assert.ok(carried)
assert.equal(carried.date, today)
assert.equal(carried.seriesId, firstCandidate.seriesId)
assert.equal(carried.title, firstCandidate.title)
assert.equal(carried.notes, firstCandidate.notes)
assert.equal(carried.priority, firstCandidate.priority)
assert.equal(carried.dueAt, `${today}T09:00:00.000+08:00`)
assert.equal(partial.board.carriedToday, 1)
assert.ok(carryoverTable.get().tasks.some((item) => item.id === firstCandidate.id && item.date === yesterday))
assert.deepEqual(partial.board.carryoverCandidates.map((item) => item.id), [secondCandidate.id])

const rawBeforeIdempotent = carryoverService.exportBoard()
const idempotent = await carryoverService.handleAction({ action: 'carryover', ids: [firstCandidate.id] })
assert.equal(idempotent.message, '没有需要顺延的任务')
assert.equal(idempotent.board.tasks.length, rawBeforeIdempotent.tasks.filter((item) => item.date === today).length)
assert.equal(carryoverService.exportBoard().tasks.length, rawBeforeIdempotent.tasks.length)

const all = await carryoverService.handleAction({ action: 'carryover', all: true })
assert.equal(all.board.carriedToday, 2)
assert.deepEqual(all.board.carryoverCandidates, [])
assert.ok(all.board.tasks.some((item) => item.carriedFrom === secondCandidate.id))
await assert.rejects(() => carryoverService.handleAction({ action: 'carryover', ids: ['missing'] }), /普通未完成/)
const repeatedSource = carryoverTable.get().tasks.find((item) => item.title === 'repeated daily' && item.date === yesterday)
await assert.rejects(() => carryoverService.handleAction({ action: 'carryover', ids: [repeatedSource.id] }), /普通未完成/)

const dismissTable = createTable({
  ...initialBoard(),
  lastActiveDate: yesterday,
  tasks: [task('dismiss candidate', yesterday)],
})
const dismissService = createService(dismissTable)
const withCandidate = await dismissService.handleAction({ action: 'list' })
assert.equal(withCandidate.board.carryoverCandidates.length, 1)
const dismissed = await dismissService.handleAction({ action: 'dismiss_carryover' })
assert.equal(dismissed.board.carryoverDismissed, true)
assert.deepEqual(dismissed.board.carryoverCandidates, [])
const stillDismissed = await dismissService.handleAction({ action: 'snapshot' })
assert.equal(stillDismissed.board.carryoverDismissed, true)
assert.deepEqual(stillDismissed.board.carryoverCandidates, [])

const historyTable = createTable({
  ...initialBoard(),
  lastActiveDate: yesterday,
  tasks: [
    task('today done', today, { completed: true }),
    task('today todo', today),
    task('yesterday done', yesterday, { completed: true }),
    task('two days todo', shift(today, -2)),
    task('eight days done a', shift(today, -8), { completed: true }),
    task('eight days done b', shift(today, -8), { completed: true }),
  ],
})
const historyService = createService(historyTable)
const historyToday = await historyService.handleAction({ action: 'history' })
assert.equal(historyToday.board.today, today)
assert.equal(historyToday.board.date, today)
assert.deepEqual(historyToday.board.stats, { total: 2, completed: 1, remaining: 1, progress: 50 })
assert.equal(historyToday.board.insights.totalCompleted, 4)
assert.equal(historyToday.board.insights.overallRate, 67)
assert.equal(historyToday.board.insights.weekRate, 50)
assert.equal(historyToday.board.insights.streak, 2)
assert.equal(historyToday.board.insights.bestDay.date, shift(today, -8))
assert.equal(historyToday.board.insights.bestDay.completed, 2)
assert.equal(historyToday.board.insights.daily.length, 7)
assert.equal(historyToday.board.insights.daily.at(-1).date, today)
assert.deepEqual(historyToday.board.historyDates, [today, yesterday, shift(today, -2), shift(today, -8)])
const historical = await historyService.handleAction({ action: 'list', date: shift(today, -2) })
assert.equal(historical.board.today, today)
assert.equal(historical.board.date, shift(today, -2))
assert.equal(historical.board.isToday, false)
assert.deepEqual(historical.board.tasks.map((item) => item.title), ['two days todo'])
assert.deepEqual(historical.board.carryoverCandidates, [])

const reviewSeed = {
  ...initialBoard(),
  tasks: [
    task('完成概率论作业', today, { completed: true }),
    task('完成插件修复', today, { priority: 'high' }),
    { ...task('反复出现的漏洞复现', shift(today, -1)), seriesId: 'review-stuck-series' },
    { ...task('反复出现的漏洞复现', today), seriesId: 'review-stuck-series' },
  ],
}
const reviewView = toView(reviewSeed, today)
assert.equal(reviewView.review.items.find((item) => item.kind === 'progress').tasks[0].title, '完成概率论作业')
assert.ok(reviewView.review.items.find((item) => item.kind === 'focus').tasks.some((item) => item.title === '完成插件修复'))
assert.equal(reviewView.review.items.find((item) => item.kind === 'stuck').tasks[0].count, 2)

const templateService = createService(createTable())
const templateSource = await templateService.handleAction({ action: 'add', title: '概率论整理', notes: '完成错题', dueAt: `${today}T09:00:00.000+08:00`, category: 'course', priority: 'high', repeat: 'daily' })
const sourceTask = templateSource.board.tasks[0]
const savedFromTask = await templateService.handleAction({ action: 'template_save', id: sourceTask.id })
const firstTemplate = savedFromTask.board.templates[0]
assert.equal(firstTemplate.title, sourceTask.title)
assert.equal(firstTemplate.notes, sourceTask.notes)
assert.equal(firstTemplate.category, 'course')
assert.equal(firstTemplate.priority, 'high')
assert.equal(firstTemplate.repeat, 'daily')
assert.equal(firstTemplate.dueAt, sourceTask.dueAt)
assert.equal(firstTemplate.sourceTaskId, sourceTask.id)
const savedFromFields = await templateService.handleAction({ action: 'template_save', title: '读书', notes: '半小时', category: 'life', priority: 'low', repeat: 'weekdays' })
const secondTemplate = savedFromFields.board.templates[1]
assert.equal(secondTemplate.categorySource, 'manual')
assert.equal(secondTemplate.repeat, 'weekdays')
const futureDate = shift(today, 1)
const appliedOne = await templateService.handleAction({ action: 'template_apply', templateId: firstTemplate.id, date: futureDate })
assert.equal(appliedOne.board.date, futureDate)
assert.equal(appliedOne.board.tasks.length, 1)
assert.equal(appliedOne.board.tasks[0].title, firstTemplate.title)
assert.equal(appliedOne.board.tasks[0].repeat, 'daily')
assert.equal(appliedOne.board.tasks[0].dueAt, `${futureDate}T09:00:00.000+08:00`)
const appliedMany = await templateService.handleAction({ action: 'template_apply', ids: [firstTemplate.id, secondTemplate.id], date: yesterday })
assert.equal(appliedMany.board.date, yesterday)
assert.deepEqual(appliedMany.board.tasks.map((item) => item.title).sort(), ['概率论整理', '读书'].sort())
const beforeTemplateDelete = templateService.exportBoard().tasks
const deletedTemplate = await templateService.handleAction({ action: 'template_delete', id: firstTemplate.id })
assert.deepEqual(deletedTemplate.board.templates.map((item) => item.id), [secondTemplate.id])
const afterTemplateDeleteIds = new Set(templateService.exportBoard().tasks.map((item) => item.id))
assert.ok(beforeTemplateDelete.every((item) => afterTemplateDeleteIds.has(item.id)))
await assert.rejects(() => templateService.handleAction({ action: 'template_apply', templateId: 'missing' }), /找不到这个任务模板/)

const planTemplateService = createService(createTable())
await planTemplateService.handleAction({
  action: 'add',
  title: '完成项目阶段',
  notes: '整理验收记录',
  category: 'course',
  priority: 'high',
  repeat: 'weekdays',
  dueAt: `${today}T09:20:30.123+08:00`,
})
await planTemplateService.handleAction({ action: 'add', title: '已完成的日常任务', category: 'life', priority: 'low' })
const completedPlanGoal = (await planTemplateService.handleAction({ action: 'list' })).board.tasks.find((item) => item.title === '已完成的日常任务')
await planTemplateService.handleAction({ action: 'set_completed', id: completedPlanGoal.id, completed: true })
await planTemplateService.handleAction({ action: 'schedule_save', start: '10:00', end: '11:30', title: '项目评审', notes: '会议室 A' })
await planTemplateService.handleAction({ action: 'schedule_save', start: '20:00', title: '晚间阅读' })
await planTemplateService.handleAction({ action: 'schedule_save', date: shift(today, 1), start: '08:00', end: '09:00', title: '不应进入快照' })
const planTemplates = []
for (const kind of ['workday', 'weekend', 'custom']) {
  const savedPlan = await planTemplateService.handleAction({ action: 'plan_template_save', name: `${kind} 计划`, kind })
  const template = savedPlan.board.planTemplates.at(-1)
  planTemplates.push(template)
  assert.equal(template.name, `${kind} 计划`)
  assert.equal(template.kind, kind)
  assert.equal(template.goals.length, 2)
  assert.equal(template.schedule.length, 2)
  assert.deepEqual(Object.keys(template).sort(), ['createdAt', 'goals', 'id', 'kind', 'name', 'schedule', 'updatedAt'])
  for (const goal of template.goals) {
    assert.deepEqual(Object.keys(goal).sort(), ['category', 'dueAt', 'notes', 'priority', 'repeat', 'title'])
  }
  for (const entry of template.schedule) {
    assert.deepEqual(Object.keys(entry).sort(), ['end', 'notes', 'start', 'title'])
  }
  assert.match(template.createdAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
  assert.match(template.updatedAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
}
const workdayPlan = planTemplates[0]
assert.deepEqual(workdayPlan.goals.find((goal) => goal.title === '完成项目阶段'), {
  title: '完成项目阶段',
  notes: '整理验收记录',
  category: 'course',
  priority: 'high',
  repeat: 'weekdays',
  dueAt: `${today}T09:20:30.123+08:00`,
})
assert.deepEqual(workdayPlan.schedule.find((entry) => entry.title === '项目评审'), { start: '10:00', end: '11:30', title: '项目评审', notes: '会议室 A' })
const planBeforeInvalidSave = planTemplateService.exportBoard()
for (const input of [
  { name: '   ', kind: 'custom' },
  { name: 'x'.repeat(101), kind: 'custom' },
  { name: '缺少类型' },
  { name: '无效类型', kind: 'daily' },
]) {
  await assert.rejects(() => planTemplateService.handleAction({ action: 'plan_template_save', ...input }))
  assert.deepEqual(planTemplateService.exportBoard(), planBeforeInvalidSave)
}
const appliedPlan = await planTemplateService.handleAction({ action: 'plan_template_apply', id: workdayPlan.id })
assert.equal(appliedPlan.board.date, today)
assert.equal(appliedPlan.board.tasks.filter((item) => item.title === '完成项目阶段').length, 2)
assert.equal(appliedPlan.board.tasks.filter((item) => item.title === '已完成的日常任务').length, 2)
const appliedPlanGoal = appliedPlan.board.tasks.filter((item) => item.title === '完成项目阶段').at(-1)
assert.equal(appliedPlanGoal.completed, false)
assert.equal(appliedPlanGoal.completedAt, null)
assert.equal(appliedPlanGoal.category, 'course')
assert.equal(appliedPlanGoal.categorySource, 'manual')
assert.equal(appliedPlanGoal.priority, 'high')
assert.equal(appliedPlanGoal.repeat, 'weekdays')
assert.equal(appliedPlanGoal.dueAt, `${today}T09:20:30.123+08:00`)
assert.ok(appliedPlan.board.tasks.filter((item) => item.title === '已完成的日常任务').some((item) => item.completed === false))
assert.equal(appliedPlan.board.schedule.filter((entry) => entry.date === today).length, 4)
assert.ok(appliedPlan.board.schedule.filter((entry) => entry.date === today).slice(-2).every((entry) => entry.completed === false))
const planFutureDate = shift(today, 3)
const futureAppliedPlan = await planTemplateService.handleAction({ action: 'plan_template_apply', id: planTemplates[2].id, date: planFutureDate })
assert.equal(futureAppliedPlan.board.date, planFutureDate)
const futurePlanGoal = futureAppliedPlan.board.tasks.find((item) => item.date === planFutureDate && item.title === '完成项目阶段')
assert.ok(futurePlanGoal)
assert.equal(futurePlanGoal.dueAt, `${planFutureDate}T09:20:30.123+08:00`)
assert.equal(futurePlanGoal.completed, false)
assert.equal(futureAppliedPlan.board.schedule.filter((entry) => entry.date === planFutureDate).length, 2)
assert.ok(futureAppliedPlan.board.schedule.filter((entry) => entry.date === planFutureDate).every((entry) => entry.completed === false))
await assert.rejects(() => planTemplateService.handleAction({ action: 'plan_template_apply', id: 'missing' }), /找不到这个计划模板/)
await assert.rejects(() => planTemplateService.handleAction({ action: 'plan_template_apply', id: workdayPlan.id, date: '2026-02-30' }), /YYYY-MM-DD/)
const planTemplateExport = planTemplateService.exportBoard()
const restoredPlanTemplateService = createService(createTable())
await restoredPlanTemplateService.restoreBoard(planTemplateExport)
assert.deepEqual(restoredPlanTemplateService.exportBoard().planTemplates, planTemplateExport.planTemplates)
const restoredPlanTemplateBeforeInvalid = restoredPlanTemplateService.exportBoard()
const validPlanGoal = workdayPlan.goals[0]
const validPlanSchedule = workdayPlan.schedule[0]
const invalidPlanTemplateRestores = [
  {},
  [{ ...workdayPlan, id: '' }],
  [{ ...workdayPlan, name: '   ' }],
  [{ ...workdayPlan, name: 'x'.repeat(101) }],
  [{ ...workdayPlan, kind: 'daily' }],
  [{ ...workdayPlan, goals: {} }],
  [{ ...workdayPlan, schedule: {} }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, title: '   ' }] }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, notes: 'x'.repeat(2001) }] }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, category: 'missing' }] }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, priority: 'urgent' }] }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, repeat: 'monthly' }] }],
  [{ ...workdayPlan, goals: [{ ...validPlanGoal, dueAt: '2026-11-27' }] }],
  [{ ...workdayPlan, schedule: [{ ...validPlanSchedule, start: '24:00' }] }],
  [{ ...workdayPlan, schedule: [{ ...validPlanSchedule, end: validPlanSchedule.start }] }],
  [{ ...workdayPlan, schedule: [{ ...validPlanSchedule, title: '   ' }] }],
  [{ ...workdayPlan, createdAt: '2026-11-27' }],
  [workdayPlan, { ...workdayPlan }],
]
for (const [index, planTemplates] of invalidPlanTemplateRestores.entries()) {
  await assert.rejects(() => restoredPlanTemplateService.restoreBoard({ ...initialBoard(), planTemplates }), /计划/, `invalid plan template case ${index}`)
  assert.deepEqual(restoredPlanTemplateService.exportBoard(), restoredPlanTemplateBeforeInvalid)
}
const taskAndScheduleCountsBeforePlanDelete = {
  tasks: planTemplateService.exportBoard().tasks.length,
  schedule: planTemplateService.exportBoard().schedule.length,
}
const deletedPlanTemplate = await planTemplateService.handleAction({ action: 'plan_template_delete', id: workdayPlan.id })
assert.equal(deletedPlanTemplate.board.planTemplates.some((template) => template.id === workdayPlan.id), false)
assert.equal(planTemplateService.exportBoard().tasks.length, taskAndScheduleCountsBeforePlanDelete.tasks)
assert.equal(planTemplateService.exportBoard().schedule.length, taskAndScheduleCountsBeforePlanDelete.schedule)
await assert.rejects(() => planTemplateService.handleAction({ action: 'plan_template_delete', id: 'missing' }), /找不到这个计划模板/)

const emptyPlanService = createService(createTable())
const emptyPlan = await emptyPlanService.handleAction({ action: 'plan_template_save', name: '空白自定义计划', kind: 'custom' })
assert.deepEqual(emptyPlan.board.planTemplates[0].goals, [])
assert.deepEqual(emptyPlan.board.planTemplates[0].schedule, [])
const appliedEmptyPlan = await emptyPlanService.handleAction({ action: 'plan_template_apply', id: emptyPlan.board.planTemplates[0].id })
assert.deepEqual(appliedEmptyPlan.board.tasks, [])
assert.deepEqual(appliedEmptyPlan.board.schedule, [])

const planCategoryService = createService(createTable())
const planCustomCategory = await planCategoryService.handleAction({ action: 'category_create', name: '计划专属分类', tone: 'brand' })
const planCustomCategoryId = planCustomCategory.board.categories.find((category) => category.name === '计划专属分类').id
await planCategoryService.handleAction({ action: 'add', title: '专属计划目标', category: planCustomCategoryId })
const categoryPlan = await planCategoryService.handleAction({ action: 'plan_template_save', name: '分类迁移计划', kind: 'custom' })
assert.equal(categoryPlan.board.planTemplates[0].goals[0].category, planCustomCategoryId)
const reassignedPlanCategory = await planCategoryService.handleAction({ action: 'category_delete', categoryId: planCustomCategoryId, reassignTo: 'self' })
assert.equal(reassignedPlanCategory.board.planTemplates[0].goals[0].category, 'self')

const journalService = createService(createTable())
// 日/周记用例不能依赖“今天”恰好是哪天，否则跨零点后可能与 yesterday 撞键。
const journalPastA = shift(today, -3)
const journalPastB = shift(today, -2)
const savedDaily = await journalService.handleAction({
  action: 'journal_save',
  scope: 'daily',
  date: journalPastA,
  summary: '  完成阶段 4 Host 实现  ',
  reminder: '   ',
  next: '  运行测试  ',
})
const dailyEntry = savedDaily.board.journal[0]
assert.equal(savedDaily.board.date, today)
assert.equal(dailyEntry.scope, 'daily')
assert.equal(dailyEntry.period, journalPastA)
assert.equal(dailyEntry.summary, '完成阶段 4 Host 实现')
assert.equal(dailyEntry.reminder, '')
assert.equal(dailyEntry.next, '运行测试')
assert.equal(typeof dailyEntry.id, 'string')
assert.match(dailyEntry.createdAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
assert.match(dailyEntry.updatedAt, /T.*(?:Z|[+-]\d{2}:\d{2})$/)
const upsertedDaily = await journalService.handleAction({
  action: 'journal_save',
  scope: 'daily',
  date: journalPastA,
  summary: '  补充测试结论  ',
})
const updatedDailyEntry = upsertedDaily.board.journal[0]
assert.equal(updatedDailyEntry.id, dailyEntry.id)
assert.equal(updatedDailyEntry.createdAt, dailyEntry.createdAt)
assert.equal(updatedDailyEntry.summary, '补充测试结论')
assert.equal(updatedDailyEntry.reminder, '')
assert.equal(updatedDailyEntry.next, '')
assert.ok(Date.parse(updatedDailyEntry.updatedAt) >= Date.parse(dailyEntry.updatedAt))
assert.equal(journalService.exportBoard().journal.length, 1)

const savedPastDaily = await journalService.handleAction({ action: 'journal_save', scope: 'daily', date: journalPastB, summary: '补记昨天' })
assert.equal(savedPastDaily.board.date, today)
assert.equal(savedPastDaily.board.journal.find((entry) => entry.summary === '补记昨天').period, journalPastB)

const savedWeekly = await journalService.handleAction({
  action: 'journal_save',
  scope: 'weekly',
  date: '2026-11-29',
  summary: '周日草稿',
  reminder: '复盘',
  next: '整理问题',
})
const weeklyEntry = savedWeekly.board.journal.find((entry) => entry.scope === 'weekly')
assert.equal(weeklyEntry.period, '2026-11-23')
const upsertedWeekly = await journalService.handleAction({
  action: 'journal_save',
  scope: 'weekly',
  date: '2026-11-28',
  summary: '周六更新',
})
const updatedWeeklyEntry = upsertedWeekly.board.journal.find((entry) => entry.scope === 'weekly')
assert.equal(updatedWeeklyEntry.id, weeklyEntry.id)
assert.equal(updatedWeeklyEntry.createdAt, weeklyEntry.createdAt)
assert.equal(updatedWeeklyEntry.period, '2026-11-23')
assert.equal(updatedWeeklyEntry.summary, '周六更新')
assert.equal(updatedWeeklyEntry.reminder, '')
assert.equal(updatedWeeklyEntry.next, '')
const mondayEntry = await journalService.handleAction({ action: 'journal_save', scope: 'weekly', date: '2026-11-30', summary: '新一周' })
assert.equal(mondayEntry.board.journal.find((entry) => entry.summary === '新一周').period, '2026-11-30')
assert.equal(journalService.exportBoard().journal.length, 4)
const monthlyEntry = await journalService.handleAction({ action: 'journal_save', scope: 'monthly', date: '2026-11-29', summary: '十一月总结' })
const monthlyEntryId = monthlyEntry.board.journal.find((entry) => entry.scope === 'monthly').id
const monthlyUpsert = await journalService.handleAction({ action: 'journal_save', scope: 'monthly', date: '2026-11-03', summary: '十一月补充' })
assert.equal(monthlyUpsert.board.journal.find((entry) => entry.scope === 'monthly').id, monthlyEntryId)
assert.equal(monthlyUpsert.board.journal.find((entry) => entry.scope === 'monthly').period, '2026-11-01')
const yearlyEntry = await journalService.handleAction({ action: 'journal_save', scope: 'yearly', date: '2026-11-29', summary: '年度总结' })
const yearlyEntryId = yearlyEntry.board.journal.find((entry) => entry.scope === 'yearly').id
const yearlyUpsert = await journalService.handleAction({ action: 'journal_save', scope: 'yearly', date: '2026-01-03', summary: '年度补充' })
assert.equal(yearlyUpsert.board.journal.find((entry) => entry.scope === 'yearly').id, yearlyEntryId)
assert.equal(yearlyUpsert.board.journal.find((entry) => entry.scope === 'yearly').period, '2026-01-01')
assert.equal(journalService.exportBoard().journal.length, 6)

const defaultDateEntry = await journalService.handleAction({ action: 'journal_save', scope: 'daily' })
assert.equal(defaultDateEntry.board.date, today)
assert.equal(defaultDateEntry.board.journal.find((entry) => entry.scope === 'daily' && entry.period === today).summary, '')
const maxLengthSummary = `  ${'x'.repeat(2000)}  `
const maxLengthEntry = await journalService.handleAction({ action: 'journal_save', scope: 'daily', summary: maxLengthSummary })
assert.equal(maxLengthEntry.board.journal.find((entry) => entry.period === today).summary.length, 2000)
await assert.rejects(() => journalService.handleAction({ action: 'journal_save', scope: 'decade' }), /daily、weekly、monthly 或 yearly/)
await assert.rejects(() => journalService.handleAction({ action: 'journal_save', scope: 'daily', date: '2026-02-30' }), /YYYY-MM-DD/)
for (const field of ['summary', 'reminder', 'next']) {
  await assert.rejects(() => journalService.handleAction({ action: 'journal_save', scope: 'daily', [field]: 'x'.repeat(2001) }), /2000/)
  await assert.rejects(() => journalService.handleAction({ action: 'journal_save', scope: 'daily', [field]: 123 }), /必须是文本/)
}
const journalSnapshot = await journalService.handleAction({ action: 'snapshot', date: '2026-11-28' })
const journalHistory = await journalService.handleAction({ action: 'history', date: '2026-11-28' })
assert.deepEqual(journalSnapshot.board.journal, journalHistory.board.journal)
const expectedJournalCount = new Set([
  `daily\u0000${journalPastA}`,
  `daily\u0000${journalPastB}`,
  'weekly\u00002026-11-23',
  'weekly\u00002026-11-30',
  'monthly\u00002026-11-01',
  'yearly\u00002026-01-01',
  `daily\u0000${today}`,
]).size
assert.equal(journalSnapshot.board.journal.length, expectedJournalCount)
assert.ok(journalSnapshot.board.journal.every((entry) => ['daily', 'weekly', 'monthly', 'yearly'].includes(entry.scope)))
assert.deepEqual(journalSnapshot.board.journalArchive.map((group) => group.scope), ['daily', 'weekly', 'monthly', 'yearly'])
assert.equal(journalSnapshot.board.journalArchive.find((group) => group.scope === 'monthly').entries[0].period, '2026-11-01')
assert.equal(journalSnapshot.board.journalArchive.find((group) => group.scope === 'yearly').entries[0].period, '2026-01-01')

const journalExport = journalService.exportBoard()
const restoredJournalService = createService(createTable())
const restoredJournal = await restoredJournalService.restoreBoard(journalExport)
assert.deepEqual(restoredJournal.journal, journalSnapshot.board.journal)
assert.deepEqual(restoredJournalService.exportBoard().journal, journalExport.journal)
const deletedDaily = await journalService.handleAction({ action: 'journal_delete', id: dailyEntry.id })
assert.equal(deletedDaily.board.journal.some((entry) => entry.id === dailyEntry.id), false)
assert.equal(journalService.exportBoard().journal.some((entry) => entry.id === dailyEntry.id), false)
await assert.rejects(() => journalService.handleAction({ action: 'journal_delete', id: 'missing' }), /找不到这篇随笔/)
await assert.rejects(() => restoredJournalService.restoreBoard({
  ...initialBoard(),
  journal: [{ ...dailyEntry, scope: 'monthly' }],
}), /周期/)
await assert.rejects(() => restoredJournalService.restoreBoard({
  ...initialBoard(),
  journal: [{ ...weeklyEntry, period: '2026-11-24' }],
}), /周期/)

const journalBaseTime = Date.parse('2026-01-01T00:00:00.000Z')
const manyJournalEntries = Array.from({ length: 101 }, (_, index) => {
  const timestamp = new Date(journalBaseTime + index * 1000).toISOString()
  return {
    id: `journal-${index}`,
    scope: 'daily',
    period: shift('2026-01-01', index),
    summary: `entry ${index}`,
    reminder: '',
    next: '',
    createdAt: timestamp,
    updatedAt: timestamp,
  }
})
const boundedJournalView = toView({ ...initialBoard(), journal: manyJournalEntries }, today)
assert.equal(boundedJournalView.journal.length, 100)
assert.equal(boundedJournalView.journal[0].id, 'journal-100')
assert.equal(boundedJournalView.journal.at(-1).id, 'journal-1')
const boundedDailyArchive = boundedJournalView.journalArchive.find((group) => group.scope === 'daily')
assert.equal(boundedDailyArchive.entries.length, 100)
assert.equal(boundedDailyArchive.hasMore, true)
assert.equal(boundedDailyArchive.entries[0].id, 'journal-100')
assert.equal(boundedDailyArchive.entries.at(-1).id, 'journal-1')

const exportSeed = {
  ...initialBoard(),
  lastActiveDate: today,
  tasks: [{ ...task('export task', today, { notes: 'raw board' }), categorySource: 'manual', categorySignature: 'export task\u0000raw board' }],
  schedule: [{
    id: 'schedule-export',
    date: today,
    start: '14:00',
    end: '15:00',
    title: '导出日程',
    notes: '',
    completed: false,
    goalId: null,
    createdAt: `${today}T00:00:00.000Z`,
    updatedAt: `${today}T00:00:00.000Z`,
  }],
}
const exportService = createService(createTable(exportSeed))
const routes = createRoutes(exportService)
assert.deepEqual(routes.map((route) => route.path), [
  '/api/daily-tasks', '/api/daily-tasks/export', '/api/daily-tasks/restore',
  '/api/daily-tasks/sync', '/api/daily-tasks/sync/configure', '/api/daily-tasks/sync/authorize',
  '/api/daily-tasks/sync/toggle', '/api/daily-tasks/sync/push', '/api/daily-tasks/sync/revoke',
])
const exported = await invoke(routes[1], request(undefined, 'GET'))
assert.equal(exported.status, 200)
assert.equal(exported.payload.ok, true)
assert.deepEqual(exported.payload.data, exportSeed)
assert.equal(Object.hasOwn(exported.payload.data, 'tasks'), true)
assert.equal(Object.hasOwn(exported.payload.data, 'schedule'), true)
assert.deepEqual(exported.payload.data.schedule, exportSeed.schedule)
assert.equal(Object.hasOwn(exported.payload.data, 'timetable'), true)
assert.equal(Object.hasOwn(exported.payload.data, 'scheduleTemplates'), true)
assert.equal(Object.hasOwn(exported.payload.data, 'planTemplates'), true)
assert.deepEqual(exported.payload.data.timetable, [])
assert.deepEqual(exported.payload.data.scheduleTemplates, [])
assert.deepEqual(exported.payload.data.planTemplates, [])
assert.equal(Object.hasOwn(exported.payload.data, 'today'), false)

const legacy = {
  ...initialBoard(),
  lastActiveDate: today,
  tasks: [{ ...task('legacy life', today), category: undefined, dueAt: undefined, notes: '🧹 生活 · 来自飞书今日 goals' }],
}
delete legacy.templates
delete legacy.schedule
delete legacy.timetable
delete legacy.scheduleTemplates
delete legacy.planTemplates
delete legacy.carryoverDismissedDate
delete legacy.settings
const restored = await invoke(routes[2], request({ board: legacy }))
assert.equal(restored.status, 200)
assert.equal(restored.payload.ok, true)
assert.equal(restored.payload.board.tasks[0].category, 'life')
assert.equal(restored.payload.board.tasks[0].notes, '')
assert.equal(restored.payload.board.tasks[0].dueAt, null)
const restoredRaw = exportService.exportBoard()
assert.deepEqual(restoredRaw.templates, [])
assert.deepEqual(restoredRaw.journal, [])
assert.deepEqual(restoredRaw.schedule, [])
assert.deepEqual(restoredRaw.timetable, [])
assert.deepEqual(restoredRaw.scheduleTemplates, [])
assert.deepEqual(restoredRaw.planTemplates, [])
assert.equal(restoredRaw.carryoverDismissedDate, null)
assert.deepEqual(restoredRaw.settings, initialBoard().settings)
assert.equal(restoredRaw.settings.appearance, 'light')
assert.equal(restoredRaw.tasks[0].category, 'life')
assert.equal(legacy.templates, undefined)
const beforeInvalidRestore = exportService.exportBoard()
const invalidRestore = await invoke(routes[2], request({ board: { ...initialBoard(), version: 99 } }))
assert.equal(invalidRestore.status, 400)
assert.equal(invalidRestore.payload.ok, false)
assert.deepEqual(exportService.exportBoard(), beforeInvalidRestore)

const oversized = {
  headers: { 'content-type': 'application/json' },
  async *[Symbol.asyncIterator]() {
    yield Buffer.alloc(8 * 1024 * 1024 + 1)
  },
}
await assert.rejects(() => readJsonBody(oversized), /请求内容过大/)

const definition = toolDefinition(service)
assert.equal(definition.name, 'daily_tasks')
for (const action of ['history', 'carryover', 'dismiss_carryover', 'settings_update', 'dailyReview_mark', 'dailyReview_claim', 'journal_save', 'journal_delete', 'template_save', 'template_apply', 'template_delete', 'schedule_save', 'schedule_delete', 'schedule_set_completed', 'timetable_save', 'schedule_template_save', 'schedule_template_apply', 'schedule_template_delete', 'plan_template_save', 'plan_template_apply', 'plan_template_delete']) {
  assert.equal(definition.parameters.properties.action.enum.includes(action), true)
}
for (const parameter of ['date', 'ids', 'all', 'templateId', 'dueAt', 'settings', 'scope', 'summary', 'reminder', 'next', 'start', 'end', 'entries', 'kind']) {
  assert.equal(Object.hasOwn(definition.parameters.properties, parameter), true)
}
assert.equal(definition.parameters.properties.start.type, 'string')
assert.equal(definition.parameters.properties.start.pattern, '^(?:[01]\\d|2[0-3]):[0-5]\\d$')
assert.deepEqual(definition.parameters.properties.end.type, ['string', 'null'])
assert.equal(definition.parameters.properties.end.pattern, '^(?:[01]\\d|2[0-3]):[0-5]\\d$')
assert.match(definition.parameters.properties.start.description, /schedule_save 必填/)
assert.match(definition.parameters.properties.start.description, /schedule_template_save/)
assert.match(definition.parameters.properties.end.description, /必须晚于 start/)
assert.match(definition.parameters.properties.date.description, /schedule_save/)
assert.match(definition.parameters.properties.date.description, /schedule_template_apply/)
assert.match(definition.parameters.properties.date.description, /plan_template_apply/)
assert.match(definition.parameters.properties.id.description, /schedule_delete/)
assert.match(definition.parameters.properties.id.description, /schedule_template_save/)
assert.match(definition.parameters.properties.id.description, /plan_template_apply/)
assert.match(definition.parameters.properties.completed.description, /schedule_set_completed/)
assert.match(definition.description, /全天日程/)
assert.match(definition.description, /课表/)
assert.match(definition.output.schema.properties.board.description, /全天日程/)
assert.match(definition.output.schema.properties.board.description, /课表/)
assert.equal(definition.parameters.properties.entries.maxItems, 500)
assert.deepEqual(definition.parameters.properties.entries.items.required, ['id', 'weekday', 'start', 'end', 'title'])
assert.equal(definition.parameters.properties.entries.items.properties.weekday.minimum, 1)
assert.equal(definition.parameters.properties.entries.items.properties.weekday.maximum, 7)
assert.equal(definition.parameters.properties.entries.items.properties.end.pattern, '^(?:[01]\\d|2[0-3]):[0-5]\\d$')
assert.deepEqual(definition.parameters.properties.kind.enum, ['workday', 'weekend', 'custom'])
assert.match(definition.parameters.properties.kind.description, /plan_template_save 必填/)
assert.match(definition.parameters.properties.name.description, /plan_template_save/)
assert.match(definition.parameters.properties.notes.description, /schedule_template_save/)
assert.deepEqual(definition.parameters.properties.settings.properties.schedule.properties.mode.enum, ['student', 'work'])
assert.equal(definition.parameters.properties.settings.properties.schedule.properties.workStart.pattern, '^(?:[01]\\d|2[0-3]):[0-5]\\d$')
assert.equal(definition.parameters.properties.settings.properties.schedule.properties.workEnd.pattern, '^(?:[01]\\d|2[0-3]):[0-5]\\d$')
assert.match(definition.parameters.properties.settings.properties.schedule.description, /workEnd 必须晚于 workStart/)
assert.deepEqual(definition.parameters.properties.scope.enum, ['daily', 'weekly', 'monthly', 'yearly'])
assert.deepEqual(definition.parameters.properties.settings.properties.appearance.enum, ['light', 'dark'])
assert.match(definition.parameters.properties.date.description, /journal_save/)
assert.match(definition.parameters.properties.id.description, /journal_delete/)
for (const parameter of ['summary', 'reminder', 'next']) {
  assert.match(definition.parameters.properties[parameter].description, /trim 后最多 2000 字/)
}
assert.deepEqual(inject, ['storageDomain', 'credentials', 'webServer', 'tools', 'systemPrompt', 'clientModules'])
assert.equal(definition.parameters.properties.action.enum.some((action) => action.includes('sync')), false)
assert.equal(Object.hasOwn(definition.parameters.properties, 'webhookUrl'), false)
assert.match(definition.parameters.properties.category.description, /auto 使用本地规则分类/)
assert.doesNotMatch(definition.parameters.properties.category.description, /AI 分类/)
assert.doesNotMatch(definition.parameters.properties.tasks.items.properties.category.description, /AI 分类/)
assert.doesNotMatch(SYSTEM_PROMPT_TEXT, /category=ai|AI 分类/)
assert.equal(definition.parameters.properties.action.enum.some((action) => action.startsWith('ai_')), false)
assert.equal(Object.hasOwn(definition.parameters.properties, 'request'), false)
assert.equal(Object.hasOwn(definition.parameters.properties, 'goals'), false)
assert.equal(Object.hasOwn(definition.parameters.properties, 'schedule'), false)
assert.equal(Object.hasOwn(definition.output.schema.properties, 'plan'), false)
assert.doesNotMatch(SYSTEM_PROMPT_TEXT, /ai_plan|AI 自动|语音/)
assert.match(definition.description, /明确确认/)
assert.match(SYSTEM_PROMPT_TEXT, /普通未完成任务不会自动跨日顺延/)
assert.match(SYSTEM_PROMPT_TEXT, /明确确认/)
assert.match(SYSTEM_PROMPT_TEXT, /journal_save/)
assert.match(SYSTEM_PROMPT_TEXT, /journal_delete/)
assert.match(SYSTEM_PROMPT_TEXT, /周\/月\/年自动归一到对应周期起点/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_save/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_delete/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_set_completed/)
assert.match(SYSTEM_PROMPT_TEXT, /end 若填写须晚于 start/)
assert.match(SYSTEM_PROMPT_TEXT, /settings\.schedule/)
assert.match(SYSTEM_PROMPT_TEXT, /workEnd 必须晚于 workStart/)
assert.match(SYSTEM_PROMPT_TEXT, /timetable_save/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_template_save/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_template_apply/)
assert.match(SYSTEM_PROMPT_TEXT, /schedule_template_delete/)
assert.match(SYSTEM_PROMPT_TEXT, /plan_template_save/)
assert.match(SYSTEM_PROMPT_TEXT, /plan_template_apply/)
assert.match(SYSTEM_PROMPT_TEXT, /plan_template_delete/)

const explicitTemplateDueAt = '2026-12-01T10:00:00.000+08:00'
const explicitApplied = await templateService.handleAction({ action: 'template_apply', templateId: secondTemplate.id, dueAt: explicitTemplateDueAt })
assert.equal(explicitApplied.board.tasks.filter((item) => item.title === secondTemplate.title).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0].dueAt, explicitTemplateDueAt)

const reminderNow = new Date()
const dueSoon = new Date(reminderNow.getTime() + 10 * 60_000).toISOString()
const dueLater = new Date(reminderNow.getTime() + 31 * 60_000).toISOString()
const overdue = new Date(reminderNow.getTime() - 5 * 60_000).toISOString()
const reminderBoard = {
  ...initialBoard(),
  lastActiveDate: today,
  tasks: [
    task('due soon', today, { dueAt: dueSoon }),
    task('due later', today, { dueAt: dueLater }),
    task('completed due', today, { dueAt: dueSoon, completed: true }),
    task('overdue', today, { dueAt: overdue }),
    task('yesterday due', yesterday, { dueAt: dueSoon }),
  ],
}
const reminderView = toView(reminderBoard, today, reminderNow)
assert.deepEqual(reminderView.reminderDue.map((item) => item.title), ['overdue', 'due soon'])
assert.deepEqual(reminderView.reminderDue[0], { id: reminderBoard.tasks[3].id, title: 'overdue', dueAt: overdue, category: 'other' })
assert.deepEqual(reminderView.reviewSummary, {
  total: 4,
  completed: 1,
  remaining: 3,
  progress: 25,
  unfinished: ['due soon', 'due later', 'overdue'],
})
const historicalReminderView = toView(reminderBoard, yesterday, reminderNow)
assert.deepEqual(historicalReminderView.reviewSummary, reminderView.reviewSummary)

assert.equal(initialBoard().settings.appearance, 'light')
assert.equal(normalizeSettings(undefined).appearance, 'light')
assert.equal(normalizeSettings({ appearance: 'sepia' }).appearance, 'light')
assert.equal(normalizeSettings({ appearance: 'dark' }).appearance, 'dark')
assert.throws(() => validateSettings({ ...initialBoard().settings, appearance: 'sepia' }), /light 或 dark/)
assert.deepEqual(normalizeSettings(undefined).schedule, { mode: 'student', workStart: '09:00', workEnd: '18:00' })
assert.deepEqual(normalizeSettings({ schedule: { mode: 'work', workStart: '10:00', workEnd: '19:00' } }).schedule, { mode: 'work', workStart: '10:00', workEnd: '19:00' })
assert.deepEqual(normalizeSettings({ schedule: { mode: 'invalid', workStart: '25:00', workEnd: '08:00' } }).schedule, { mode: 'student', workStart: '09:00', workEnd: '18:00' })
for (const schedule of [
  {},
  { mode: 'invalid', workStart: '09:00', workEnd: '18:00' },
  { mode: 'work', workStart: '9:00', workEnd: '18:00' },
  { mode: 'work', workStart: '09:00', workEnd: '24:00' },
  { mode: 'work', workStart: '18:00', workEnd: '18:00' },
  { mode: 'work', workStart: '18:00', workEnd: '17:59' },
]) {
  assert.throws(() => validateSettings({ ...initialBoard().settings, schedule }))
}
assert.deepEqual(settingsPatch({ settings: { schedule: { mode: 'work', workStart: '10:00' } } }), { schedule: { mode: 'work', workStart: '10:00' } })
assert.deepEqual(settingsPatch({ schedule: { workEnd: '19:00' } }), { schedule: { workEnd: '19:00' } })
assert.throws(() => settingsPatch({ settings: { schedule: { mode: 'invalid' } } }), /student 或 work/)
assert.throws(() => settingsPatch({ settings: { schedule: { workStart: '9:00' } } }), /HH:mm/)
assert.throws(() => settingsPatch({ settings: { schedule: { workStart: '18:00', workEnd: '17:59' } } }), /晚于工作开始时间/)
assert.throws(() => settingsPatch({ settings: { schedule: { workStart: '18:00', workEnd: '18:00' } } }), /晚于工作开始时间/)
assert.throws(() => settingsPatch({ settings: { schedule: { workEnd: '18:00', extra: true } } }), /不支持/)

const settingsService = createService(createTable())
for (const appearance of ['sepia', '', null, 1, true]) {
  await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { appearance } }), /light 或 dark/)
}
for (const leadMinutes of [0, -1, 1.5, '30', 10081]) {
  await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { reminders: { leadMinutes } } }), /1 到 10080/)
}
for (const time of ['9:30', '24:00', '21:60', '']) {
  await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { dailyReview: { time } } }), /HH:mm/)
}
await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { reminders: { enabled: 'true' } } }), /布尔值/)
await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { sync: { feishu: { enabled: true } } } }), /不支持/)
const updatedSettings = await settingsService.handleAction({
  action: 'settings_update',
  settings: { appearance: 'dark', reminders: { enabled: true, leadMinutes: 15 }, dailyReview: { enabled: true, time: '22:15' } },
})
assert.equal(updatedSettings.board.settings.appearance, 'dark')
assert.deepEqual(updatedSettings.board.settings.reminders, { enabled: true, leadMinutes: 15 })
assert.deepEqual(updatedSettings.board.settings.dailyReview, { enabled: true, time: '22:15', lastPreviewDate: null })
const flatAppearance = await settingsService.handleAction({ action: 'settings_update', appearance: 'light' })
assert.equal(flatAppearance.board.settings.appearance, 'light')
assert.deepEqual(flatAppearance.board.settings.reminders, { enabled: true, leadMinutes: 15 })
const updatedScheduleSettings = await settingsService.handleAction({ action: 'settings_update', settings: { schedule: { mode: 'work', workStart: '10:00' } } })
assert.deepEqual(updatedScheduleSettings.board.settings.schedule, { mode: 'work', workStart: '10:00', workEnd: '18:00' })
const scheduleSettingsBeforeInvalid = settingsService.exportBoard()
for (const schedule of [
  { mode: 'invalid' },
  { workEnd: '24:00' },
  { workStart: '18:00' },
  { workEnd: '09:59' },
  { workStart: '20:00', workEnd: '19:00' },
]) {
  await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { schedule } }))
  assert.deepEqual(settingsService.exportBoard(), scheduleSettingsBeforeInvalid)
}
await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { schedule: null } }), /schedule 设置必须是对象/)
await assert.rejects(() => settingsService.handleAction({ action: 'settings_update', settings: { schedule: { extra: true } } }), /不支持/)
const validScheduleSettings = await settingsService.handleAction({ action: 'settings_update', settings: { schedule: { workStart: '08:00', workEnd: '17:30' } } })
assert.deepEqual(validScheduleSettings.board.settings.schedule, { mode: 'work', workStart: '08:00', workEnd: '17:30' })
const flatScheduleSettings = await settingsService.handleAction({ action: 'settings_update', schedule: { workStart: '12:00' } })
assert.deepEqual(flatScheduleSettings.board.settings.schedule, { mode: 'work', workStart: '12:00', workEnd: '17:30' })
const marked = await settingsService.handleAction({ action: 'dailyReview_mark' })
assert.equal(marked.board.settings.dailyReview.lastPreviewDate, today)
const markedRaw = settingsService.exportBoard()
await settingsService.handleAction({ action: 'dailyReview_mark' })
assert.deepEqual(settingsService.exportBoard(), markedRaw)

const claimService = createService(createTable())
const claims = await Promise.all([
  claimService.handleAction({ action: 'dailyReview_claim' }),
  claimService.handleAction({ action: 'dailyReview_claim' }),
])
assert.deepEqual(claims.map((item) => item.claimed).sort(), [false, true])
assert.equal(claims.every((item) => item.ok && item.board.settings.dailyReview.lastPreviewDate === today), true)
const repeatedClaim = await claimService.handleAction({ action: 'dailyReview_claim' })
assert.equal(repeatedClaim.claimed, false)

const webhookUrl = 'https://open.feishu.cn/open-apis/bot/v2/hook/test-secret-token'
const replacementWebhookUrl = 'https://open.feishu.cn/open-apis/bot/v2/hook/replacement-secret-token'
let credentialRecord
const credentialCalls = []
const credentials = {
  async readRecord(key) {
    credentialCalls.push(['read', key])
    return credentialRecord === undefined ? undefined : structuredClone(credentialRecord)
  },
  async modifyRecord(key, mutate) {
    credentialCalls.push(['modify', key])
    credentialRecord = await mutate(credentialRecord === undefined ? undefined : structuredClone(credentialRecord))
    return structuredClone(credentialRecord)
  },
  async deleteRecord(key) {
    credentialCalls.push(['delete', key])
    credentialRecord = undefined
  },
}
const fetchCalls = []
let fetchResponder = async () => new Response(JSON.stringify({ code: 0 }), { status: 200 })
const syncService = createService(createTable(), credentials, {
  fetchImpl: async (url, init) => {
    fetchCalls.push({ url, init })
    return fetchResponder(url, init)
  },
})
const syncRoutes = new Map(createRoutes(syncService).filter((route) => route.path.includes('/sync')).map((route) => [route.path, route]))
const callSync = (suffix, body, method = 'POST') => invoke(syncRoutes.get(`/api/daily-tasks/sync${suffix}`), request(body, method))
const initialSync = await callSync('', undefined, 'GET')
assert.equal(initialSync.status, 200)
assert.deepEqual(initialSync.payload, {
  ok: true,
  status: { provider: 'feishu', credentialConfigured: false, enabled: false, authorized: false, lastSentAt: null },
})
assert.equal(JSON.stringify(initialSync.payload).includes(webhookUrl), false)

const invalidConfigure = await callSync('/configure', { webhookUrl: `https://example.com/${webhookUrl}` })
assert.equal(invalidConfigure.status, 400)
assert.equal(invalidConfigure.payload.error.includes(webhookUrl), false)
assert.equal(credentialRecord, undefined)
const unauthorizedPush = await callSync('/push', { scope: 'summary' })
assert.equal(unauthorizedPush.status, 400)
assert.match(unauthorizedPush.payload.error, /尚未启用或未授权/)
assert.equal(fetchCalls.length, 0)

const configured = await callSync('/configure', { webhookUrl })
assert.equal(configured.status, 200)
assert.deepEqual(configured.payload.status, { provider: 'feishu', credentialConfigured: true, enabled: false, authorized: false, lastSentAt: null })
assert.equal(credentialRecord.kind, 'grant')
assert.equal(credentialRecord.payload.webhookUrl, webhookUrl)
assert.equal(JSON.stringify(syncService.exportBoard()).includes(webhookUrl), false)
assert.equal(JSON.stringify(configured.payload).includes(webhookUrl), false)
const configureWithoutBody = await invoke(syncRoutes.get('/api/daily-tasks/sync/configure'), request(undefined, 'POST'))
assert.equal(configureWithoutBody.status, 400)

const authorized = await callSync('/authorize', { authorized: true })
assert.equal(authorized.payload.status.authorized, true)
assert.equal(authorized.payload.status.enabled, false)
assert.equal(typeof authorized.payload.status.authorizedAt, 'undefined')
const enabled = await callSync('/toggle', { enabled: true })
assert.equal(enabled.payload.status.enabled, true)
await syncService.handleAction({ action: 'add', title: '发送摘要', dueAt: `${today}T09:00:00.000+08:00` })
await syncService.handleAction({ action: 'add', title: '已完成任务' })
const completedTask = (await syncService.handleAction({ action: 'list' })).board.tasks.find((item) => item.title === '已完成任务')
await syncService.handleAction({ action: 'set_completed', id: completedTask.id, completed: true })
const pushed = await callSync('/push', { scope: 'summary' })
assert.equal(pushed.status, 200)
assert.equal(pushed.payload.status.enabled, true)
assert.equal(typeof pushed.payload.status.lastSentAt, 'string')
assert.equal(fetchCalls.length, 1)
assert.equal(fetchCalls[0].url, webhookUrl)
assert.equal(fetchCalls[0].init.method, 'POST')
const pushedBody = JSON.parse(fetchCalls[0].init.body)
assert.equal(pushedBody.msg_type, 'text')
assert.match(pushedBody.content.text, /完成 1\/2/)
assert.match(pushedBody.content.text, /发送摘要/)
const tasksPushed = await callSync('/push', { scope: 'tasks' })
assert.equal(tasksPushed.status, 200)
assert.match(JSON.parse(fetchCalls[1].init.body).content.text, /✅ 已完成任务/)
assert.match(JSON.parse(fetchCalls[1].init.body).content.text, /⬜ 发送摘要/)
const reviewPushed = await callSync('/push', { scope: 'review' })
assert.equal(reviewPushed.status, 200)
const reviewBody = JSON.parse(fetchCalls[2].init.body).content.text
assert.match(reviewBody, /今日复盘/)
assert.match(reviewBody, /今天哪件事最有进展/)
assert.match(reviewBody, /明天最先做哪一件/)

const lastSentAt = reviewPushed.payload.status.lastSentAt
fetchResponder = async () => { throw new Error(`network failed at ${webhookUrl}`) }
const failedPush = await callSync('/push', { scope: 'summary' })
assert.equal(failedPush.status, 400)
assert.match(failedPush.payload.error, /超时或网络不可用/)
assert.equal(failedPush.payload.error.includes(webhookUrl), false)
fetchResponder = async () => new Response('{}', { status: 500 })
const httpFailure = await callSync('/push', { scope: 'summary' })
assert.equal(httpFailure.status, 400)
assert.match(httpFailure.payload.error, /HTTP 500/)
assert.equal(httpFailure.payload.error.includes(webhookUrl), false)
fetchResponder = async () => new Response(JSON.stringify({ code: 19021, msg: webhookUrl }), { status: 200 })
const rejectedPush = await callSync('/push', { scope: 'summary' })
assert.equal(rejectedPush.status, 400)
assert.match(rejectedPush.payload.error, /拒绝/)
assert.equal(rejectedPush.payload.error.includes(webhookUrl), false)
assert.equal((await syncService.syncStatus()).lastSentAt, lastSentAt)
fetchResponder = async () => new Response(JSON.stringify({ code: 0 }), { status: 200 })

const reconfigured = await callSync('/configure', { webhookUrl: replacementWebhookUrl })
assert.equal(reconfigured.status, 200)
assert.equal(reconfigured.payload.status.credentialConfigured, true)
assert.equal(reconfigured.payload.status.enabled, false)
assert.equal(reconfigured.payload.status.authorized, false)
assert.equal(credentialRecord.payload.webhookUrl, replacementWebhookUrl)
assert.equal(JSON.stringify(syncService.exportBoard()).includes(replacementWebhookUrl), false)
await assert.rejects(() => syncService.toggleSync({ enabled: true }), /先配置凭据并明确授权/)
const deauthorized = await callSync('/authorize', { authorized: false })
assert.equal(deauthorized.payload.status.authorized, false)
assert.equal(deauthorized.payload.status.enabled, false)
assert.equal(deauthorized.payload.status.credentialConfigured, true)

const restoreWithSync = {
  ...syncService.exportBoard(),
  settings: {
    ...syncService.exportBoard().settings,
    sync: { feishu: { enabled: true, authorizedAt: '2026-11-27T01:00:00.000Z', lastSentAt, webhookUrl } },
  },
}
const restoredSync = await syncService.restoreBoard(restoreWithSync)
assert.equal(restoredSync.settings.sync.feishu.enabled, false)
assert.equal(restoredSync.settings.sync.feishu.authorizedAt, null)
assert.equal(restoredSync.settings.sync.feishu.lastSentAt, lastSentAt)
assert.equal(Object.hasOwn(restoredSync.settings.sync.feishu, 'webhookUrl'), false)
assert.equal(JSON.stringify(syncService.exportBoard()).includes(webhookUrl), false)

await callSync('/authorize', { authorized: true })
await callSync('/toggle', { enabled: true })
const revoked = await invoke(syncRoutes.get('/api/daily-tasks/sync/revoke'), request(undefined, 'POST'))
assert.equal(revoked.status, 200)
assert.deepEqual(revoked.payload.status, { provider: 'feishu', credentialConfigured: false, enabled: false, authorized: false, lastSentAt })
assert.equal(credentialRecord, undefined)
assert.equal(credentialCalls.some(([operation, key]) => operation === 'delete' && key === 'hungerg-daily-goals/feishu-webhook'), true)
const afterRevokePush = await callSync('/push', { scope: 'summary' })
assert.equal(afterRevokePush.status, 400)
assert.equal(fetchCalls.length, 6)

console.log('service=ok categories=ok ai-classification-removed=ok repeat-materialize=ok explicit-carryover=ok dismiss=ok history=ok insights=ok templates=ok journal=ok schedule=ok timetable=ok schedule-templates=ok plan-templates=ok appearance=ok export-restore=ok migration=ok body-limit=ok tool-schema=ok dueAt=ok reminders=ok settings=ok review-claim=ok feishu-sync=ok secret-boundary=ok')
