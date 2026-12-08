import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
const instrumented = `${source}\nexport { materializeRepeatsInPlace, initialBoard, makeTask, dateInShanghai, migrateBoardInPlace, inferCategory, normalizeInput, carryoverEligibleTasks, dueAtForDate, taskIdentity, toView }\n`
const moduleUrl = `data:text/javascript;base64,${Buffer.from(instrumented).toString('base64')}`
const { materializeRepeatsInPlace, initialBoard, makeTask, dateInShanghai, migrateBoardInPlace, inferCategory, normalizeInput, carryoverEligibleTasks, dueAtForDate, taskIdentity, toView } = await import(moduleUrl)

const now = '2026-11-26T08:00:00.000Z'
const input = (title, repeat = 'none') => ({
  title,
  notes: '',
  category: 'other',
  priority: 'normal',
  repeat,
})

const board = initialBoard()
board.lastActiveDate = '2026-11-25'
const unfinishedOnce = makeTask(input('unfinished once'), '2026-11-25', now)
unfinishedOnce.category = 'course'
const finishedOnce = makeTask(input('finished once'), '2026-11-25', now)
finishedOnce.completed = true
finishedOnce.completedAt = now
const finishedDaily = makeTask(input('finished daily', 'daily'), '2026-11-25', now)
finishedDaily.completed = true
finishedDaily.completedAt = now
const unfinishedWeekdays = makeTask(input('unfinished weekdays', 'weekdays'), '2026-11-25', now)
const finishedWeekdays = makeTask(input('finished weekdays', 'weekdays'), '2026-11-25', now)
finishedWeekdays.completed = true
finishedWeekdays.completedAt = now
const unfinishedDaily = makeTask(input('unfinished daily', 'daily'), '2026-11-25', now)
board.tasks.push(unfinishedOnce, finishedOnce, finishedDaily, unfinishedWeekdays, finishedWeekdays, unfinishedDaily)

assert.equal(materializeRepeatsInPlace(board, '2026-11-26', now), 4)
const today = board.tasks.filter((task) => task.date === '2026-11-26')
assert.equal(today.length, 4)
assert.equal(new Set(today.map((task) => task.seriesId)).size, 4)
assert.equal(today.every((task) => !task.completed && task.completedAt === null && task.carriedFrom === null), true)
assert.equal(today.some((task) => task.seriesId === unfinishedOnce.seriesId), false)
assert.equal(today.some((task) => task.seriesId === finishedOnce.seriesId), false)
assert.equal(today.find((task) => task.seriesId === finishedDaily.seriesId).category, 'other')
assert.equal(board.lastActiveDate, '2026-11-26')
assert.equal(materializeRepeatsInPlace(board, '2026-11-26', now), 0)
assert.equal(board.tasks.filter((task) => task.date === '2026-11-26').length, 4)

const candidates = carryoverEligibleTasks(board, '2026-11-26')
assert.deepEqual(candidates.map((task) => task.id), [unfinishedOnce.id])
assert.equal(candidates[0].repeat, 'none')
const recentWindow = initialBoard()
recentWindow.tasks.push(
  makeTask(input('yesterday'), '2026-11-25', now),
  makeTask(input('two days ago'), '2026-11-24', now),
  makeTask(input('three days ago'), '2026-11-23', now),
)
assert.deepEqual(carryoverEligibleTasks(recentWindow, '2026-11-26').map((task) => task.title), ['yesterday'])

const weekend = initialBoard()
weekend.lastActiveDate = '2026-11-27'
const weekdayTask = makeTask(input('weekday task', 'weekdays'), '2026-11-27', now)
weekend.tasks.push(weekdayTask)
assert.equal(materializeRepeatsInPlace(weekend, '2026-11-28', now), 0)
assert.equal(weekend.tasks.length, 1)
assert.equal(weekend.lastActiveDate, '2026-11-28')
assert.equal(materializeRepeatsInPlace(weekend, '2026-11-29', now), 0)
assert.equal(weekend.tasks.length, 1)
assert.equal(materializeRepeatsInPlace(weekend, '2026-11-30', now), 1)
assert.equal(weekend.tasks.filter((task) => task.date === '2026-11-30').length, 1)

