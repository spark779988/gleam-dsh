import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const source = await readFile(new URL('../index.js', import.meta.url), 'utf8')
const instrumented = `${source}\nexport { initialBoard, inferCategory, createService, migrateBoardInPlace }\n`
const moduleUrl = `data:text/javascript;base64,${Buffer.from(instrumented).toString('base64')}`
const { initialBoard, inferCategory, createService, migrateBoardInPlace } = await import(moduleUrl)

function createTable(seed = initialBoard()) {
  let state = structuredClone(seed)
  return {
    get() { return state },
    async put(_key, value) { state = structuredClone(value); return state },
    async update(_key, mutate) { state = mutate(structuredClone(state)); return state },
  }
}

const now = '2026-11-29T00:00:00.000Z'
const board = initialBoard()
const beardCategory = inferCategory({ title: '剪胡子', notes: '' }, board, now)
const nailCategory = inferCategory({ title: '剪指甲', notes: '' }, board, now)
assert.equal(beardCategory, nailCategory)
const personalCare = board.customCategories.find((category) => category.id === beardCategory)
assert.equal(personalCare.name, '个人护理')
assert.equal(personalCare.icon, '🪒')
assert.equal(personalCare.autoManaged, true)
const sportsBoard = initialBoard()
const ballCategory = inferCategory({ title: '打球', notes: '' }, sportsBoard, now)
const danceCategory = inferCategory({ title: '练习舞蹈', notes: '' }, sportsBoard, now)
assert.equal(ballCategory, danceCategory)
assert.equal(sportsBoard.customCategories.find((category) => category.id === ballCategory).name, '运动健身')

const legacyBoard = initialBoard()
legacyBoard.customCategories = ['打球', '练习舞蹈', '剪胡子', '剪指甲'].map((name, index) => ({
  id: `custom_00000000-0000-4000-8000-${String(index).padStart(12, '0')}`,
  name, icon: '🗂️', tone: 'idle', custom: true, autoManaged: true, createdAt: now,
}))
assert.equal(migrateBoardInPlace(legacyBoard, now), true)
assert.deepEqual(legacyBoard.customCategories, [])
assert.deepEqual(new Set(legacyBoard.dismissedAutoCategories), new Set(['打球', '练习舞蹈', '剪胡子', '剪指甲']))
assert.equal(migrateBoardInPlace(legacyBoard, now), false)

const service = createService(createTable())
const added = await service.handleAction({ action: 'add', title: '剪胡子', category: 'auto' })
const task = added.board.tasks[0]
const categoryId = task.category
const updated = await service.handleAction({ action: 'update', id: task.id, title: '修理胡须', category: 'auto' })
assert.notEqual(updated.board.tasks[0].category, 'other')
assert.equal(updated.board.tasks[0].category, categoryId)
assert.equal(migrateBoardInPlace(service.exportBoard(), now), false)

const deletedCategory = await service.handleAction({ action: 'category_delete', categoryId, reassignTo: 'other' })
assert.equal(deletedCategory.board.categories.some((category) => category.id === categoryId), false)
assert.ok(deletedCategory.board.dismissedAutoCategories.includes('个人护理'))
const afterDelete = await service.handleAction({ action: 'add', title: '剪指甲', category: 'auto' })
assert.equal(afterDelete.board.tasks.find((item) => item.title === '剪指甲').category, 'other')
assert.equal(afterDelete.board.categories.some((category) => category.name === '个人护理'), false)

const pruneService = createService(createTable())
const sport = await pruneService.handleAction({ action: 'add', title: '游泳', category: 'auto' })
const sportTask = sport.board.tasks[0]
assert.ok(sport.board.categories.some((category) => category.id === sportTask.category))
const pruned = await pruneService.handleAction({ action: 'delete', id: sportTask.id })
assert.equal(pruned.board.categories.some((category) => category.id === sportTask.category), false)

const localIconService = createService(createTable())
for (const [name, icon] of [['竞赛准备', '🏆'], ['旅行准备', '🧳'], ['吃饭', '🍚'], ['喝水', '💧'], ['跳绳', '🪢'], ['看花', '🌸'], ['出去玩', '🎡'], ['完全未知的新领域', '✨']]) {
  const created = await localIconService.handleAction({ action: 'category_create', name })
  assert.equal(created.board.categories.find((category) => category.name === name).icon, icon)
}
const manualIconCreated = await localIconService.handleAction({ action: 'category_create', name: '手动图标', icon: '🎯' })
assert.equal(manualIconCreated.board.categories.find((category) => category.name === '手动图标').icon, '🎯')
await assert.rejects(() => localIconService.handleAction({ action: 'category_icon_preview', name: '竞赛准备' }), /不支持的操作/)

const staleBoard = initialBoard()
staleBoard.customCategories.push({ id: 'custom_11111111-1111-4111-8111-111111111111', name: '已删除分类', icon: '📁', tone: 'idle', custom: true, createdAt: now })
staleBoard.dismissedAutoCategories = ['已删除分类']
const staleView = await createService(createTable(staleBoard)).handleAction({ action: 'list' })
assert.equal(staleView.board.categories.some((category) => category.name === '已删除分类'), false)

const defaultIconBoard = initialBoard()
defaultIconBoard.customCategories.push({ id: 'custom_22222222-2222-4222-8222-222222222222', name: '竞赛准备', icon: '🏷️', tone: 'warn', custom: true, createdAt: now })
assert.equal(migrateBoardInPlace(defaultIconBoard, now), true)
assert.equal(defaultIconBoard.customCategories[0].icon, '🏆')
assert.equal(migrateBoardInPlace(defaultIconBoard, now), false)

console.log('dynamic-category=ok broad-reuse=ok legacy-cleanup=ok local-icon=ok default-icon-migrate=ok deleted-filter=ok tombstone=ok orphan-prune=ok auto-edit=ok')
