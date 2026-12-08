import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
const instrumented = `${source}\nexport { createService, initialBoard, toolDefinition, toView }\n`
const moduleUrl = `data:text/javascript;base64,${Buffer.from(instrumented).toString('base64')}`
const { createService, initialBoard, toolDefinition, toView } = await import(moduleUrl)

function createTable(seed = initialBoard()) {
  let state = structuredClone(seed)
  return {
    get() { return state },
    async put(_key, value) { state = structuredClone(value); return state },
    async update(_key, mutate) { state = mutate(structuredClone(state)); return state },
  }
}

const service = createService(createTable())
const goalAdded = await service.handleAction({ action: 'add', title: '整理错题', category: 'course' })
const goal = goalAdded.board.tasks[0]
const linked = await service.handleAction({ action: 'schedule_save', goalId: goal.id, start: '16:00', end: '17:00' })
assert.equal(linked.board.schedule[0].title, '整理错题')
assert.equal(linked.board.schedule[0].goalId, goal.id)
await assert.rejects(() => service.handleAction({ action: 'schedule_save', goalId: goal.id, start: '16:00', end: '17:00' }), /已经安排在同一时间/)
await assert.rejects(() => service.handleAction({ action: 'schedule_save', goalId: goal.id, start: '16:30', end: '17:00' }), /时间重叠/)
await service.handleAction({ action: 'set_completed', id: goal.id, completed: true })
await assert.rejects(() => service.handleAction({ action: 'schedule_save', goalId: goal.id, start: '18:00', end: '19:00' }), /已完成目标/)
const unlinked = await service.handleAction({ action: 'delete', id: goal.id })
assert.equal(unlinked.board.schedule[0].title, '整理错题')
assert.equal(unlinked.board.schedule[0].goalId, null)

const manualService = createService(createTable())
await assert.rejects(() => manualService.handleAction({ action: 'schedule_save', start: '16:30', end: '17:00' }), /日程标题/)
const manual = await manualService.handleAction({ action: 'schedule_save', start: '20:00', end: '21:00', title: '晚间阅读' })
await assert.rejects(() => manualService.handleAction({ action: 'schedule_save', start: '20:30', end: '21:30', title: '重叠日程' }), /时间重叠/)
await manualService.handleAction({ action: 'schedule_save', start: '22:00', end: '23:00', title: '第二项' })
const beforeMove = manualService.exportBoard()
await assert.rejects(() => manualService.handleAction({ action: 'schedule_save', id: manual.board.schedule[0].id, start: '22:30', end: '23:30', title: '晚间阅读' }), /时间重叠/)
assert.deepEqual(manualService.exportBoard(), beforeMove)

const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
const timestamp = `${today}T00:00:00.000Z`
const oldSchedule = Array.from({ length: 500 }, (_, index) => ({ id: `old-${index}`, date: '2020-01-01', start: '08:00', end: '09:00', title: `old ${index}`, notes: '', completed: false, goalId: null, createdAt: timestamp, updatedAt: timestamp }))
oldSchedule.push({ id: 'today-event', date: today, start: '10:00', end: '11:00', title: 'today', notes: '', completed: false, goalId: null, createdAt: timestamp, updatedAt: timestamp })
const priorityView = toView({ ...initialBoard(), schedule: oldSchedule }, today)
assert.equal(priorityView.schedule.length, 500)
assert.ok(priorityView.schedule.some((entry) => entry.id === 'today-event'))
assert.ok(priorityView.historyDates.includes(today))

const schema = toolDefinition(service)
assert.equal(schema.parameters.properties.action.enum.includes('ai_plan_preview'), false)
assert.equal(schema.parameters.properties.action.enum.includes('ai_plan_apply'), false)
assert.equal(schema.parameters.properties.request, undefined)
assert.equal(schema.parameters.properties.goals, undefined)
assert.equal(schema.parameters.properties.schedule, undefined)
assert.equal(schema.output.schema.properties.plan, undefined)
assert.ok(schema.parameters.properties.goalId)
assert.ok(schema.parameters.properties.start)
assert.ok(schema.parameters.properties.end)
await assert.rejects(() => service.handleAction({ action: 'ai_plan_preview', request: 'test' }), /不支持的操作/)
await assert.rejects(() => service.handleAction({ action: 'category_icon_preview', name: '竞赛准备' }), /不支持的操作/)

console.log('schedule-link=ok manual-conflict=ok edit-conflict=ok today-schedule-priority=ok completed-guard=ok unlink=ok local-tool-schema=ok ai-actions-removed=ok')