const legacy = initialBoard()
delete legacy.templates
delete legacy.journal
delete legacy.carryoverDismissedDate
delete legacy.settings
legacy.tasks.push(
  { ...makeTask(input('life'), '2026-11-26', now), category: undefined, dueAt: undefined, notes: '🧹 生活 · 来自飞书今日 goals' },
  { ...makeTask(input('course'), '2026-11-26', now), category: undefined, dueAt: undefined, notes: '📚 大学课程 · 来自飞书今日 goals' },
  { ...makeTask(input('self'), '2026-11-26', now), category: undefined, dueAt: undefined, notes: '🧠 自主学习 · 来自飞书今日 goals' },
)
assert.equal(migrateBoardInPlace(legacy), true)
assert.deepEqual(legacy.tasks.map((task) => task.category), ['life', 'course', 'self'])
assert.equal(legacy.tasks.every((task) => task.notes === ''), true)
assert.equal(legacy.tasks.every((task) => task.dueAt === null), true)
assert.deepEqual(legacy.templates, [])
assert.deepEqual(legacy.journal, [])
assert.deepEqual(legacy.timetable, [])
assert.deepEqual(legacy.scheduleTemplates, [])
assert.deepEqual(legacy.planTemplates, [])
assert.equal(legacy.carryoverDismissedDate, null)
assert.deepEqual(legacy.settings, {
  appearance: 'light',
  reminders: { enabled: false, leadMinutes: 30 },
  dailyReview: { enabled: false, time: '21:30', lastPreviewDate: null },
  schedule: { mode: 'student', workStart: '09:00', workEnd: '18:00' },
  sync: { feishu: { enabled: false, authorizedAt: null, lastSentAt: null } },
})
assert.equal(migrateBoardInPlace(legacy), false)

legacy.templates.push({
  id: 'legacy-template', title: '旧模板', notes: '', category: 'other', categorySource: 'manual', categorySignature: '',
  priority: 'normal', repeat: 'none', sourceTaskId: null, createdAt: now, updatedAt: now,
})
assert.equal(migrateBoardInPlace(legacy), true)
assert.equal(legacy.templates[0].dueAt, null)
assert.equal(migrateBoardInPlace(legacy), false)

assert.equal(inferCategory({ title: '倒垃圾', notes: '' }), 'life')
assert.equal(inferCategory({ title: '课程报告完成', notes: '' }), 'course')
assert.equal(inferCategory({ title: 'Agent 实践', notes: '' }), 'self')
assert.equal(inferCategory({ title: '随便一件事', notes: '' }), 'other')
const sportsBoard = initialBoard()
const sportsCategoryId = inferCategory({ title: '游泳', notes: '' }, sportsBoard, now)
assert.equal(sportsBoard.customCategories[0].name, '运动健身')
assert.equal(sportsBoard.customCategories[0].autoManaged, true)
assert.equal(inferCategory({ title: '跳绳', notes: '' }, sportsBoard, now), sportsCategoryId)
assert.equal(sportsBoard.customCategories.length, 1)
const hobbyCategoryId = inferCategory({ title: '雕刻木头', notes: '' }, sportsBoard, now)
assert.equal(sportsBoard.customCategories.find((category) => category.id === hobbyCategoryId).name, '手工创作')
const sportsTask = makeTask(input('游泳'), '2026-11-27', now)
sportsTask.category = 'other'
sportsTask.categorySource = 'auto'
sportsTask.categorySignature = '游泳\u0000'
sportsBoard.tasks.push(sportsTask)
assert.equal(migrateBoardInPlace(sportsBoard, now), true)
assert.equal(sportsTask.category, sportsCategoryId)
assert.equal(migrateBoardInPlace(sportsBoard, now), false)
const autoInput = normalizeInput({ title: '概率论复习' })
assert.equal(autoInput.category, 'course')
assert.equal(autoInput.categorySource, 'auto')
const manualInput = normalizeInput({ title: '概率论复习', category: 'other' })
assert.equal(manualInput.category, 'other')
assert.equal(manualInput.categorySource, 'manual')

assert.equal(dateInShanghai(new Date('2026-11-25T16:30:00.000Z')), '2026-11-26')

const dueRepeat = initialBoard()
const dueSource = makeTask({ ...input('repeat with due time', 'daily'), dueAt: '2026-11-25T16:00:00.000Z' }, '2026-11-25', now)
dueRepeat.tasks.push(dueSource)
assert.equal(materializeRepeatsInPlace(dueRepeat, '2026-11-26', now), 1)
assert.equal(dueRepeat.tasks.find((task) => task.date === '2026-11-26').dueAt, '2026-11-26T00:00:00.000+08:00')
assert.equal(dueAtForDate(null, '2026-11-27'), null)
assert.equal(dueAtForDate('2026-11-26T00:00:00.000+08:00', '2026-11-27'), '2026-11-27T00:00:00.000+08:00')

const logicalBoard = initialBoard()
logicalBoard.lastActiveDate = '2026-11-28'
const olderDuplicate = makeTask(input('🗑️ 倒垃圾'), '2026-11-26', now)
olderDuplicate.category = 'life'
olderDuplicate.notes = '用户 11/27 清单新增；厨房垃圾'
const newerDuplicate = makeTask(input('倒垃圾'), '2026-11-27', now)
newerDuplicate.category = 'life'
newerDuplicate.notes = '厨房垃圾'
newerDuplicate.updatedAt = '2026-11-27T09:00:00.000+08:00'
const otherCategory = makeTask(input('倒垃圾'), '2026-11-27', now)
otherCategory.category = 'course'
const otherNotes = makeTask(input('倒垃圾'), '2026-11-27', now)
otherNotes.category = 'life'
otherNotes.notes = '卧室垃圾'
logicalBoard.tasks.push(olderDuplicate, newerDuplicate, otherCategory, otherNotes)
const logicalCandidates = carryoverEligibleTasks(logicalBoard, '2026-11-28')
assert.deepEqual(new Set(logicalCandidates.slice(0, 2).map((task) => task.id)), new Set([newerDuplicate.id, otherNotes.id]))
assert.equal(logicalCandidates[2].id, otherCategory.id)
assert.equal(taskIdentity(olderDuplicate), taskIdentity(newerDuplicate))
assert.notEqual(taskIdentity(newerDuplicate), taskIdentity(otherNotes))
assert.notEqual(taskIdentity(newerDuplicate), taskIdentity(otherCategory))

const todayDuplicateBoard = initialBoard()
todayDuplicateBoard.tasks.push(
  { ...makeTask(input('倒垃圾'), '2026-11-27', now), category: 'life' },
  { ...makeTask(input('倒垃圾'), '2026-11-28', now), category: 'life', completed: true },
)
assert.deepEqual(carryoverEligibleTasks(todayDuplicateBoard, '2026-11-28'), [])

const emojiBoard = initialBoard()
const emojiA = makeTask(input('🧹'), '2026-11-27', now)
const emojiB = makeTask(input('🧺'), '2026-11-27', now)
emojiBoard.tasks.push(emojiA, emojiB)
assert.equal(carryoverEligibleTasks(emojiBoard, '2026-11-28').length, 2)
assert.notEqual(taskIdentity(emojiA), taskIdentity(emojiB))

const groupedView = toView(logicalBoard, '2026-11-28', new Date('2026-11-28T00:00:00.000Z'))
assert.equal(groupedView.carryoverCandidates.length, 3)
assert.deepEqual(groupedView.carryoverGroups.map((group) => group.date), ['2026-11-27'])
assert.deepEqual(groupedView.carryoverGroups[0].categories.map((group) => group.category.id), ['life', 'course'])
assert.equal(groupedView.carryoverGroups[0].categories[0].tasks.length, 2)

const repeatCollision = initialBoard()
repeatCollision.tasks.push(
  { ...makeTask(input('晨跑', 'daily'), '2026-11-27', now), category: 'life' },
  { ...makeTask(input('晨跑'), '2026-11-28', now), category: 'life' },
)
assert.equal(materializeRepeatsInPlace(repeatCollision, '2026-11-28', now), 0)
assert.equal(repeatCollision.tasks.filter((task) => task.date === '2026-11-28').length, 1)

console.log('rollover=ok ordinary-not-carried=ok repeat=ok weekdays-skip-weekend=ok idempotent=ok migration=ok auto-classify=ok timezone=ok dueAt-shift=ok logical-dedup=ok grouped=ok emoji-safe=ok repeat-collision=ok')
