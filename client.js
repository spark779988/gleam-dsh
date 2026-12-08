window.__ModuleLoader__.load({
  id: 'hungerg-daily-goals',
  factory(require) {
    // 界面层：只通过本地 /api/daily-tasks 读写，不直接访问存储或模型。
    const React = require('react')
    let ReactDOM = null
    try { ReactDOM = require('react-dom') } catch {}
    const h = React.createElement
    const useLayoutEffect = React.useLayoutEffect || React.useEffect
    const NS = 'hungergDailyTasks'

    const zh = {
      'meta.title': '拾光',
      'meta.description': '拾起目标，点亮今天。目标、日程与复盘。',
      trigger: '拾光',
      open: '打开拾光',
      close: '关闭',
      remaining: '{count} 项待办',
      allDone: '今日任务已完成',
      cheerNext: '换一句',
      emptyTitle: '今天还没有任务',
      emptyHint: '先添加第一项，或直接对我说：“把……加入今日任务”。',
      addFirst: '添加第一项',
      quickAdd: '添加一项今日任务…',
      batchAdd: '批量添加',
      batchPlaceholder: '每行一个任务，例如：\n倒垃圾\n概率论复习\nAgent 实践',
      batchMode: '批量',
      singleMode: '单个',
      add: '添加',
      filterAll: '全部',
      filterOpen: '待办',
      filterDone: '已完成',
      progress: '完成进度',
      carried: '已顺延 {count} 项未完成任务',
      completedSummary: '已完成 {done}/{total}',
      edit: '编辑任务',
      newTask: '新建任务',
      title: '任务内容',
      titlePlaceholder: '例如：整理高数错题 30 分钟',
      notes: '备注',
      notesPlaceholder: '可选：补充要求、链接或完成标准',
      priority: '优先级',
      repeat: '重复',
      category: '分类',
      'category.auto': '自动分类',
      'category.life': '生活',
      'category.course': '大学课程',
      'category.self': '自主学习',
      'category.other': '其他',
      groupProgress: '{done}/{total} 已完成',
      collapse: '折叠分组',
      expand: '展开分组',
      'priority.high': '高',
      'priority.normal': '普通',
      'priority.low': '低',
      'repeat.none': '不重复',
      'repeat.daily': '每天',
      'repeat.weekdays': '工作日',
      save: '保存',
      cancel: '取消',
      delete: '删除',
      confirmDelete: '确认删除',
      deleteHint: '删除重复任务会同时移除它的整个重复系列。',
      loading: '正在读取今日任务…',
      loadFailed: '读取失败',
      retry: '重试',
      saved: '已保存',
      added: '已添加',
      completed: '已完成',
      reopened: '已恢复为待办',
      deleted: '已删除',
      noTasks: '这里暂时没有任务',
      untitledGoal: '未命名目标',
      today: '今天',
      assistantHint: '也可以直接让我把每天的任务写进这里。',
      manageCategories: '管理分类',
      categoryManager: '任务分类',
      categoryManagerHint: '固定分类用于自动识别；你可以继续创建自己的大类。',
      customCategory: '自定义',
      fixedCategory: '固定',
      noCustomCategories: '还没有自定义分类',
      categoryName: '分类名称',
      categoryNamePlaceholder: '例如：竞赛准备',
      categoryIcon: '图标',
      categoryIconAuto: '自动匹配',
      categoryIconHint: '根据分类名称在本地匹配图标，也可以手动修改。',
      categoryTone: '强调色',
      createCategory: '创建分类',
      updateCategory: '保存修改',
      editCategory: '编辑',
      deleteCategory: '删除分类',
      confirmDeleteCategory: '确认删除',
      categoryDeleteHint: '删除后，这个分类里的任务会移动到所选分类。',
      moveTasksTo: '任务移动到',
      categoryCreated: '分类已创建',
      categoryUpdated: '分类已更新',
      categoryDeleted: '分类已删除',
      toneBrand: '蓝',
      toneSuccess: '绿',
      toneWarn: '橙',
      toneIdle: '灰',
      toneError: '红',
      tabToday: '今日',
      dayGoals: '目标',
      daySchedule: '日程',
      scheduleTitle: '今日日程',
      scheduleHint: '从早到晚安排时间，完成一项就勾选一项。',
      scheduleEmpty: '还没有日程，点击“添加日程”开始安排。',
      scheduleAdd: '添加日程',
      scheduleEdit: '编辑日程',
      scheduleStart: '开始时间',
      scheduleEnd: '结束时间',
      scheduleQuickAdd: '添加 {time} 的日程',
      scheduleChooseGoal: '选择今日目标（自动填写）',
      scheduleGoalHint: '先选目标，再设置时长；也可以手动输入其他日程。',
      scheduleNoGoals: '今日没有待办目标，仍可手动添加日程。',
      scheduleGoalScheduled: '已安排',
      scheduleCompleted: '已完成 {done}/{total}',
      scheduleNoEnd: '开始',
      scheduleAgenda: '今日安排',
      scheduleNext: '下一项 {time} · {title}',
      scheduleNow: '定位现在',
      scheduleCurrent: '现在',
      scheduleDuration: '时长',
      scheduleDurationNone: '不设结束',
      scheduleConflict: '时间冲突：{message}',
      scheduleTime: '时间格式无效',
      timetableOverlap: '课表时间重叠',
      scheduleNoGoal: '不关联目标（普通日程）',
      scheduleShowEarly: '显示凌晨时段',
      scheduleHideEarly: '隐藏凌晨时段',
      scheduleUpNext: '接下来',
      scheduleInProgress: '正在进行',
      scheduleStartsIn: '{count} 分钟后开始',
      scheduleEndsIn: '约 {count} 分钟后结束',
      scheduleAllDone: '今日日程已全部完成',
      scheduleFilterEmpty: '没有符合筛选条件的日程',
      scheduleAdvanced: '更多选项',
      scheduleAdvancedHint: '关联目标与智能时长',
      scheduleSuggestEnd: '快速设置结束时间',
      scheduleClearTimetable: '清空课表',
      tabHistory: '历史',
      tabReview: '复盘',
      tabTemplates: '模板',
      energyStart: '新的开始，先完成一件小事',
      energyKeep: '保持节奏，你正在向前',
      energyHalf: '已经过半，继续保持',
      energyDone: '全部完成，今天很棒',
      carryoverTitle: '昨天有 {count} 项未完成',
      carryoverHint: '只汇总昨天未完成的任务；是否带到今天由你决定，不会自动顺延。',
      selectAll: '全选',
      carryoverSelected: '顺延选中 ({count})',
      carryoverAll: '全部顺延',
      skipToday: '今天不顺延',
      carriedCount: '已顺延 {count} 项',
      historyTitle: '历史记录',
      prevDay: '前一天',
      nextDay: '后一天',
      backToday: '回到今天',
      readOnly: '历史视图为只读',
      reviewTitle: '完成复盘',
      weekRate: '近 7 日完成率',
      streak: '连续完成天数',
      totalCompleted: '累计完成',
      bestDay: '最佳单日',
      last7Days: '最近 7 天',
      noStats: '完成任务后，这里会出现你的节奏',
      exportData: '导出数据',
      importData: '恢复数据',
      exportDone: '数据已导出',
      importConfirm: '恢复将覆盖当前任务、分类和模板，确认继续？',
      importDone: '数据已恢复',
      restoreHint: '导入会覆盖当前数据，建议先导出备份。',
      templatesTitle: '常用任务模板',
      templateEmpty: '还没有模板，可从今日任务保存',
      saveAsTemplate: '存为模板',
      applyTemplate: '应用到今天',
      deleteTemplate: '删除模板',
      templateSaved: '模板已保存',
      templateApplied: '模板已应用',
      templateDeleted: '模板已删除',
      templateApply: '应用',
      templateGoals: '目标模板',
      templateSchedule: '日程模板',
      templatePlans: '全日方案',
      templateGoalsHint: '单项目标模板，点“+ 应用”即加入今天；也可把今天的目标存成模板。',
      templateScheduleHint: '单项日程模板，可把今天的日程存成模板后重复套用。',
      plansHint: '把某一天的“目标 + 日程”整体存成方案，分工作日、周末、自定义三类，随时套用到新的一天。',
      scheduleTemplateEmpty: '还没有日程模板，可在今日日程中保存',
      planTemplateEmpty: '还没有全日方案，可把今天保存为工作日或周末模板',
      saveTodayPlan: '保存今日为方案',
      planName: '方案名称',
      planKind: '方案类型',
      planWorkday: '工作日',
      planWeekend: '周末',
      planCustom: '自定义',
      planGoalsCount: '{count} 个目标',
      planScheduleCount: '{count} 项日程',
      saveCurrentSchedule: '从今日日程保存',
      studentMode: '学生模式',
      workMode: '牛马模式',
      workTime: '工作时间',
      importTimetable: '导入课表',
      timetableImport: '导入课表',
      timetableHint: '每行：周几 开始-结束 课程名，例如：周一 08:00-09:40 高等数学',
      timetablePlaceholder: '周一 08:00-09:40 高等数学\n周三 14:00-15:40 概率论',
      arrangeGoal: '在此安排目标',
      freeTime: '空闲时间',
      freeSlotHint: '空闲时段可直接安排目标',
      beforeWork: '上班前',
      inWork: '工作时间',
      afterWork: '下班后',
      workBlock: '工作时段',
      classAt: '课堂',
      todayTasks: '今日任务',
      noHistory: '这一天没有任务',
      historyEmpty: '换一个日期看看，或回到今天继续。',
      selectedDate: '查看日期',
      completionRate: '完成率',
      tabSettings: '设置',
      dueAt: '到期时间',
      dueTime: '到期 {time}',
      noDue: '未设置到期时间',
      reminderTitle: '到期提醒',
      reminderHint: '给任务设置到期时间后，在到期前发送浏览器通知；需要 DSH 保持打开。',
      reminderLead: '提前提醒',
      minutes: '分钟',
      enableNotification: '允许浏览器通知',
      notificationGranted: '浏览器通知已允许',
      notificationDenied: '浏览器通知未授权',
      dailyReviewEnabled: '每日复盘提醒',
      reviewTime: '复盘时间',
      previewReview: '立即预览复盘',
      reviewPreview: '今日复盘',
      dailyReviewHint: '到设定时间发送完成情况、未完成项和三个复盘问题，帮助你留下有效复盘；不是只报一个数字。',
      reviewPrompt1: '今天哪件事最有进展？',
      reviewPrompt2: '哪件事卡住了，下一步是什么？',
      reviewPrompt3: '明天最先做哪一件？',
      reviewProgressLine: '已完成 {done}/{total}（{progress}%），还剩 {remaining} 项。',
      reviewDoneLine: '今天的进展：{items}',
      reviewEmptyDoneLine: '今天的进展：还没有已完成项，先挑最小的一件开始。',
      reviewRemainingLine: '仍未完成：{items}',
      reviewEmptyRemainingLine: '仍未完成：无',
      reviewInsightTitle: '今日复盘洞察',
      reviewInsightEmpty: '今天还没有任务记录。先写下一件最重要的小事，再回来看看进展。',
      reviewProgressTitle: '今天的进展',
      reviewProgressBody: '你完成了 {count} 项：{items}',
      reviewFocusTitle: '下一步建议',
      reviewFocusBody: '还有 {count} 项未完成，建议先处理：{items}',
      reviewStuckTitle: '反复出现的目标',
      reviewStuckBody: '这些目标在近 7 天记录了多次：{items}',
      reviewFocusOverdue: '已逾期',
      reviewFocusHigh: '高优先级',
      reviewFocusCarried: '顺延任务',
      reviewOpenList: '还未完成',
      reviewDoneList: '今日已完成',
      reviewCategoryTitle: '分类进展',
      reviewCategoryEmpty: '今天还没有分类任务数据',
      reviewCategoryStat: '{done}/{total} 完成',
      reviewArchiveTitle: '日志归档',
      reviewArchiveHint: '按日期倒序排列，每类最多显示最近 100 条',
      reviewArchiveEmpty: '还没有日志，点击“写一笔”开始记录。',
      reviewArchiveMore: '仅显示最近 100 条',
      settingsTitle: '设置与提醒',
      mobileSyncTitle: '移动同步',
      mobileSyncHint: '手机与电脑双向同步正在规划，当前版本未开放。飞书机器人只能单向推送，不是同步方案。',
      mobileSyncStatus: '规划中',
      syncTitle: '飞书机器人同步',
      syncHint: '默认关闭。先保存 Webhook，再单独授权，最后启用。',
      webhookUrl: '飞书 Webhook 地址',
      saveWebhook: '保存 Webhook',
      authorizeSync: '授权飞书同步',
      revokeSync: '撤销授权并删除密钥',
      enableSync: '启用同步',
      disableSync: '停用同步',
      pushSummary: '立即推送摘要',
      syncConfigured: 'Webhook 已保存',
      syncNotConfigured: '尚未保存 Webhook',
      syncAuthorized: '已授权',
      syncNotAuthorized: '未授权',
      syncEnabled: '同步已启用',
      syncDisabled: '同步已关闭',
      webhookSaved: 'Webhook 已安全保存',
      syncAuthorizedDone: '飞书同步已授权',
      syncRevoked: '飞书授权已撤销',
      syncPushed: '飞书摘要已推送',
      syncStep1: '1. 保存密钥',
      syncStep2: '2. 明确授权',
      syncStep3: '3. 启用推送',
      categoryManagement: '自定义分类',
      reviewSummaryTitle: '今日自动摘要',
      reviewAutoHint: '系统根据今天的完成情况自动整理；手写总结请用今日页顶部的“日 / 周记”。',
      reviewOpenToday: '去看今日任务',
      reviewMore: '还有 {count} 项',
      unfinishedTasks: '还未完成',
      noUnfinished: '今天没有未完成任务',
      templateSearch: '搜索模板 / 今日任务',
      templateSearchPlaceholder: '输入标题、备注或分类…',
      templateNoResults: '没有匹配的模板或今日任务',
      templateNoMatches: '没有匹配的模板',
      journalTitle: '日志',
      journalHint: '不用写很多，留下今天最真实的一句就好。',
      journalDaily: '今天',
      journalWeekly: '本周',
      journalMonthly: '本月',
      journalYearly: '今年',
      journalEdit: '写日志',
      journalPastDaily: '今天值得记住的事',
      journalPastWeekly: '上周回顾',
      journalPastMonthly: '上月回顾',
      journalPastYearly: '本年总结',
      journalReminderDaily: '给自己的提醒',
      journalReminderWeekly: '本周提醒',
      journalReminderMonthly: '本月提醒',
      journalReminderYearly: '明年提醒',
      journalNextDaily: '明天先做的一件事',
      journalNextWeekly: '本周重点',
      journalNextMonthly: '本月重点',
      journalNextYearly: '明年要求',
      journalEmpty: '从一句真实的记录开始，不用等到想清楚。',
      journalPeriod: '记录周期',
      journalYesterday: '昨天',
      journalToday: '今天',
      journalTomorrow: '明天',
      journalDate: '记录日期',
      journalPeriodHint: '周/月/年记录会自动归一到对应周期起点。',
      journalSaved: '日志已保存',
      journalDeleted: '日志已删除',
      appearanceTitle: '外观',
      appearanceHint: '选择面板的明暗风格；深色也保留晨光与暖色。',
      appearanceLight: '浅色',
      appearanceDark: '深色',
      reminderDue: '有 {count} 项任务即将到期',
      syncStatusError: '同步状态读取失败，请重试',
    }

    const en = {
      'meta.title': 'Gleam',
      'meta.description': 'Pick up your goals, light up today. Goals, schedule and review.',
      trigger: 'Gleam',
      open: 'Open Gleam',
      close: 'Close',
      remaining: '{count} remaining',
      allDone: 'All done for today',
      cheerNext: 'Another line',
      emptyTitle: 'No tasks for today yet',
      emptyHint: 'Add your first task, or tell me: “Add … to today’s tasks”.',
      addFirst: 'Add first task',
      quickAdd: 'Add a task for today…',
      batchAdd: 'Batch add',
      batchPlaceholder: 'One task per line, e.g.\nTake out trash\nReview probability\nAgent practice',
      batchMode: 'Batch',
      singleMode: 'Single',
      add: 'Add',
      filterAll: 'All',
      filterOpen: 'Open',
      filterDone: 'Done',
      progress: 'Progress',
      carried: 'Carried over {count} unfinished task(s)',
      completedSummary: '{done}/{total} completed',
      edit: 'Edit task',
      newTask: 'New task',
      title: 'Task',
      titlePlaceholder: 'e.g. Review math mistakes for 30 minutes',
      notes: 'Notes',
      notesPlaceholder: 'Optional: requirements, links, or definition of done',
      priority: 'Priority',
      repeat: 'Repeat',
      category: 'Category',
      'category.auto': 'Auto',
      'category.life': 'Life',
      'category.course': 'Courses',
      'category.self': 'Self-study',
      'category.other': 'Other',
      groupProgress: '{done}/{total} done',
      collapse: 'Collapse group',
      expand: 'Expand group',
      'priority.high': 'High',
      'priority.normal': 'Normal',
      'priority.low': 'Low',
      'repeat.none': 'Never',
      'repeat.daily': 'Daily',
      'repeat.weekdays': 'Weekdays',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      confirmDelete: 'Confirm delete',
      deleteHint: 'Deleting a repeating task also removes its whole repeat series.',
      loading: 'Loading today’s tasks…',
      loadFailed: 'Could not load tasks',
      retry: 'Retry',
      saved: 'Saved',
      added: 'Added',
      completed: 'Completed',
      reopened: 'Moved back to open',
      deleted: 'Deleted',
      noTasks: 'No tasks in this view',
      untitledGoal: 'Untitled goal',
      today: 'Today',
      assistantHint: 'You can also ask me to write your daily tasks here.',
      manageCategories: 'Manage categories',
      categoryManager: 'Task categories',
      categoryManagerHint: 'Fixed groups power auto-classification. You can also create your own groups.',
      customCategory: 'Custom',
      fixedCategory: 'Fixed',
      noCustomCategories: 'No custom categories yet',
      categoryName: 'Category name',
      categoryNamePlaceholder: 'e.g. Competition prep',
      categoryIcon: 'Icon',
      categoryIconAuto: 'Auto-match',
      categoryIconHint: 'Matched locally from the category name, or edit it manually.',
      categoryTone: 'Accent',
      createCategory: 'Create category',
      updateCategory: 'Save changes',
      editCategory: 'Edit',
      deleteCategory: 'Delete category',
      confirmDeleteCategory: 'Confirm delete',
      categoryDeleteHint: 'Tasks in this category will be moved to the selected category.',
      moveTasksTo: 'Move tasks to',
      categoryCreated: 'Category created',
      categoryUpdated: 'Category updated',
      categoryDeleted: 'Category deleted',
      toneBrand: 'Blue',
      toneSuccess: 'Green',
      toneWarn: 'Orange',
      toneIdle: 'Gray',
      toneError: 'Red',
      tabToday: 'Today',
      dayGoals: 'Goals',
      daySchedule: 'Schedule',
      scheduleTitle: 'Today’s schedule',
      scheduleHint: 'Plan your day from morning to night and check items off.',
      scheduleEmpty: 'No schedule yet. Choose “Add schedule” to begin.',
      scheduleAdd: 'Add schedule',
      scheduleEdit: 'Edit schedule',
      scheduleStart: 'Start time',
      scheduleEnd: 'End time',
      scheduleQuickAdd: 'Add at {time}',
      scheduleChooseGoal: 'Choose a today goal (fills the title)',
      scheduleGoalHint: 'Pick a goal first, then set its duration. You can still enter a custom event.',
      scheduleNoGoals: 'No open goals today. You can still add a custom event.',
      scheduleGoalScheduled: 'Scheduled',
      scheduleCompleted: '{done}/{total} completed',
      scheduleNoEnd: 'Starts',
      scheduleAgenda: 'Today’s agenda',
      scheduleNext: 'Next {time} · {title}',
      scheduleNow: 'Jump to now',
      scheduleCurrent: 'Now',
      scheduleDuration: 'Duration',
      scheduleDurationNone: 'No end time',
      scheduleConflict: 'Time conflict: {message}',
      scheduleTime: 'Invalid time format',
      timetableOverlap: 'Timetable overlap',
      scheduleNoGoal: 'No linked goal (regular event)',
      scheduleShowEarly: 'Show early hours',
      scheduleHideEarly: 'Hide early hours',
      scheduleUpNext: 'Up next',
      scheduleInProgress: 'In progress',
      scheduleStartsIn: 'Starts in {count} min',
      scheduleEndsIn: 'About {count} min left',
      scheduleAllDone: 'Today’s schedule is complete',
      scheduleFilterEmpty: 'No events match this filter',
      scheduleAdvanced: 'More options',
      scheduleAdvancedHint: 'Linked goal & smart duration',
      scheduleSuggestEnd: 'Quick end time',
      scheduleClearTimetable: 'Clear timetable',
      tabHistory: 'History',
      tabReview: 'Review',
      tabTemplates: 'Templates',
      energyStart: 'A fresh start—finish one small thing',
      energyKeep: 'Keep going, you are moving forward',
      energyHalf: 'Past halfway, keep the rhythm',
      energyDone: 'All done, today was great',
      carryoverTitle: '{count} unfinished task(s) from yesterday',
      carryoverHint: 'Only yesterday’s unfinished tasks are shown. You decide what to bring into today—nothing is carried automatically.',
      selectAll: 'Select all',
      carryoverSelected: 'Carry selected ({count})',
      carryoverAll: 'Carry all',
      skipToday: 'Not today',
      carriedCount: 'Carried {count} task(s)',
      historyTitle: 'History',
      prevDay: 'Previous day',
      nextDay: 'Next day',
      backToday: 'Back to today',
      readOnly: 'History is read-only',
      reviewTitle: 'Progress review',
      weekRate: '7-day completion',
      streak: 'Active day streak',
      totalCompleted: 'Total completed',
      bestDay: 'Best day',
      last7Days: 'Last 7 days',
      noStats: 'Your rhythm will appear after completing tasks',
      exportData: 'Export data',
      importData: 'Restore data',
      exportDone: 'Data exported',
      importConfirm: 'Restoring replaces current tasks, categories and templates. Continue?',
      importDone: 'Data restored',
      restoreHint: 'Import replaces current data. Export a backup first.',
      templatesTitle: 'Task templates',
      templateEmpty: 'No templates yet—save one from today',
      saveAsTemplate: 'Save as template',
      applyTemplate: 'Apply to today',
      deleteTemplate: 'Delete template',
      templateSaved: 'Template saved',
      templateApplied: 'Template applied',
      templateDeleted: 'Template deleted',
      templateApply: 'Apply',
      templateGoals: 'Goal templates',
      templateSchedule: 'Schedule templates',
      templatePlans: 'Day plans',
      templateGoalsHint: 'Single-goal templates. Tap + to use one today, or save a today goal as a template.',
      templateScheduleHint: 'Single-event templates. Save today’s events and reuse them later.',
      plansHint: 'Save a whole day (goals + schedule) as a plan, grouped by workday, weekend or custom.',
      scheduleTemplateEmpty: 'No schedule templates yet. Save one from today’s schedule.',
      planTemplateEmpty: 'No day plans yet. Save today as a workday or weekend plan.',
      saveTodayPlan: 'Save today as plan',
      planName: 'Plan name',
      planKind: 'Plan type',
      planWorkday: 'Workday',
      planWeekend: 'Weekend',
      planCustom: 'Custom',
      planGoalsCount: '{count} goals',
      planScheduleCount: '{count} schedule items',
      saveCurrentSchedule: 'Save from today',
      studentMode: 'Student',
      workMode: 'Work',
      workTime: 'Work hours',
      importTimetable: 'Import timetable',
      timetableImport: 'Import timetable',
      timetableHint: 'One per line: weekday start-end course, e.g. Mon 08:00-09:40 Math',
      timetablePlaceholder: 'Mon 08:00-09:40 Math\nWed 14:00-15:40 Probability',
      arrangeGoal: 'Add goal here',
      freeTime: 'Free time',
      freeSlotHint: 'Free slots you can plan goals into',
      beforeWork: 'Before work',
      inWork: 'Work time',
      afterWork: 'After work',
      workBlock: 'Work block',
      classAt: 'Class',
      todayTasks: 'Today tasks',
      noHistory: 'No tasks on this day',
      historyEmpty: 'Try another date, or return to today.',
      selectedDate: 'View date',
      completionRate: 'Completion',
      tabSettings: 'Settings',
      dueAt: 'Due time',
      dueTime: 'Due {time}',
      noDue: 'No due time',
      reminderTitle: 'Due reminders',
      reminderHint: 'Tasks with a due time can trigger a browser notification before they are due; DSH must stay open.',
      reminderLead: 'Remind me',
      minutes: 'minutes',
      enableNotification: 'Allow browser notifications',
      notificationGranted: 'Browser notifications allowed',
      notificationDenied: 'Browser notifications not allowed',
      dailyReviewEnabled: 'Daily review reminder',
      reviewTime: 'Review time',
      previewReview: 'Preview review now',
      reviewPreview: 'Today review',
      dailyReviewHint: 'At the chosen time, sends progress, unfinished items and three reflection questions—not just a number.',
      reviewPrompt1: 'What moved forward today?',
      reviewPrompt2: 'What got stuck, and what is the next step?',
      reviewPrompt3: 'What will you do first tomorrow?',
      reviewProgressLine: '{done}/{total} completed ({progress}%), {remaining} left.',
      reviewDoneLine: 'Today’s progress: {items}',
      reviewEmptyDoneLine: 'Today’s progress: nothing completed yet—start with the smallest item.',
      reviewRemainingLine: 'Still open: {items}',
      reviewEmptyRemainingLine: 'Still open: none',
      reviewInsightTitle: 'Today’s review insights',
      reviewInsightEmpty: 'No tasks recorded today. Write down one small priority and come back to see your progress.',
      reviewProgressTitle: 'What moved forward',
      reviewProgressBody: 'You completed {count}: {items}',
      reviewFocusTitle: 'Suggested next step',
      reviewFocusBody: '{count} still open. Start with: {items}',
      reviewStuckTitle: 'Recurring goals',
      reviewStuckBody: 'These goals appeared several times in the last 7 days: {items}',
      reviewFocusOverdue: 'Overdue',
      reviewFocusHigh: 'High priority',
      reviewFocusCarried: 'Carried over',
      reviewOpenList: 'Still open',
      reviewDoneList: 'Completed today',
      reviewCategoryTitle: 'Category progress',
      reviewCategoryEmpty: 'No category task data for today',
      reviewCategoryStat: '{done}/{total} done',
      reviewArchiveTitle: 'Journal archive',
      reviewArchiveHint: 'Newest first, up to 100 entries per scope',
      reviewArchiveEmpty: 'No journal entries yet. Tap “Write a note” to begin.',
      reviewArchiveMore: 'Showing the latest 100 entries',
      settingsTitle: 'Settings & reminders',
      mobileSyncTitle: 'Mobile sync',
      mobileSyncHint: 'Two-way phone and computer sync is planned and not available in this version. A Feishu bot only pushes messages one way.',
      mobileSyncStatus: 'Planned',
      syncTitle: 'Feishu bot sync',
      syncHint: 'Off by default. Save the webhook, authorize explicitly, then enable.',
      webhookUrl: 'Feishu webhook URL',
      saveWebhook: 'Save webhook',
      authorizeSync: 'Authorize Feishu sync',
      revokeSync: 'Revoke and delete secret',
      enableSync: 'Enable sync',
      disableSync: 'Disable sync',
      pushSummary: 'Push summary now',
      syncConfigured: 'Webhook saved',
      syncNotConfigured: 'No webhook saved',
      syncAuthorized: 'Authorized',
      syncNotAuthorized: 'Not authorized',
      syncEnabled: 'Sync enabled',
      syncDisabled: 'Sync disabled',
      webhookSaved: 'Webhook saved securely',
      syncAuthorizedDone: 'Feishu sync authorized',
      syncRevoked: 'Feishu authorization revoked',
      syncPushed: 'Feishu summary pushed',
      syncStep1: '1. Save secret',
      syncStep2: '2. Authorize',
      syncStep3: '3. Enable push',
      categoryManagement: 'Custom categories',
      reviewSummaryTitle: 'Today’s automatic summary',
      reviewAutoHint: 'Generated from today’s progress. Use the Day / Week note on the Today tab for your own reflections.',
      reviewOpenToday: 'Open today’s tasks',
      reviewMore: '{count} more',
      unfinishedTasks: 'Still open',
      noUnfinished: 'Nothing left today',
      templateSearch: 'Search templates / today',
      templateSearchPlaceholder: 'Title, notes, or category…',
      templateNoResults: 'No matching templates or tasks',
      templateNoMatches: 'No matching templates',
      journalTitle: 'Journal',
      journalHint: 'No need to write much—one honest line is enough.',
      journalDaily: 'Today',
      journalWeekly: 'This week',
      journalMonthly: 'This month',
      journalYearly: 'This year',
      journalEdit: 'Write',
      journalPastDaily: 'Worth remembering today',
      journalPastWeekly: 'Last week in review',
      journalPastMonthly: 'Last month in review',
      journalPastYearly: 'This year’s reflection',
      journalReminderDaily: 'A reminder to myself',
      journalReminderWeekly: 'This week’s reminder',
      journalReminderMonthly: 'This month’s reminder',
      journalReminderYearly: 'Reminder for next year',
      journalNextDaily: 'One thing for tomorrow',
      journalNextWeekly: 'This week’s focus',
      journalNextMonthly: 'This month’s focus',
      journalNextYearly: 'For next year',
      journalEmpty: 'Start with one honest line—you do not need to have it figured out.',
      journalPeriod: 'Period',
      journalYesterday: 'Yesterday',
      journalToday: 'Today',
      journalTomorrow: 'Tomorrow',
      journalDate: 'Note date',
      journalPeriodHint: 'Weekly and monthly notes are filed under the current week or month.',
      journalSaved: 'Journal saved',
      journalDeleted: 'Journal deleted',
      appearanceTitle: 'Appearance',
      appearanceHint: 'Choose the panel mood. Dark mode keeps warm morning accents.',
      appearanceLight: 'Light',
      appearanceDark: 'Dark',
      reminderDue: '{count} task(s) due soon',
      syncStatusError: 'Could not read sync status. Please retry.',
    }

    const CSS = `
.hg-daily-trigger{position:relative;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:34px;height:34px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-brand-primary);font:inherit;cursor:pointer;flex:none;transition:background-color .15s ease,border-color .15s ease,transform .15s ease}
.hg-daily-trigger:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1));border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l1))}
.hg-daily-trigger:active{transform:scale(.96)}
.hg-daily-trigger:focus-visible,.hg-daily-icon-button:focus-visible,.hg-daily-check:focus-visible,.hg-daily-button:focus-visible,.hg-daily-chip:focus-visible,.hg-daily-filter:focus-visible,.hg-daily-group-header:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.hg-daily-trigger-icon{display:inline-flex;align-items:center;justify-content:center}
.hg-daily-badge{position:absolute;top:-5px;right:-5px;display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 4px;border:2px solid var(--dsw-alias-bg-overlay);border-radius:999px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-overlay);font-size:9px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}
.hg-daily-badge[data-zero="true"]{display:none}
.hg-daily-layer{position:fixed;inset:0;z-index:1200;display:flex;justify-content:flex-end;pointer-events:none}
.hg-daily-scrim{position:absolute;inset:0;border:0;background:color-mix(in srgb,var(--dsw-alias-bg-base) 46%,transparent);backdrop-filter:blur(2px);pointer-events:auto;animation:hg-daily-fade .16s ease-out}
.hg-daily-panel{position:relative;display:flex;flex-direction:column;box-sizing:border-box;width:min(460px,calc(100vw - 24px));height:calc(100vh - 24px);margin:12px;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);border-radius:22px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);box-shadow:0 24px 80px color-mix(in srgb,var(--dsw-alias-bg-base) 38%,transparent);pointer-events:auto;animation:hg-daily-slide .2s ease-out}
.hg-daily-panel:focus{outline:none}
.hg-daily-header{position:relative;display:flex;align-items:center;gap:12px;padding:18px 18px 15px;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,var(--dsw-alias-border-l1));background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 17%,var(--dsw-alias-bg-overlay)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,var(--dsw-alias-bg-overlay)));overflow:hidden;flex:none}
.hg-daily-header:after{content:"";position:absolute;width:140px;height:140px;right:-68px;top:-92px;border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);pointer-events:none}
.hg-daily-heading-icon{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,var(--dsw-alias-brand-primary),color-mix(in srgb,var(--dsw-alias-brand-primary) 62%,var(--dsw-alias-state-success-primary)));color:var(--dsw-alias-bg-overlay);box-shadow:0 8px 22px color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);flex:none}
.hg-daily-brand-host{background:transparent!important;box-shadow:none!important}.hg-daily-brand-host .hg-daily-brand-mark{filter:drop-shadow(0 7px 14px rgba(255,138,91,.24))}
.hg-daily-heading{position:relative;z-index:1;min-width:0;flex:1}
.hg-daily-title{margin:0;font-size:20px;font-weight:780;line-height:1.2;letter-spacing:.2px;white-space:nowrap}
.hg-daily-date{margin-top:5px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hg-daily-header-actions{position:relative;z-index:1;display:flex;align-items:center;gap:4px;flex:none}
.hg-daily-icon-button{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:30px;height:30px;padding:0;border:0;border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none;transition:background-color .12s ease,color .12s ease}
.hg-daily-icon-button:hover{background:color-mix(in srgb,var(--dsw-alias-label-secondary) 10%,transparent);color:var(--dsw-alias-label-primary)}
.hg-daily-icon-button:disabled{opacity:.45;cursor:default}
.hg-daily-summary{display:flex;align-items:center;gap:14px;margin:14px 16px 0;padding:14px;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 20%,var(--dsw-alias-border-l1));border-radius:17px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 5%,var(--dsw-alias-bg-layer-1)));flex:none}
.hg-daily-ring{position:relative;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:conic-gradient(var(--dsw-alias-brand-primary) var(--hg-progress),color-mix(in srgb,var(--dsw-alias-label-secondary) 13%,transparent) 0);flex:none}
.hg-daily-ring:before{content:"";position:absolute;inset:6px;border-radius:50%;background:var(--dsw-alias-bg-layer-1)}
.hg-daily-ring-value{position:relative;z-index:1;font-size:16px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums}
.hg-daily-summary-copy{min-width:0;flex:1}
.hg-daily-summary-main{font-size:14px;font-weight:700;line-height:1.35}
.hg-daily-summary-sub{margin-top:5px;color:var(--dsw-alias-label-secondary);font-size:12px;line-height:1.35}
.hg-daily-summary-tag{align-self:flex-start;padding:4px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-brand-primary);font-size:10px;font-weight:750;white-space:nowrap}
.hg-daily-carried{display:flex;align-items:center;gap:7px;margin:10px 16px 0;padding:8px 10px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warn-primary) 20%,var(--dsw-alias-border-l1));border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-warn-primary);font-size:11px;line-height:1.4;flex:none}
.hg-daily-composer{margin:12px 16px 0;padding:11px;border:1px solid var(--dsw-alias-border-l1);border-radius:15px;background:var(--dsw-alias-bg-layer-1);flex:none}
.hg-daily-composer-row{display:flex;align-items:center;gap:8px;min-width:0}
.hg-daily-composer-row>.hg-daily-input{flex:1 1 0;width:auto;min-width:0}
.hg-daily-composer-row>.hg-daily-add-button{flex:none}
.hg-daily-input{box-sizing:border-box;width:100%;min-width:0;height:40px;padding:0 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:1.4}
.hg-daily-batch-input{height:auto;min-height:92px;padding:10px 12px;resize:vertical;line-height:1.5}
.hg-daily-input::placeholder,.hg-daily-textarea::placeholder{color:var(--dsw-alias-label-secondary)}
.hg-daily-input:focus,.hg-daily-textarea:focus,.hg-daily-select:focus{outline:none;border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.hg-daily-add-button{display:inline-flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;height:40px;padding:0 14px;border:0;border-radius:11px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-overlay);font:inherit;font-size:12px;font-weight:750;cursor:pointer;flex:none;transition:filter .12s ease,transform .12s ease}
.hg-daily-add-button:hover{filter:brightness(1.06)}
.hg-daily-add-button:active{transform:scale(.98)}
.hg-daily-add-button:disabled{opacity:.45;cursor:default}
.hg-daily-composer-tools{display:flex;align-items:center;gap:8px;margin-top:9px;min-width:0}
.hg-daily-picker{position:relative;flex:1 1 0;min-width:0}
.hg-daily-picker-button{display:flex;align-items:center;gap:6px;box-sizing:border-box;width:100%;height:30px;padding:0 8px;overflow:hidden;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;font-size:10px;cursor:pointer;transition:border-color .12s ease,box-shadow .12s ease}
.hg-daily-picker-button:hover{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,var(--dsw-alias-border-l1))}
.hg-daily-picker-button[aria-expanded="true"]{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent)}
.hg-daily-picker-button:disabled{opacity:.6;cursor:default}
.hg-daily-picker-icon{flex:none;font-size:13px;line-height:1}
.hg-daily-picker-label{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left;font-weight:700}
.hg-daily-picker-caret{display:inline-flex;flex:none;color:var(--dsw-alias-label-secondary);transition:transform .15s ease}
.hg-daily-picker-button[aria-expanded="true"] .hg-daily-picker-caret{transform:rotate(180deg)}
.hg-daily-picker-menu{position:absolute;top:calc(100% + 6px);left:0;right:0;z-index:30;display:flex;flex-direction:column;gap:2px;max-height:240px;overflow:auto;padding:5px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-overlay);box-shadow:0 14px 34px color-mix(in srgb,var(--dsw-alias-bg-base) 26%,transparent)}
.hg-daily-picker-option{display:flex;align-items:center;gap:7px;width:100%;padding:7px 8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:11px;text-align:left;cursor:pointer}
.hg-daily-picker-option:hover{background:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 10%,var(--dsw-alias-bg-overlay))}
.hg-daily-picker-option[aria-selected="true"]{background:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 14%,var(--dsw-alias-bg-overlay));color:var(--hg-category-color,var(--dsw-alias-brand-primary));font-weight:750}
.hg-daily-picker-option-icon{width:18px;flex:none;text-align:center;font-size:12px}
.hg-daily-picker-option-name{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hg-daily-picker-check{display:inline-flex;flex:none}
.hg-daily-picker-manage{display:flex;align-items:center;gap:5px;margin-top:3px;padding:8px;border:0;border-top:1px dashed var(--dsw-alias-border-l1);border-radius:0 0 8px 8px;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;font-size:10px;font-weight:750;cursor:pointer}
.hg-daily-picker-manage:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent)}
.hg-daily-manage-button{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;flex:none;border:1px dashed var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);cursor:pointer;transition:border-color .12s ease,background-color .12s ease,color .12s ease}
.hg-daily-manage-button:hover{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-overlay));color:var(--dsw-alias-brand-primary)}
.hg-daily-chip{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 9px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:650;line-height:1;cursor:pointer;transition:border-color .12s ease,background-color .12s ease,color .12s ease}
.hg-daily-chip:hover{border-color:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 40%,var(--dsw-alias-border-l1));color:var(--dsw-alias-label-primary)}
.hg-daily-chip[aria-pressed="true"]{border-color:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 55%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 12%,var(--dsw-alias-bg-overlay));color:var(--hg-category-color,var(--dsw-alias-brand-primary))}
.hg-daily-chip-glyph{font-size:13px;line-height:1}
.hg-daily-toolbar{display:flex;align-items:center;gap:8px;margin:12px 16px 0;flex:none}
.hg-daily-filters{display:flex;align-items:center;gap:2px;min-width:0;flex:1;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1)}
.hg-daily-filter{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:0;height:28px;padding:0 8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:650;cursor:pointer;flex:1}
.hg-daily-filter:hover{color:var(--dsw-alias-label-primary)}
.hg-daily-filter[aria-pressed="true"]{background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-brand-primary);box-shadow:0 1px 5px color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent)}
.hg-daily-filter-count{font-size:10px;font-variant-numeric:tabular-nums;opacity:.75}
.hg-daily-batch-toggle{height:34px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:650;cursor:pointer;flex:none}
.hg-daily-batch-toggle[aria-pressed="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary)}
.hg-daily-notice,.hg-daily-error{margin:10px 16px 0;padding:8px 10px;border-radius:10px;font-size:11px;line-height:1.45;flex:none}
.hg-daily-notice{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-success-primary)}
.hg-daily-error{display:flex;align-items:center;justify-content:space-between;gap:10px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-error-primary)}
.hg-daily-retry{padding:0;border:0;background:transparent;color:inherit;font:inherit;font-weight:750;text-decoration:underline;cursor:pointer}
.hg-daily-list{min-height:0;flex:1;overflow-y:auto;padding:12px 16px 16px;overscroll-behavior:contain;scrollbar-gutter:stable}
.hg-daily-group{margin-bottom:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:15px;background:var(--dsw-alias-bg-layer-1);overflow:hidden;--hg-category-color:var(--dsw-alias-brand-primary)}
.hg-daily-group-header{display:flex;align-items:center;gap:9px;width:100%;padding:11px 12px;border:0;border-bottom:1px solid transparent;background:color-mix(in srgb,var(--hg-category-color) 6%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}
.hg-daily-group-header[aria-expanded="false"]{border-bottom-color:transparent}
.hg-daily-group-header[aria-expanded="true"]{border-bottom-color:var(--dsw-alias-border-l1)}
.hg-daily-group-icon{display:inline-flex;align-items:center;justify-content:center;width:29px;height:29px;border-radius:10px;background:color-mix(in srgb,var(--hg-category-color) 13%,transparent);font-size:15px;flex:none}
.hg-daily-group-title{font-size:12px;font-weight:750;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hg-daily-group-count{margin-left:auto;color:var(--dsw-alias-label-secondary);font-size:10px;font-variant-numeric:tabular-nums;white-space:nowrap}
.hg-daily-group-track{width:52px;height:4px;overflow:hidden;border-radius:999px;background:color-mix(in srgb,var(--hg-category-color) 13%,transparent);flex:none}
.hg-daily-group-fill{height:100%;border-radius:inherit;background:var(--hg-category-color);transition:width .2s ease}
.hg-daily-group-chevron{display:inline-flex;color:var(--dsw-alias-label-secondary);transition:transform .15s ease;flex:none}
.hg-daily-group-header[aria-expanded="false"] .hg-daily-group-chevron{transform:rotate(-90deg)}
.hg-daily-group-tasks{padding:0 11px}
.hg-daily-row{display:flex;align-items:flex-start;gap:9px;padding:11px 0;border-bottom:1px solid var(--dsw-alias-border-l1)}
.hg-daily-row:last-child{border-bottom:0}
.hg-daily-row[data-completed="true"]{opacity:.62}
.hg-daily-check{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:22px;height:22px;margin-top:2px;padding:0;border:1.5px solid color-mix(in srgb,var(--dsw-alias-label-secondary) 45%,transparent);border-radius:50%;background:var(--dsw-alias-bg-overlay);color:transparent;cursor:pointer;flex:none;transition:border-color .12s ease,background-color .12s ease,color .12s ease}
.hg-daily-check:hover{border-color:var(--hg-category-color,var(--dsw-alias-brand-primary))}
.hg-daily-row[data-completed="true"] .hg-daily-check{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 50%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent);color:var(--dsw-alias-state-success-primary)}
.hg-daily-check:disabled{opacity:.45;cursor:default}
.hg-daily-task-main{min-width:0;flex:1}
.hg-daily-task-title{display:block;max-width:100%;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;font-weight:650;line-height:1.45;text-align:left;cursor:pointer;overflow-wrap:anywhere}
.hg-daily-row[data-completed="true"] .hg-daily-task-title{color:var(--dsw-alias-label-secondary);text-decoration:line-through}
.hg-daily-task-notes{margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.45;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hg-daily-task-meta{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:6px}
.hg-daily-priority,.hg-daily-repeat{display:inline-flex;align-items:center;gap:4px;height:18px;padding:0 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 8%,transparent);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1}
.hg-daily-priority-dot{width:5px;height:5px;border-radius:50%;background:currentColor}
.hg-daily-priority[data-priority="high"]{color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.hg-daily-priority[data-priority="low"]{color:var(--dsw-alias-state-idle-primary)}
.hg-daily-actions{display:flex;align-items:center;gap:1px;flex:none;opacity:.55;transition:opacity .12s ease}
.hg-daily-row:hover .hg-daily-actions,.hg-daily-row:focus-within .hg-daily-actions{opacity:1}
.hg-daily-actions .hg-daily-icon-button{width:26px;height:26px}
.hg-daily-delete-confirm{display:flex;align-items:center;gap:4px;flex:none}
.hg-daily-confirm-button{height:26px;padding:0 7px;border:0;border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent);color:var(--dsw-alias-state-error-primary);font:inherit;font-size:10px;font-weight:750;cursor:pointer}
.hg-daily-cancel-button{height:26px;padding:0 6px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;cursor:pointer}
.hg-daily-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:250px;padding:28px 22px;text-align:center;color:var(--dsw-alias-label-secondary)}
.hg-daily-empty-icon{display:grid;place-items:center;width:58px;height:58px;margin-bottom:14px;border-radius:19px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent),color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent));color:var(--dsw-alias-brand-primary)}
.hg-daily-empty-title{margin:0;color:var(--dsw-alias-label-primary);font-size:15px;font-weight:750}
.hg-daily-empty-hint{margin:8px 0 0;max-width:300px;font-size:12px;line-height:1.6}
.hg-daily-empty .hg-daily-button{margin-top:16px}
.hg-daily-spinner{width:24px;height:24px;margin-bottom:12px;border:2px solid color-mix(in srgb,var(--dsw-alias-label-secondary) 16%,transparent);border-top-color:var(--dsw-alias-brand-primary);border-radius:50%;animation:hg-daily-spin .8s linear infinite}
.hg-daily-footer{padding:10px 16px 12px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.5;text-align:center;flex:none}
.hg-daily-editor-backdrop{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;padding:16px;background:color-mix(in srgb,var(--dsw-alias-bg-base) 55%,transparent);backdrop-filter:blur(2px)}
.hg-daily-editor,.hg-daily-category-manager{box-sizing:border-box;width:100%;max-height:100%;overflow:auto;padding:17px;border:1px solid var(--dsw-alias-border-l2);border-radius:18px;background:var(--dsw-alias-bg-overlay);box-shadow:0 18px 55px color-mix(in srgb,var(--dsw-alias-bg-base) 28%,transparent)}
.hg-daily-editor-title{margin:0 0 14px;font-size:16px;font-weight:780}
.hg-daily-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
.hg-daily-label{color:var(--dsw-alias-label-secondary);font-size:11px;font-weight:700}
.hg-daily-textarea{box-sizing:border-box;width:100%;min-height:82px;padding:10px 12px;resize:vertical;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;line-height:1.5}
.hg-daily-field-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.hg-daily-field-wide{grid-column:1/-1}
.hg-daily-select{box-sizing:border-box;width:100%;height:38px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
.hg-daily-select option{background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary)}
.hg-daily-editor-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;margin-top:16px}
.hg-daily-button{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 13px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.hg-daily-button:hover{background:var(--dsw-alias-bg-layer-2)}
.hg-daily-button:disabled{opacity:.45;cursor:default}
.hg-daily-button[data-kind="primary"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-overlay)}
.hg-daily-button[data-kind="danger"]{margin-right:auto;border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 30%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-state-error-primary)}
.hg-daily-delete-hint{margin:8px 0 0;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.45}
.hg-daily-manager-hint{margin:-6px 0 14px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.55}
.hg-daily-fixed-list{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
.hg-daily-fixed-item{display:inline-flex;align-items:center;gap:5px;height:27px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font-size:10px}
.hg-daily-custom-list{display:flex;flex-direction:column;gap:7px;margin:0 0 15px}
.hg-daily-custom-row{display:flex;align-items:center;gap:9px;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.hg-daily-custom-glyph{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 12%,transparent);font-size:14px;flex:none}
.hg-daily-custom-name{min-width:0;flex:1;font-size:12px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hg-daily-manager-form{padding-top:14px;border-top:1px solid var(--dsw-alias-border-l1)}
.hg-daily-manager-form-title{margin:0 0 12px;font-size:13px;font-weight:750}
.hg-daily-tone-row{display:flex;flex-wrap:wrap;gap:6px}
.hg-daily-tone{display:inline-flex;align-items:center;gap:5px;height:27px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);font:inherit;font-size:10px;cursor:pointer}
.hg-daily-tone[aria-pressed="true"]{border-color:var(--hg-category-color);color:var(--hg-category-color);background:color-mix(in srgb,var(--hg-category-color) 10%,var(--dsw-alias-bg-overlay))}
.hg-daily-tone-dot{width:8px;height:8px;border-radius:50%;background:var(--hg-category-color)}
.hg-daily-manager-empty{padding:12px;border:1px dashed var(--dsw-alias-border-l1);border-radius:12px;color:var(--dsw-alias-label-secondary);font-size:11px;text-align:center}
.hg-daily-energy{display:flex;align-items:center;gap:8px;margin:10px 16px 0;padding:9px 11px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 22%,var(--dsw-alias-border-l1));border-radius:12px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-1)));color:var(--dsw-alias-state-success-primary);font-size:11px;font-weight:700;line-height:1.4;flex:none}
.hg-daily-energy-icon{display:grid;place-items:center;width:24px;height:24px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent);font-size:14px;flex:none}
.hg-daily-tabs{display:flex;align-items:center;gap:3px;margin:10px 16px 0;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);flex:none}
.hg-daily-tab{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-width:0;height:30px;padding:0 8px;border:0;border-radius:9px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11px;font-weight:700;cursor:pointer;flex:1}
.hg-daily-tab:hover{color:var(--dsw-alias-label-primary)}
.hg-daily-tab[aria-selected="true"]{background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,var(--dsw-alias-bg-overlay)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,var(--dsw-alias-bg-overlay)));color:var(--dsw-alias-brand-primary);box-shadow:0 1px 6px color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.hg-daily-view{min-height:0;flex:1;overflow-y:auto;padding:12px 16px 16px;overscroll-behavior:contain;scrollbar-gutter:stable}
.hg-daily-carryover{position:relative;margin-bottom:12px;padding:13px;overflow:hidden;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 28%,var(--dsw-alias-border-l1));border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,var(--dsw-alias-bg-layer-1)))}
.hg-daily-carryover:after{content:"";position:absolute;width:110px;height:110px;right:-52px;top:-62px;border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);pointer-events:none}
.hg-daily-carryover-head{position:relative;z-index:1;display:flex;align-items:flex-start;gap:9px}
.hg-daily-carryover-icon{display:grid;place-items:center;width:32px;height:32px;border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent);color:var(--dsw-alias-brand-primary);flex:none}
.hg-daily-carryover-title{font-size:13px;font-weight:800;line-height:1.35}
.hg-daily-carryover-hint{margin-top:3px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.45}
.hg-daily-carryover-list{position:relative;z-index:1;display:flex;flex-direction:column;gap:10px;max-height:360px;margin:11px 0 0;overflow:auto;padding-right:2px}
.hg-daily-carryover-date-group{display:flex;flex-direction:column;gap:6px}
.hg-daily-carryover-date-head{display:flex;align-items:center;gap:7px;color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:800;line-height:1.4}
.hg-daily-carryover-date-head:after{content:"";height:1px;flex:1;background:var(--dsw-alias-border-l1)}
.hg-daily-carryover-category{display:flex;flex-direction:column;gap:4px;--hg-category-color:var(--dsw-alias-brand-primary)}
.hg-daily-carryover-category-head{display:flex;align-items:center;gap:6px;padding:2px 2px 0;color:var(--hg-category-color);font-size:10px;font-weight:750}
.hg-daily-carryover-category-count{color:var(--dsw-alias-label-secondary);font-size:9px;font-weight:650}
.hg-daily-carryover-item{display:flex;align-items:center;gap:8px;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);cursor:pointer}
.hg-daily-carryover-item:hover{border-color:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 38%,var(--dsw-alias-border-l1))}
.hg-daily-carryover-item input{accent-color:var(--dsw-alias-brand-primary)}
.hg-daily-carryover-name{min-width:0;flex:1;font-size:11px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hg-daily-carryover-date{color:var(--dsw-alias-label-secondary);font-size:10px;white-space:nowrap}
.hg-daily-carryover-actions{position:relative;z-index:1;display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:11px}
.hg-daily-carryover-actions .hg-daily-button{height:30px;padding:0 10px;font-size:10px}
.hg-daily-link-button{margin-left:auto;padding:0;border:0;background:transparent;color:var(--dsw-alias-brand-primary);font:inherit;font-size:10px;font-weight:750;cursor:pointer}
.hg-daily-history-nav{display:flex;align-items:center;gap:7px;margin-bottom:12px;padding:9px;border:1px solid var(--dsw-alias-border-l1);border-radius:13px;background:var(--dsw-alias-bg-layer-1)}
.hg-daily-date-input{box-sizing:border-box;min-width:0;height:32px;flex:1;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;font-size:11px}
.hg-daily-readonly{margin-bottom:10px;color:var(--dsw-alias-label-secondary);font-size:10px;text-align:center}
.hg-daily-row[data-readonly="true"]{cursor:default}
.hg-daily-row[data-readonly="true"] .hg-daily-check{opacity:.55;cursor:default}
.hg-daily-row[data-readonly="true"] .hg-daily-task-title{cursor:default}
.hg-daily-section-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:11px}.hg-daily-section-head .hg-daily-section-title{margin-bottom:0}.hg-daily-section-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-brand-primary);flex:none}
.hg-daily-review-insight{position:relative;margin-bottom:12px;padding:16px;overflow:hidden;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 28%,var(--dsw-alias-border-l1));border-radius:18px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,var(--dsw-alias-bg-layer-1)));box-shadow:0 10px 26px color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}
.hg-daily-review-insight:after{content:"";position:absolute;width:120px;height:120px;right:-58px;top:-70px;border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);pointer-events:none}.hg-daily-review-insight-head{position:relative;z-index:1;display:flex;align-items:flex-start;gap:10px}.hg-daily-review-insight-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;background:linear-gradient(145deg,#ffcf70,#ff8a5b);color:#fff;box-shadow:0 6px 15px rgba(255,138,91,.24);flex:none}.hg-daily-review-insight-heading{min-width:0;flex:1}.hg-daily-review-insight-heading h3{margin:0;font-size:15px;font-weight:820}.hg-daily-review-insight-heading p{margin:5px 0 0;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5}.hg-daily-review-insight-head .hg-daily-button{height:30px;padding:0 9px;font-size:9px;flex:none}
.hg-daily-review-progress{height:7px;margin:14px 0;overflow:hidden;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 12%,transparent)}.hg-daily-review-progress span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--dsw-alias-brand-primary),var(--dsw-alias-state-success-primary));transition:width .3s ease}.hg-daily-review-insight-list{display:flex;flex-direction:column;gap:8px}.hg-daily-review-insight-item{display:flex;align-items:flex-start;gap:9px;padding:11px;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,var(--dsw-alias-border-l1));border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-bg-overlay) 88%,transparent)}.hg-daily-review-insight-item-icon{display:grid;place-items:center;width:27px;height:27px;border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-brand-primary);flex:none}.hg-daily-review-insight-item h4{margin:0;font-size:12px;font-weight:800}.hg-daily-review-insight-item p{margin:4px 0 0;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.55}.hg-daily-review-insight-empty{margin:0;padding:12px;border:1px dashed var(--dsw-alias-border-l1);border-radius:12px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.6;text-align:center}.hg-daily-review-task-chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px}.hg-daily-review-task-chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 7px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1));font-size:9px;line-height:1.4}.hg-daily-review-task-chip em{padding:1px 4px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 14%,transparent);color:var(--dsw-alias-state-warn-primary);font-size:8px;font-style:normal}
.hg-daily-review-task-columns{display:grid;grid-template-columns:1fr 1fr;gap:12px}.hg-daily-review-task-list{display:flex;flex-direction:column;gap:7px}.hg-daily-review-task-row{display:grid;grid-template-columns:16px minmax(0,1fr);gap:6px;align-items:start;padding:8px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);font-size:10px;line-height:1.45}.hg-daily-review-task-row>svg{color:var(--dsw-alias-state-success-primary);margin-top:1px}.hg-daily-review-task-row small{grid-column:2;color:var(--dsw-alias-label-secondary);font-size:8px}.hg-daily-review-task-dot{width:10px;height:10px;margin-top:3px;border:1.5px solid var(--dsw-alias-label-secondary);border-radius:50%}
.hg-daily-review-category-list{display:flex;flex-direction:column;gap:10px}.hg-daily-review-category-row{padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-overlay)}.hg-daily-review-category-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:10px;font-weight:750}.hg-daily-review-category-head small{color:var(--dsw-alias-label-secondary);font-size:9px;font-weight:650}.hg-daily-review-category-track{height:5px;margin-top:7px;overflow:hidden;border-radius:999px;background:color-mix(in srgb,var(--hg-category-color) 12%,transparent)}.hg-daily-review-category-track span{display:block;height:100%;border-radius:inherit;background:var(--hg-category-color)}.hg-daily-review-category-open{margin-top:5px;color:var(--dsw-alias-label-secondary);font-size:8px}
.hg-daily-journal-archive{margin-top:12px}.hg-daily-archive-group{margin-top:12px}.hg-daily-archive-group-title{display:flex;align-items:center;gap:6px;margin:0 0 7px;color:var(--dsw-alias-label-secondary);font-size:10px;font-weight:800}.hg-daily-archive-group-title span{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;padding:0 5px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);font-size:8px}.hg-daily-archive-list{display:flex;flex-direction:column;gap:6px}.hg-daily-archive-entry{display:grid;grid-template-columns:86px minmax(0,1fr) 14px;gap:8px;align-items:center;width:100%;padding:9px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;text-align:left;cursor:pointer}.hg-daily-archive-entry:hover{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 35%,var(--dsw-alias-border-l1))}.hg-daily-archive-date{color:var(--dsw-alias-brand-primary);font-size:9px;font-weight:750;font-variant-numeric:tabular-nums}.hg-daily-archive-copy{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary);font-size:10px}
.hg-daily-journal-scopes{display:flex;gap:2px;padding:2px;border-radius:9px;background:rgba(255,255,255,.55);overflow-x:auto;max-width:100%;scrollbar-width:none}.hg-daily-journal-scopes::-webkit-scrollbar{display:none}.hg-daily-journal-scopes button{height:25px;padding:0 7px;border:0;border-radius:7px;background:transparent;color:#8a7183;font:inherit;font-size:9px;font-weight:700;cursor:pointer;white-space:nowrap;flex:none}
.hg-daily-review-hero{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.hg-daily-stat-card{padding:12px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 6%,var(--dsw-alias-bg-layer-1)))}
.hg-daily-stat-value{font-size:20px;font-weight:820;line-height:1;font-variant-numeric:tabular-nums;color:var(--dsw-alias-brand-primary)}
.hg-daily-stat-label{margin-top:6px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.35}
.hg-daily-chart-card,.hg-daily-data-card,.hg-daily-template-card{padding:13px;border:1px solid var(--dsw-alias-border-l1);border-radius:15px;background:var(--dsw-alias-bg-layer-1)}
.hg-daily-section-title{margin:0 0 11px;font-size:13px;font-weight:800}
.hg-daily-chart{display:flex;align-items:flex-end;gap:8px;height:116px;padding-top:8px}
.hg-daily-bar-wrap{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:0;flex:1;height:100%}
.hg-daily-bar-track{display:flex;align-items:flex-end;width:100%;max-width:26px;height:82px;overflow:hidden;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 8%,transparent)}
.hg-daily-bar-fill{width:100%;min-height:3px;border-radius:8px;background:linear-gradient(180deg,var(--dsw-alias-brand-primary),var(--dsw-alias-state-success-primary));transition:height .2s ease}
.hg-daily-bar-label{color:var(--dsw-alias-label-secondary);font-size:9px;white-space:nowrap}
.hg-daily-data-card{margin-top:12px}
.hg-daily-data-actions{display:flex;gap:8px}
.hg-daily-data-actions .hg-daily-button{flex:1}
.hg-daily-data-hint{margin:9px 0 0;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.5}
.hg-daily-template-list{display:flex;flex-direction:column;gap:9px}
.hg-daily-template-card{display:flex;align-items:flex-start;gap:10px}
.hg-daily-template-glyph{display:grid;place-items:center;width:32px;height:32px;border-radius:11px;background:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 12%,transparent);font-size:16px;flex:none}
.hg-daily-template-copy{min-width:0;flex:1}
.hg-daily-template-title{font-size:12px;font-weight:750;line-height:1.4;overflow-wrap:anywhere}
.hg-daily-template-meta{margin-top:5px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.4}
.hg-daily-template-actions{display:flex;align-items:center;gap:4px;flex:none}
.hg-daily-template-save-list{display:flex;flex-direction:column;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.hg-daily-template-save-row{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:10px;background:var(--dsw-alias-bg-overlay)}
.hg-daily-template-save-name{min-width:0;flex:1;font-size:11px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.hg-daily-empty-compact{min-height:160px}
@media (max-width:520px){.hg-daily-energy,.hg-daily-tabs{margin-left:12px;margin-right:12px}.hg-daily-view{padding-left:12px;padding-right:12px}.hg-daily-review-hero{gap:6px}.hg-daily-stat-card{padding:10px 8px}.hg-daily-stat-value{font-size:18px}}
.hg-daily-trigger[data-reminder="true"]:after{content:"";position:absolute;top:-3px;right:-3px;width:8px;height:8px;border:2px solid var(--dsw-alias-bg-overlay);border-radius:50%;background:var(--dsw-alias-state-warn-primary);animation:hg-daily-pulse 1.6s ease-in-out infinite}
.hg-daily-due{display:inline-flex;align-items:center;gap:4px;height:18px;padding:0 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent);color:var(--dsw-alias-state-warn-primary);font-size:10px;line-height:1}
.hg-daily-settings{display:flex;flex-direction:column;gap:12px}
.hg-daily-setting-card{padding:14px;border:1px solid var(--dsw-alias-border-l1);border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-state-success-primary) 4%,var(--dsw-alias-bg-layer-1)))}
.hg-daily-setting-head{display:flex;align-items:flex-start;gap:10px}
.hg-daily-setting-icon{display:grid;place-items:center;width:32px;height:32px;border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);color:var(--dsw-alias-brand-primary);flex:none}
.hg-daily-setting-title{font-size:13px;font-weight:800;line-height:1.35}
.hg-daily-setting-hint{margin-top:4px;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.5}
.hg-daily-switch{position:relative;width:38px;height:22px;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 16%,transparent);cursor:pointer;flex:none;transition:background-color .15s ease,border-color .15s ease}
.hg-daily-switch:after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-bg-overlay);box-shadow:0 1px 4px color-mix(in srgb,var(--dsw-alias-bg-base) 20%,transparent);transition:transform .15s ease}
.hg-daily-switch[aria-checked="true"]{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary)}
.hg-daily-switch[aria-checked="true"]:after{transform:translateX(16px)}
.hg-daily-switch:disabled{opacity:.45;cursor:default}
.hg-daily-setting-controls{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px}
.hg-daily-setting-controls .hg-daily-select{width:auto;min-width:96px;height:32px;font-size:11px}
.hg-daily-setting-controls .hg-daily-button{height:32px;font-size:10px}
.hg-daily-time-input{box-sizing:border-box;height:32px;padding:0 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:9px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-primary);font:inherit;font-size:11px}
.hg-daily-status-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:11px}
.hg-daily-status{display:inline-flex;align-items:center;gap:4px;height:23px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);font-size:9px;font-weight:700}
.hg-daily-status[data-active="true"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 30%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,var(--dsw-alias-bg-overlay));color:var(--dsw-alias-state-success-primary)}
.hg-daily-sync-steps{display:flex;align-items:center;gap:5px;margin-top:12px}
.hg-daily-sync-step{display:inline-flex;align-items:center;justify-content:center;min-width:0;height:25px;padding:0 7px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-overlay);color:var(--dsw-alias-label-secondary);font-size:9px;font-weight:700;flex:1;text-align:center}
.hg-daily-sync-step[data-done="true"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 28%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,var(--dsw-alias-bg-overlay));color:var(--dsw-alias-state-success-primary)}
.hg-daily-webhook-row{display:flex;gap:7px;margin-top:11px}
.hg-daily-webhook-row .hg-daily-input{height:34px;font-size:11px}
.hg-daily-webhook-row .hg-daily-button{height:34px;flex:none;font-size:10px}
.hg-daily-sync-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:11px}
.hg-daily-sync-actions .hg-daily-button{height:31px;font-size:10px}
.hg-daily-review-summary{margin-bottom:12px;padding:14px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-success-primary) 24%,var(--dsw-alias-border-l1));border-radius:16px;background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-layer-1)))}
.hg-daily-review-summary-title{display:flex;align-items:center;gap:7px;font-size:13px;font-weight:800}
.hg-daily-review-summary-copy{margin-top:7px;color:var(--dsw-alias-label-secondary);font-size:11px;line-height:1.5}
.hg-daily-review-unfinished{display:flex;flex-direction:column;gap:4px;margin-top:9px}
.hg-daily-review-unfinished span{display:flex;align-items:center;gap:6px;font-size:11px;line-height:1.4}
.hg-daily-review-unfinished span:before{content:"";width:5px;height:5px;border-radius:50%;background:var(--dsw-alias-brand-primary);flex:none}
@keyframes hg-daily-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.8)}}
@keyframes hg-daily-fade{from{opacity:0}to{opacity:1}}
@keyframes hg-daily-slide{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
@keyframes hg-daily-spin{to{transform:rotate(360deg)}}
@media (hover:none){.hg-daily-actions{opacity:1}}
@media (max-width:520px){.hg-daily-panel{width:calc(100vw - 16px);height:calc(100vh - 16px);margin:8px;border-radius:17px}.hg-daily-header{padding:15px 14px 13px}.hg-daily-summary,.hg-daily-composer,.hg-daily-toolbar{margin-left:12px;margin-right:12px}.hg-daily-carried,.hg-daily-notice,.hg-daily-error{margin-left:12px;margin-right:12px}.hg-daily-list{padding-left:12px;padding-right:12px}.hg-daily-add-button{padding:0 11px}}
@media (prefers-reduced-motion:reduce){.hg-daily-layer *{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
.hg-daily-scrim{z-index:0}
.hg-daily-panel{z-index:1;opacity:1!important;visibility:visible!important;transform:none!important;animation:none!important;overflow:clip!important;overscroll-behavior:none!important}
/* Bright morning palette: warm light, mint, peach and small sun/cloud motifs. */
.hg-daily-panel{background:#fffaf4;border-color:rgba(255,255,255,.92);box-shadow:0 24px 80px rgba(91,70,102,.22),0 0 0 1px rgba(255,255,255,.35);color:#302a2d;--dsw-alias-label-primary:#302a2d;--dsw-alias-label-secondary:#756a70;--dsw-alias-bg-layer-1:#fffaf4;--dsw-alias-bg-layer-2:#fffdfa;--dsw-alias-bg-overlay:#fff;--dsw-alias-border-l1:#eadfd6;--dsw-alias-border-l2:#f0d8ca;--dsw-alias-brand-primary:#e76f51;--dsw-alias-state-success-primary:#318768;--dsw-alias-state-warn-primary:#b87824;--dsw-alias-state-error-primary:#c94c5c;--dsw-alias-state-idle-primary:#7b7480}
.hg-daily-scrim{background:color-mix(in srgb,#66506f 24%,transparent);backdrop-filter:blur(3px)}
.hg-daily-header{padding:20px 18px 17px;border-bottom-color:rgba(255,255,255,.7);background-color:#ffe7ad;background-image:radial-gradient(circle at 16% 22%,rgba(255,255,255,.95) 0 1.5px,transparent 2.5px),radial-gradient(circle at 72% 78%,rgba(255,255,255,.8) 0 1.5px,transparent 2.5px),radial-gradient(circle at 88% 24%,rgba(255,255,255,.75) 0 2px,transparent 3px),linear-gradient(120deg,#fff0b8 0%,#ffd9c8 48%,#d8f4e8 100%)}
.hg-daily-header:before{content:"";position:absolute;width:62px;height:62px;right:88px;top:-31px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff9cf,#ffc85c 72%);box-shadow:0 0 0 8px rgba(255,255,255,.24),0 0 0 17px rgba(255,255,255,.12);pointer-events:none}
.hg-daily-header:after{content:"";position:absolute;width:126px;height:52px;right:-34px;top:20px;border-radius:999px;background:rgba(255,255,255,.38);box-shadow:-42px 20px 0 -10px rgba(255,255,255,.42),28px 23px 0 -13px rgba(255,255,255,.5);pointer-events:none}
.hg-daily-heading-icon{background:linear-gradient(145deg,#ffb347,#ff7a59);color:#fff;box-shadow:0 9px 24px rgba(255,122,89,.3)}
.hg-daily-title{color:#402f2a;letter-spacing:.4px}
.hg-daily-date{color:#725c52}
.hg-daily-header-actions .hg-daily-icon-button{color:#725c52}
.hg-daily-header-actions .hg-daily-icon-button:hover{background:rgba(255,255,255,.5);color:#402f2a}
.hg-daily-energy{border-color:rgba(255,255,255,.8);background:linear-gradient(120deg,#fff2ad,#e2f8e9 58%,#e7f3ff);color:#4d6b53;box-shadow:0 5px 16px rgba(120,170,135,.08)}
.hg-daily-energy-icon{background:linear-gradient(145deg,#ffd968,#ffb347);color:#754800;box-shadow:0 4px 10px rgba(255,179,71,.22)}
.hg-daily-tabs{background:#fff1e8;border-color:#f3ddcf}
.hg-daily-tab[aria-selected="true"]{background:linear-gradient(135deg,#ffe7a3,#ffd3df);color:#874c35;box-shadow:0 3px 10px rgba(230,142,112,.16)}
.hg-daily-summary{border-color:#f1d7c8;background:linear-gradient(120deg,#ffffff 0%,#fff3e8 56%,#eaf9f2 100%);box-shadow:0 7px 20px rgba(190,139,105,.08)}
.hg-daily-ring{background:conic-gradient(from -30deg,var(--dsw-alias-brand-primary) var(--hg-progress),#f1e6dd 0)}
.hg-daily-ring:before{background:#fffaf4}
.hg-daily-ring-value{color:#b95f45}
.hg-daily-summary-tag{background:#fff0d6;color:#a35d36}
.hg-daily-composer{background:#fffdfa;border-color:#efd8ca;box-shadow:0 5px 16px rgba(190,139,105,.07)}
.hg-daily-composer .hg-daily-input{background:#fff;border-color:#ead8ce}
.hg-daily-composer .hg-daily-input:focus{border-color:#ff9b75;box-shadow:0 0 0 3px rgba(255,155,117,.14)}
.hg-daily-add-button{background:linear-gradient(135deg,#ff9568,#ff6485);box-shadow:0 6px 15px rgba(255,100,133,.2)}
.hg-daily-filters{background:#fff1e8;border-color:#f0dccf}
.hg-daily-filter[aria-pressed="true"]{background:linear-gradient(135deg,#fff,#fff0dc);color:#a25a3b;box-shadow:0 2px 7px rgba(170,110,80,.1)}
.hg-daily-group{background:#fffdfa;border-color:#eee0d6;box-shadow:0 4px 14px rgba(150,120,100,.05)}
.hg-daily-group-header{background:color-mix(in srgb,var(--hg-category-color) 10%,#fffdfa)}
.hg-daily-group-icon{box-shadow:0 4px 10px color-mix(in srgb,var(--hg-category-color) 14%,transparent)}
.hg-daily-check{background:#fff;border-color:color-mix(in srgb,var(--hg-category-color,var(--dsw-alias-brand-primary)) 48%,#e9dcd3)}
.hg-daily-row[data-completed="true"] .hg-daily-check{background:linear-gradient(145deg,#dff8eb,#c9f1df);border-color:#8ed8b8;color:#318768}
.hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#fff7e8,#fff0f0);border-color:#f2ddc4}
.hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#eefaf4,#f3fbff);border-color:#d5ebdf}
.hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#f5f0ff,#fff0f8);border-color:#e3d8f3}
.hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#fff8dc,#fff3e8);border-color:#eee0b9}
.hg-daily-review-summary{background:linear-gradient(120deg,#eafaf1,#fff6d9 58%,#ffe9df);border-color:#d9ecdf}
.hg-daily-chart-card,.hg-daily-data-card,.hg-daily-template-card{background:#fffdfa;border-color:#eadfd6}
.hg-daily-panel[data-hg-appearance="dark"]{background:#211f26;border-color:#3a3540;box-shadow:0 24px 80px rgba(0,0,0,.42);color:#f5e9df;--dsw-alias-label-primary:#f5e9df;--dsw-alias-label-secondary:#bfb0b8;--dsw-alias-bg-layer-1:#29262d;--dsw-alias-bg-layer-2:#322d35;--dsw-alias-bg-overlay:#242129;--dsw-alias-border-l1:#3d3742;--dsw-alias-border-l2:#4a414c;--dsw-alias-brand-primary:#ffad85;--dsw-alias-state-success-primary:#7ed7b1;--dsw-alias-state-warn-primary:#ffd166;--dsw-alias-state-error-primary:#ff9aa8;--dsw-alias-state-idle-primary:#b7aebb}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header{background-color:#3b3140;background-image:radial-gradient(circle at 16% 22%,rgba(255,255,255,.5) 0 1.5px,transparent 2.5px),radial-gradient(circle at 72% 78%,rgba(255,255,255,.35) 0 1.5px,transparent 2.5px),linear-gradient(120deg,#4a382f,#3d3347 55%,#24413f)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header:before{opacity:.72}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header:after{background:rgba(255,255,255,.12)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-title{color:#fff3e5}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-date,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header-actions .hg-daily-icon-button{color:#d9c9bd}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header-actions .hg-daily-icon-button:hover{background:rgba(255,255,255,.12);color:#fff3e5}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-energy{background:linear-gradient(120deg,#3d3824,#243b34 58%,#243746);color:#cde8d2;border-color:#3c4a43}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-tabs{background:#2b2730;border-color:#3b3540}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-tab[aria-selected="true"]{background:linear-gradient(135deg,#51402f,#4a3342);color:#ffe1bd}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-summary{background:linear-gradient(120deg,#2b2830,#332a2b 56%,#263936);border-color:#453a3c}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-ring:before{background:#29262d}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-ring-value{color:#ffc09e}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-summary-tag{background:#46352b;color:#ffd0a8}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-composer,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-group,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-chart-card,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-data-card,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-card{background:#29262d;border-color:#3d3742}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-composer .hg-daily-input,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-check{background:#242129;border-color:#4a414c}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-group-header{background:color-mix(in srgb,var(--hg-category-color) 14%,#29262d)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#362d2b,#332a32);border-color:#493c3c}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#263833,#26333a);border-color:#354b45}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#312b3d,#372b37);border-color:#453a55}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#373222,#332b28);border-color:#49402d}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-review-summary{background:linear-gradient(120deg,#263a34,#373022 58%,#3c2d2b);border-color:#3a4a43}
/* Stability and motion: refresh never steals scroll, toasts do not reflow content. */
.hg-daily-panel,.hg-daily-view{overflow-anchor:none}
.hg-daily-notice,.hg-daily-error{position:absolute;left:16px;right:16px;bottom:56px;z-index:60;margin:0;box-shadow:0 10px 30px rgba(80,60,70,.16)}
.hg-daily-notice{text-align:center;animation:hg-daily-toast-in .18s ease-out,hg-daily-notice-life 1.8s ease forwards}
.hg-daily-error{animation:hg-daily-toast-in .18s ease-out}
.hg-daily-row[data-completing="true"] .hg-daily-check{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent);color:var(--dsw-alias-state-success-primary);animation:hg-daily-check-pop .3s cubic-bezier(.2,.9,.3,1.35)}
.hg-daily-row[data-completing="true"] .hg-daily-check svg{animation:hg-daily-check-draw .34s ease-out}
.hg-daily-review-auto-hint{margin:8px 0 0;color:var(--dsw-alias-label-secondary);font-size:10px;line-height:1.55}
.hg-daily-review-more{color:var(--dsw-alias-label-secondary);font-size:10px}
.hg-daily-review-open{margin-top:11px}
.hg-daily-template-search{display:flex;align-items:center;gap:7px;margin-bottom:12px;padding:4px 5px 4px 10px;border:1px solid #efd8ca;border-radius:12px;background:#fffdfa;color:#b8795d}
.hg-daily-template-tabs{display:flex;gap:4px;margin-bottom:10px;padding:4px;border:1px solid #eadfd6;border-radius:12px;background:#fff1e8}
.hg-daily-template-tabs button{display:flex;align-items:center;justify-content:center;gap:5px;height:30px;flex:1;border:0;border-radius:8px;background:transparent;color:#8a6a5c;font:inherit;font-size:10px;font-weight:750;cursor:pointer}
.hg-daily-template-tabs button[aria-selected="true"]{background:#fff;color:#b45f43;box-shadow:0 2px 8px rgba(170,110,80,.12)}
.hg-daily-plan-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}.hg-daily-plan-head .hg-daily-section-title{margin-bottom:0}.hg-daily-plan-head-copy{min-width:0;flex:1}.hg-daily-plan-head .hg-daily-button{flex:none;height:30px;font-size:10px}.hg-daily-plan-card{border-color:#e4d5f0;background:linear-gradient(120deg,#fff8e8,#f7efff)}
.hg-daily-template-hint{margin:0 0 10px;color:#8a7183;font-size:10px;line-height:1.5}.hg-daily-plan-head .hg-daily-template-hint{margin:4px 0 0}.hg-daily-plan-group{margin-bottom:12px}.hg-daily-plan-group:last-child{margin-bottom:0}.hg-daily-plan-group-title{display:flex;align-items:center;gap:6px;margin:0 0 7px;color:#7a6247;font-size:10px;font-weight:800;letter-spacing:.2px}.hg-daily-plan-group-count{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;padding:0 5px;border-radius:999px;background:#f2e6da;color:#9a7357;font-size:9px;font-weight:800}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-tabs{background:#211e35;border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-tabs button{color:#cfc3e6}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-tabs button[aria-selected="true"]{background:#4c3570;color:#ffe1f4}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-plan-card{background:linear-gradient(120deg,#30254b,#432840);border-color:#4a3f63}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-hint{color:#b8a6cd}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-plan-group-title{color:#e2cfa8}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-plan-group-count{background:#3a2f4d;color:#e2cfa8}
.hg-daily-template-search .hg-daily-input{height:32px;padding:0;border:0;background:transparent;box-shadow:none}
.hg-daily-template-search .hg-daily-icon-button{width:28px;height:28px}
.hg-daily-journal{position:relative;margin-bottom:12px;padding:13px;overflow:hidden;border:1px solid #ead9f1;border-radius:17px;background:linear-gradient(125deg,#fff4d9 0%,#ffe8ef 48%,#e9f7f1 100%);box-shadow:0 7px 20px rgba(170,125,160,.08)}
.hg-daily-journal:after{content:"";position:absolute;width:86px;height:86px;right:-38px;top:-42px;border-radius:50%;background:rgba(255,255,255,.48);pointer-events:none}
.hg-daily-journal-head{position:relative;z-index:1;display:flex;align-items:center;gap:9px;flex-wrap:wrap}
.hg-daily-journal-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:linear-gradient(145deg,#ffcf70,#ff9c9c);color:#fff;box-shadow:0 5px 13px rgba(255,140,130,.2);flex:none}
.hg-daily-journal-heading{min-width:120px;flex:1}
.hg-daily-journal-title{font-size:13px;font-weight:800;color:#65475f}
.hg-daily-journal-hint{margin-top:3px;color:#8a7183;font-size:10px;line-height:1.4}
.hg-daily-journal-scopes{display:flex;padding:2px;border-radius:9px;background:rgba(255,255,255,.55)}
.hg-daily-journal-scopes button{height:25px;padding:0 8px;border:0;border-radius:7px;background:transparent;color:#8a7183;font:inherit;font-size:10px;font-weight:700;cursor:pointer}
.hg-daily-journal-scopes button[aria-pressed="true"]{background:#fff;color:#9b5d7d;box-shadow:0 2px 6px rgba(130,90,110,.1)}
.hg-daily-journal-edit{height:29px;padding:0 9px;font-size:10px}
.hg-daily-journal-preview{position:relative;z-index:1;display:flex;flex-direction:column;gap:7px;margin-top:11px}
.hg-daily-journal-preview-row{display:grid;grid-template-columns:64px minmax(0,1fr);gap:8px;align-items:start}
.hg-daily-journal-preview-label{color:#9a6c83;font-size:10px;font-weight:700;line-height:1.5}
.hg-daily-journal-preview-text{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#5f4b59;font-size:11px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}
.hg-daily-journal-empty{position:relative;z-index:1;margin-top:10px;padding:9px 10px;border-radius:10px;background:rgba(255,255,255,.5);color:#8a7183;font-size:10px;line-height:1.5}
.hg-daily-journal-editor{max-height:calc(100% - 24px)}
.hg-daily-journal-textarea{min-height:68px}
.hg-daily-appearance-card{background:linear-gradient(135deg,#fff7df,#ffeaf2)!important;border-color:#efdfc0!important}
.hg-daily-appearance-options{display:flex;gap:4px;padding:3px;border-radius:10px;background:rgba(255,255,255,.6);flex:none}
.hg-daily-appearance-option{display:inline-flex;align-items:center;gap:5px;height:29px;padding:0 9px;border:0;border-radius:8px;background:transparent;color:#8a6c62;font:inherit;font-size:10px;font-weight:700;cursor:pointer}
.hg-daily-appearance-option[aria-pressed="true"]{background:#fff;color:#b46a47;box-shadow:0 2px 7px rgba(160,105,75,.12)}
.hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#fff7df,#ffeaf2);border-color:#efdfc0}
.hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#fff7e8,#fff0f0);border-color:#f2ddc4}
.hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#eefaf4,#f3fbff);border-color:#d5ebdf}
.hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#f5f0ff,#fff0f8);border-color:#e3d8f3}
.hg-daily-setting-card:nth-child(5){background:linear-gradient(135deg,#fff8dc,#fff3e8);border-color:#eee0b9}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-search{background:#29262d;border-color:#3d3742;color:#d8b7c8}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal{background:linear-gradient(125deg,#3b3227,#3d2c37 52%,#263b35);border-color:#51404d}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-title{color:#ffe2ef}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-hint,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-empty{color:#d2b9c8}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-preview-label{color:#e7b7cf}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-preview-text{color:#eadde3}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-scopes{background:rgba(255,255,255,.08)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-scopes button{color:#d2b9c8}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-scopes button[aria-pressed="true"]{background:#4a3848;color:#ffe2ef}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-empty{background:rgba(255,255,255,.06)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-appearance-card{background:linear-gradient(135deg,#3b3227,#3d2c37)!important;border-color:#51404d!important}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-appearance-options{background:rgba(255,255,255,.08)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-appearance-option{color:#d9c9bd}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-appearance-option[aria-pressed="true"]{background:#4a3848;color:#ffe1bd}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#3b3227,#3d2c37);border-color:#51404d}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#362d2b,#332a32);border-color:#493c3c}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#263833,#26333a);border-color:#354b45}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#312b3d,#372b37);border-color:#453a55}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(5){background:linear-gradient(135deg,#373222,#332b28);border-color:#49402d}
.hg-daily-add-button,.hg-daily-button[data-kind="primary"]{color:#3c231d}
.hg-daily-journal-hint,.hg-daily-journal-scopes button,.hg-daily-journal-empty{color:#72566b}
.hg-daily-journal-preview-label{color:#82536f}
.hg-daily-appearance-option[aria-pressed="true"]{color:#9a5438}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-filter[aria-pressed="true"]{background:linear-gradient(135deg,#46352b,#4a3342);color:#ffd0a8;box-shadow:0 2px 7px rgba(0,0,0,.16)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-add-button,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-button[data-kind="primary"]{color:#3c231d}
@keyframes hg-daily-toast-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes hg-daily-notice-life{0%,78%{opacity:1}100%{opacity:0}}
@keyframes hg-daily-check-pop{0%{transform:scale(.82)}55%{transform:scale(1.16)}100%{transform:scale(1)}}
@keyframes hg-daily-check-draw{0%{opacity:0;transform:scale(.6) rotate(-12deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
@media (prefers-reduced-motion:reduce){.hg-daily-notice,.hg-daily-error,.hg-daily-check,.hg-daily-check svg{animation:none!important}}
/* Warm morning light theme: butter yellow, peach and mint. */
.hg-daily-panel{background:#fffaf4;color:#302a2d;--dsw-alias-label-primary:#302a2d;--dsw-alias-label-secondary:#756a70;--dsw-alias-bg-layer-1:#fffaf4;--dsw-alias-bg-layer-2:#fffdfa;--dsw-alias-bg-overlay:#fff;--dsw-alias-border-l1:#eadfd6;--dsw-alias-border-l2:#f0d8ca;--dsw-alias-brand-primary:#e76f51;--dsw-alias-state-success-primary:#318768;--dsw-alias-state-warn-primary:#b87824;--dsw-alias-state-error-primary:#c94c5c;--dsw-alias-state-idle-primary:#7b7480}
.hg-daily-header{background-color:#ffe7ad;background-image:radial-gradient(circle at 14% 24%,rgba(255,255,255,.95) 0 1.5px,transparent 2.5px),radial-gradient(circle at 74% 76%,rgba(255,255,255,.85) 0 1.5px,transparent 2.5px),radial-gradient(circle at 90% 22%,#fff 0 2px,transparent 3px),linear-gradient(120deg,#fff0b8 0%,#ffd9c8 48%,#d8f4e8 100%);border-bottom-color:rgba(255,255,255,.78)}
.hg-daily-header:before{background:radial-gradient(circle at 35% 35%,#fff9cf,#ffc85c 72%);box-shadow:0 0 0 8px rgba(255,255,255,.24),0 0 0 17px rgba(255,255,255,.12)}
.hg-daily-header:after{background:rgba(255,255,255,.4);box-shadow:-42px 20px 0 -10px rgba(255,255,255,.44),28px 23px 0 -13px rgba(255,255,255,.52)}
.hg-daily-heading-icon{background:linear-gradient(145deg,#ffb347,#ff7a59);box-shadow:0 9px 24px rgba(255,122,89,.3)}
.hg-daily-title{color:#402f2a}.hg-daily-date,.hg-daily-header-actions .hg-daily-icon-button{color:#725c52}.hg-daily-header-actions .hg-daily-icon-button:hover{background:rgba(255,255,255,.52);color:#402f2a}
.hg-daily-energy{background:linear-gradient(120deg,#fff2ad,#ffdfd2 52%,#e2f8e9);color:#4d6b53;border-color:rgba(255,255,255,.86)}
.hg-daily-energy-icon{background:linear-gradient(145deg,#ffd968,#ffb347);color:#754800}
.hg-daily-tabs{background:#fff1e8;border-color:#f3ddcf}.hg-daily-tab[aria-selected="true"]{background:linear-gradient(135deg,#ffe7a3,#ffd3df);color:#874c35;box-shadow:0 3px 10px rgba(230,142,112,.16)}
.hg-daily-summary{background:linear-gradient(120deg,#fff,#fff3e8 54%,#eaf9f2);border-color:#f1d7c8}.hg-daily-ring:before{background:#fffaf4}.hg-daily-ring-value{color:#b95f45}.hg-daily-summary-tag{background:#fff0d6;color:#a35d36}
.hg-daily-composer{background:#fffdfa;border-color:#efd8ca}.hg-daily-composer .hg-daily-input{background:#fff;border-color:#ead8ce}.hg-daily-composer .hg-daily-input:focus{border-color:#ff9b75;box-shadow:0 0 0 3px rgba(255,155,117,.14)}
.hg-daily-add-button{background:linear-gradient(135deg,#ff9568,#ff6485);box-shadow:0 6px 15px rgba(255,100,133,.2);color:#3c231d}
.hg-daily-filters{background:#fff1e8;border-color:#f0dccf}.hg-daily-filter[aria-pressed="true"]{background:linear-gradient(135deg,#fff,#fff0dc);color:#a25a3b}
.hg-daily-group{background:#fffdfa;border-color:#eee0d6}.hg-daily-group-header{background:color-mix(in srgb,var(--hg-category-color) 10%,#fffdfa)}
.hg-daily-journal-strip{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 12px;padding:11px 12px;border:1px solid #efd8ca;border-radius:15px;background:linear-gradient(120deg,#fff4cf,#ffe3dc 55%,#e3f8ee);color:#604b45;font:inherit;text-align:left;cursor:pointer;box-shadow:0 6px 17px rgba(190,139,105,.09)}
.hg-daily-journal-strip:disabled{opacity:.55;cursor:default}.hg-daily-journal-strip-icon{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#ffcf70,#ff9c9c);color:#fff;flex:none;box-shadow:0 5px 12px rgba(255,140,130,.2)}
.hg-daily-journal-strip-copy{min-width:0;flex:1;display:flex;flex-direction:column;gap:3px}.hg-daily-journal-strip-title{font-size:13px;font-weight:800;color:#a35d36}.hg-daily-journal-strip-text{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:#725c52;font-size:11px;line-height:1.45}.hg-daily-journal-strip-action{padding:5px 8px;border:1px solid rgba(176,107,67,.24);border-radius:8px;background:rgba(255,255,255,.5);color:#b06b43;font-size:10px;font-weight:750;white-space:nowrap}
.hg-daily-journal{background:linear-gradient(125deg,#fff4d9,#ffe8ef 50%,#e9f7f1);border-color:#ead9f1}.hg-daily-journal-title{color:#65475f}.hg-daily-journal-preview-text{color:#5f4b59}
.hg-daily-review-summary-compact{display:flex;align-items:center;gap:10px;padding:10px 12px}.hg-daily-review-summary-compact .hg-daily-review-summary-title{font-size:11px}.hg-daily-review-summary-compact .hg-daily-review-summary-copy{margin:0;font-size:11px}.hg-daily-review-summary-compact .hg-daily-review-open{margin:0 0 0 auto;height:29px;padding:0 9px;font-size:10px}.hg-daily-chart{height:96px}
.hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#fff7df,#ffeaf2);border-color:#efdfc0}.hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#fff7e8,#fff0f0);border-color:#f2ddc4}.hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#eefaf4,#f3fbff);border-color:#d5ebdf}.hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#fff8dc,#fff3e8);border-color:#eee0b9}.hg-daily-setting-card:nth-child(5){background:linear-gradient(135deg,#fff3e8,#fff8e8);border-color:#eed9c8}
.hg-daily-mobile-sync{background:linear-gradient(135deg,#fff8dc,#ffeaf2)!important;border-color:#eee0b9!important}
/* Soft neon dark theme: indigo, violet, mint and pink. */
.hg-daily-panel[data-hg-appearance="dark"]{background:#171827;color:#f3edff;--dsw-alias-label-primary:#f3edff;--dsw-alias-label-secondary:#b9afd0;--dsw-alias-bg-layer-1:#211e35;--dsw-alias-bg-layer-2:#29243f;--dsw-alias-bg-overlay:#1e1b31;--dsw-alias-border-l1:#393452;--dsw-alias-border-l2:#4a3f63;--dsw-alias-brand-primary:#c4b5fd;--dsw-alias-state-success-primary:#7ee7c7;--dsw-alias-state-warn-primary:#f9d68c;--dsw-alias-state-error-primary:#ff9eb5;--dsw-alias-state-idle-primary:#a99fc4;border-color:#4a3f63;box-shadow:0 24px 80px rgba(8,5,20,.55),0 0 40px rgba(139,109,240,.12)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header{background-color:#2b2350;background-image:radial-gradient(circle at 14% 24%,#f9d8ff 0 1.5px,transparent 2.5px),radial-gradient(circle at 74% 76%,#a7f3d0 0 1.5px,transparent 2.5px),radial-gradient(circle at 90% 22%,#fff 0 2px,transparent 3px),linear-gradient(120deg,#2b2350,#4b2b5e 52%,#1d4a4b);border-bottom-color:#51406c}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header:before{background:radial-gradient(circle at 66% 34%,#f9d8ff,#a78bfa 72%);box-shadow:0 0 0 8px rgba(196,181,253,.12),0 0 24px rgba(196,181,253,.32)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header:after{background:rgba(167,243,208,.1);box-shadow:-42px 20px 0 -10px rgba(196,181,253,.12),28px 23px 0 -13px rgba(249,168,212,.12)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-heading-icon{background:linear-gradient(145deg,#8b6df0,#f472b6);box-shadow:0 0 22px rgba(196,181,253,.28)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-title{color:#fff3ff}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-date,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header-actions .hg-daily-icon-button{color:#cfc3e6}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-energy{background:linear-gradient(120deg,#31264f,#3d2547 52%,#1d3f3d);color:#d9f7ea;border-color:#4a3f63}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-energy-icon{background:linear-gradient(145deg,#f9d68c,#f472b6);color:#4a2c4a}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-tabs{background:#211e35;border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-tab[aria-selected="true"]{background:linear-gradient(135deg,#4c3570,#63324f);color:#ffe1f4;box-shadow:0 0 14px rgba(196,181,253,.14)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-summary{background:linear-gradient(120deg,#25203a,#31233f 54%,#1e3a37);border-color:#4a3f63}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-ring:before{background:#211e35}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-ring-value{color:#e3d4ff}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-summary-tag{background:#3c2c52;color:#e3d4ff}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-composer,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-group,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-chart-card,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-data-card,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-template-card{background:#211e35;border-color:#393452}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-composer .hg-daily-input,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-check{background:#1e1b31;border-color:#4a3f63}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-group-header{background:color-mix(in srgb,var(--hg-category-color) 15%,#211e35)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-strip{background:linear-gradient(120deg,#30254b,#432840 55%,#1d3d3a);border-color:#4a3f63;color:#e8ddf6}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-strip-title{color:#f4b8dd}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-strip-text{color:#cfc3e6}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-strip-action{color:#d7c4ff}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal{background:linear-gradient(125deg,#30254b,#432840 52%,#1d3d3a);border-color:#4a3f63}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-title{color:#ffe2f4}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-journal-preview-text{color:#eadde3}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-review-summary{background:linear-gradient(120deg,#25203a,#31233f 58%,#1e3a37);border-color:#4a3f63}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(1){background:linear-gradient(135deg,#30254b,#432840);border-color:#4a3f63}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(2){background:linear-gradient(135deg,#3b2947,#35243e);border-color:#513b5d}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(3){background:linear-gradient(135deg,#213d3a,#253347);border-color:#37564f}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(4){background:linear-gradient(135deg,#29254d,#392a4d);border-color:#443a68}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-setting-card:nth-child(5){background:linear-gradient(135deg,#3b3227,#35293f);border-color:#51423f}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-mobile-sync{background:linear-gradient(135deg,#29254d,#392a4d)!important;border-color:#443a68!important}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-filter[aria-pressed="true"]{background:linear-gradient(135deg,#4c3570,#63324f);color:#ffe1f4}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-add-button{background:linear-gradient(135deg,#8b6df0,#f472b6);color:#241735}
html body .hg-daily-panel[data-hg-appearance="dark"]{background:#171827!important;background-color:#171827!important;background-image:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-view{background:#171827!important;background-color:#171827!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-filters{background:#211e35!important;border-color:#393452!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-ring{background:conic-gradient(from -30deg,var(--dsw-alias-brand-primary) var(--hg-progress),#393452 0)!important}
html body .hg-daily-panel[data-hg-appearance="dark"]{color-scheme:dark}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-editor,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-category-manager{background:#211e35!important;background-color:#211e35!important;border-color:#4a3f63!important;color:#f3edff!important;backdrop-filter:none!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-editor-backdrop{background:rgba(10,8,20,.72)!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-textarea,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-select,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-time-input,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-date-input,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-editor .hg-daily-input{background:#1e1b31!important;background-color:#1e1b31!important;border-color:#4a3f63!important;color:#f3edff!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-add-button{background:linear-gradient(135deg,#5b3fd6,#a83ec9)!important;color:#fff!important;box-shadow:0 6px 16px rgba(91,63,214,.28)!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-switch{background:#3a3450!important;border-color:#514a68!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-switch:after{background:#f3edff!important;box-shadow:0 1px 5px rgba(0,0,0,.35)!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-switch[aria-checked="true"]{background:linear-gradient(135deg,#7c5cff,#d34fbd)!important;border-color:#a78bfa!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-switch[aria-checked="true"]:after{background:#fff!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-button{background:#1e1b31!important;border-color:#4a3f63!important;color:#f3edff!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-menu{background:#211e35!important;border-color:#5a4d70!important;box-shadow:0 18px 42px rgba(0,0,0,.5)!important;color-scheme:dark}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-option{color:#f3edff!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-option:hover{background:#322d45!important;color:#fff!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-option[aria-selected="true"]{background:#4c3570!important;color:#ffe1f4!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-manage{color:#d7c4ff!important;border-top-color:#4a3f63!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-manage:hover{background:#322d45!important;color:#fff!important}
.hg-daily-day-bar{display:flex;align-items:center;gap:8px;margin:0 0 12px}.hg-daily-day-switch{display:flex;flex:1;gap:4px;min-width:0;margin:0;padding:4px;border:1px solid #eadfd6;border-radius:13px;background:#fff1e8}
.hg-daily-day-switch button{display:flex;align-items:center;justify-content:center;gap:6px;height:32px;flex:1;min-width:0;border:0;border-radius:9px;background:transparent;color:#8a6a5c;font:inherit;font-size:11px;font-weight:750;cursor:pointer}
.hg-daily-day-switch button[aria-selected="true"]{background:#fff;color:#b45f43;box-shadow:0 3px 9px rgba(170,110,80,.12)}
.hg-daily-summary-compact{margin:10px 16px 0;padding:9px 11px;gap:10px;border-radius:13px}.hg-daily-summary-compact .hg-daily-ring{width:44px;height:44px}.hg-daily-summary-compact .hg-daily-ring:before{inset:4px}.hg-daily-summary-compact .hg-daily-ring-value{font-size:13px}.hg-daily-summary-compact .hg-daily-summary-main{font-size:12px}.hg-daily-summary-compact .hg-daily-summary-sub{margin-top:3px;font-size:10px}.hg-daily-summary-compact .hg-daily-summary-tag{display:none}
.hg-daily-schedule-head{display:flex;align-items:center;gap:10px;margin-bottom:10px;padding:13px;border:1px solid #eadfd6;border-radius:16px;background:linear-gradient(120deg,#fff4d9,#ffe8ef 55%,#e8faf4)}
.hg-daily-schedule-icon{display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:linear-gradient(145deg,#ffcf70,#ff9c9c);color:#fff;flex:none}
.hg-daily-schedule-heading{min-width:0;flex:1}.hg-daily-schedule-heading h3{margin:0;color:#5a4350;font-size:13px}.hg-daily-schedule-heading p{margin:3px 0 0;color:#8a7183;font-size:10px;line-height:1.4}
.hg-daily-schedule-summary{margin:0 2px 8px;color:#8a6a5c;font-size:10px;font-weight:700}.hg-daily-schedule-empty{margin-bottom:10px;padding:10px;border:1px dashed #e4d5ca;border-radius:11px;color:#8a6a5c;font-size:10px;text-align:center}
.hg-daily-timeline{display:flex;flex-direction:column}.hg-daily-time-row{display:grid;grid-template-columns:48px minmax(0,1fr);gap:8px;min-height:46px;padding:5px 0;border-top:1px solid #f0e5dc}
.hg-daily-time-label{padding-top:8px;color:#9a8478;font-size:10px;font-variant-numeric:tabular-nums}.hg-daily-time-content{position:relative;display:flex;flex-direction:column;gap:6px;min-width:0}
.hg-daily-schedule-event{display:flex;align-items:flex-start;gap:8px;padding:9px;border:1px solid #eadfd6;border-radius:12px;background:#fffdfa;box-shadow:0 3px 10px rgba(150,120,100,.04)}
.hg-daily-schedule-event[data-completed="true"]{opacity:.68}.hg-daily-schedule-event[data-completed="true"] .hg-daily-schedule-event-title{text-decoration:line-through}
.hg-daily-schedule-event-copy{min-width:0;flex:1}.hg-daily-schedule-event-time{color:#b06b43;font-size:10px;font-weight:800;font-variant-numeric:tabular-nums}.hg-daily-schedule-event-title{margin-top:2px;color:#4f3d46;font-size:12px;font-weight:700}.hg-daily-schedule-event-notes{margin-top:3px;color:#8a7183;font-size:10px;line-height:1.4;white-space:pre-wrap}
.hg-daily-time-add{position:absolute;right:4px;top:4px;display:grid;place-items:center;width:24px;height:24px;border:1px solid #eadfd6;border-radius:8px;background:#fff;color:#b06b43;cursor:pointer;opacity:.45}.hg-daily-time-row:hover .hg-daily-time-add,.hg-daily-time-add:focus-visible{opacity:1}
.hg-daily-time-actions{position:absolute;right:4px;top:4px;display:flex;gap:4px}.hg-daily-time-actions .hg-daily-time-add{position:static}
.hg-daily-schedule-mode{display:flex;gap:4px;margin-bottom:8px;padding:4px;border:1px solid #eadfd6;border-radius:12px;background:#fff1e8}.hg-daily-schedule-mode button{display:flex;align-items:center;justify-content:center;gap:5px;height:30px;flex:1;border:0;border-radius:8px;background:transparent;color:#8a6a5c;font:inherit;font-size:10px;font-weight:750;cursor:pointer}.hg-daily-schedule-mode button[aria-pressed="true"]{background:#fff;color:#b45f43;box-shadow:0 2px 8px rgba(170,110,80,.12)}
.hg-daily-schedule-mode-info{display:flex;align-items:center;gap:8px;margin-bottom:10px;padding:8px 10px;border:1px solid #e4d5f0;border-radius:11px;background:linear-gradient(120deg,#f7efff,#fff0f7);color:#7651a5;font-size:10px}.hg-daily-schedule-mode-info .hg-daily-button{height:28px;margin-left:auto;font-size:9px}.hg-daily-work-controls{background:linear-gradient(120deg,#fff4d9,#e8faf4);color:#7a6247}.hg-daily-work-controls .hg-daily-time-input{width:92px;height:28px;font-size:10px}.hg-daily-free-slots{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px}.hg-daily-free-slots-label{color:#9a7357;font-size:9px;font-weight:750}.hg-daily-free-slots button{display:inline-flex;align-items:center;gap:4px;height:27px;padding:0 9px;border:1px dashed #d9c8b8;border-radius:9px;background:transparent;color:#9a7357;font:inherit;font-size:9px;cursor:pointer}.hg-daily-free-slots button:hover{border-style:solid;border-color:#e08d6b;color:#b45f43}
.hg-daily-schedule-class{background:linear-gradient(120deg,#eef5ff,#f5efff);border-color:#d9e2f3}.hg-daily-schedule-class-icon{display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:#fff;flex:none}.hg-daily-schedule-class .hg-daily-button{height:27px;padding:0 8px;font-size:9px}.hg-daily-timetable-textarea{min-height:180px}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-mode{background:#211e35;border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-mode button{color:#cfc3e6}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-mode button[aria-pressed="true"]{background:#4c3570;color:#ffe1f4}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-mode-info{background:linear-gradient(120deg,#30254b,#432840);border-color:#4a3f63;color:#e3d4ff}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-work-controls{background:linear-gradient(120deg,#3b3227,#1d3d3a);color:#e8d8bf}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-free-slots button{border-color:#51423f;color:#d8c3af}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-class{background:linear-gradient(120deg,#25334d,#33294a);border-color:#3d4a68}
.hg-daily-schedule-editor .hg-daily-field-grid{grid-template-columns:1fr 1fr}.hg-daily-field-error{margin-bottom:10px;color:var(--dsw-alias-state-error-primary);font-size:10px}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-day-switch{background:#211e35;border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-day-switch button{color:#cfc3e6}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-day-switch button[aria-selected="true"]{background:#4c3570;color:#ffe1f4}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-head{background:linear-gradient(120deg,#30254b,#432840 55%,#1d3d3a);border-color:#4a3f63}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-heading h3{color:#ffe2f4}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-heading p,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-summary,.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-empty{color:#cfc3e6}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-time-row{border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-time-label{color:#a99fc4}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-event{background:#211e35;border-color:#393452}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-event-title{color:#f3edff}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-event-notes{color:#bfb0d0}.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-time-add{background:#29243f;border-color:#4a3f63;color:#e3d4ff}
.hg-daily-panel button:not(.hg-daily-check),.hg-daily-panel select,.hg-daily-panel input,.hg-daily-panel textarea{transition:background-color .14s ease,border-color .14s ease,color .14s ease,box-shadow .14s ease,opacity .14s ease,transform .14s ease}
.hg-daily-panel button:not(.hg-daily-check):active:not(:disabled){transform:scale(.97)}
.hg-daily-picker-menu{animation:hg-daily-pop-in .14s ease-out;transform-origin:top center}
.hg-daily-editor-backdrop{animation:hg-daily-fade .14s ease-out}
.hg-daily-editor,.hg-daily-category-manager{animation:hg-daily-modal-in .18s cubic-bezier(.2,.9,.3,1.05)}
.hg-daily-group-tasks{animation:hg-daily-fade .16s ease-out}
.hg-daily-template-card{animation:hg-daily-pop-in .16s ease-out}
@keyframes hg-daily-pop-in{from{opacity:0;transform:translateY(-5px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes hg-daily-modal-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
@media (prefers-reduced-motion:reduce){.hg-daily-picker-menu,.hg-daily-editor-backdrop,.hg-daily-editor,.hg-daily-category-manager,.hg-daily-group-tasks,.hg-daily-template-card{animation:none!important}.hg-daily-panel button:not(.hg-daily-check):active:not(:disabled){transform:none}}

/* Readability pass: one font system, larger semantic text and accessible controls. */
.hg-daily-trigger,.hg-daily-panel{font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei UI","Microsoft YaHei","Noto Sans CJK SC",sans-serif;font-size:14px;line-height:1.5;letter-spacing:.1px;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.hg-daily-panel{--hg-text-primary:#302a2d;--hg-text-secondary:#665b61;--hg-brand-text:#9f4f37;--hg-success-text:#276c55;--hg-warn-text:#87570f;--hg-error-text:#a83e4e;--hg-idle-text:#665f6b;--hg-control-border:#8c7c75;width:min(500px,calc(100vw - 20px));color:var(--hg-text-primary);color-scheme:light}
.hg-daily-panel[data-hg-appearance="dark"]{--hg-text-primary:#f3edff;--hg-text-secondary:#c9c0dd;--hg-brand-text:#e3d4ff;--hg-success-text:#a5e8cf;--hg-warn-text:#ffe1a8;--hg-error-text:#ffc1cc;--hg-idle-text:#c9c0dd;--hg-control-border:#756b89;color:var(--hg-text-primary);color-scheme:dark}
.hg-daily-panel button,.hg-daily-panel input,.hg-daily-panel select,.hg-daily-panel textarea{font-family:inherit;font-variant-numeric:tabular-nums lining-nums}
.hg-daily-title{font-size:22px;line-height:1.25;font-weight:700;letter-spacing:.2px}.hg-daily-date{font-size:13px;line-height:1.4}.hg-daily-tab,.hg-daily-filter,.hg-daily-chip,.hg-daily-day-switch button,.hg-daily-template-tabs button,.hg-daily-journal-scopes button,.hg-daily-schedule-mode button{font-size:12px;line-height:1.35;font-weight:600}
.hg-daily-task-title{font-size:14px;line-height:1.45;font-weight:600}.hg-daily-task-notes{font-size:12px;line-height:1.5}.hg-daily-task-meta,.hg-daily-priority,.hg-daily-repeat,.hg-daily-due,.hg-daily-group-count,.hg-daily-template-meta,.hg-daily-plan-group-count,.hg-daily-filter-count{font-size:11px;line-height:1.4}
.hg-daily-group-title,.hg-daily-custom-name,.hg-daily-summary-main,.hg-daily-carryover-title{font-size:13px;line-height:1.4;font-weight:700}.hg-daily-group-header{padding:11px 12px}.hg-daily-row{padding:11px 12px;gap:10px}.hg-daily-task-main{gap:5px}.hg-daily-actions{gap:3px;opacity:.82}.hg-daily-actions .hg-daily-icon-button{width:29px;height:29px}.hg-daily-check{width:20px;height:20px;border-color:var(--hg-control-border)}
.hg-daily-row[data-completed="true"]{opacity:1}.hg-daily-row[data-completed="true"] .hg-daily-task-title{color:var(--hg-text-secondary);text-decoration:line-through}.hg-daily-row[data-completed="true"] .hg-daily-task-notes{color:var(--hg-text-secondary)}
.hg-daily-input,.hg-daily-textarea,.hg-daily-select,.hg-daily-time-input,.hg-daily-date-input,.hg-daily-picker-button{border-color:var(--hg-control-border)}.hg-daily-input,.hg-daily-textarea{font-size:14px;line-height:1.5}.hg-daily-select,.hg-daily-button,.hg-daily-add-button,.hg-daily-picker-button{font-size:13px;line-height:1.35;font-weight:600}.hg-daily-button{height:36px;padding:0 14px}.hg-daily-add-button{height:40px}.hg-daily-label{font-size:12px;line-height:1.4;font-weight:600}.hg-daily-field{gap:7px;margin-bottom:14px}.hg-daily-field-grid{gap:12px}.hg-daily-editor,.hg-daily-category-manager{padding:20px}.hg-daily-editor-title{font-size:17px;line-height:1.35;font-weight:700}.hg-daily-manager-hint{margin:0 0 12px;font-size:12px;line-height:1.5}.hg-daily-data-hint,.hg-daily-delete-hint,.hg-daily-field-error{font-size:12px;line-height:1.5}
.hg-daily-link-button,.hg-daily-picker-manage,.hg-daily-archive-date,.hg-daily-stat-value,.hg-daily-carryover-category-head,.hg-daily-tone[aria-pressed="true"]{color:var(--hg-brand-text)}.hg-daily-notice,.hg-daily-setting-status,.hg-daily-sync-step{color:var(--hg-success-text)}.hg-daily-carried,.hg-daily-due,.hg-daily-review-task-chip em{color:var(--hg-warn-text)}.hg-daily-error,.hg-daily-confirm-button,.hg-daily-button[data-kind="danger"],.hg-daily-priority[data-priority="high"]{color:var(--hg-error-text)}.hg-daily-priority[data-priority="low"]{color:var(--hg-idle-text)}
.hg-daily-filter-count,.hg-daily-time-add{opacity:1}.hg-daily-time-add{width:28px;height:28px;opacity:.82}.hg-daily-time-row:hover .hg-daily-time-add,.hg-daily-time-add:focus-visible{opacity:1}
.hg-daily-carryover-item{padding:9px 10px}.hg-daily-carryover-name{font-size:12px;line-height:1.45}.hg-daily-carryover-category-count,.hg-daily-carryover-date{font-size:11px}.hg-daily-carryover-date-head{font-size:11px}
.hg-daily-journal-title{font-size:15px;line-height:1.35}.hg-daily-journal-hint,.hg-daily-journal-preview-text,.hg-daily-journal-empty{font-size:12px;line-height:1.5}.hg-daily-journal-preview-label,.hg-daily-journal-edit,.hg-daily-journal-scopes button{font-size:11px}.hg-daily-journal-strip-title{font-size:14px}.hg-daily-journal-strip-text{font-size:12px;line-height:1.5}.hg-daily-journal-strip-action{font-size:11px}
.hg-daily-section-title,.hg-daily-setting-title,.hg-daily-review-insight-heading h3{font-size:15px;line-height:1.35;font-weight:700}.hg-daily-setting-hint,.hg-daily-template-hint,.hg-daily-plan-group-title,.hg-daily-review-insight-heading p,.hg-daily-review-insight-item p{font-size:12px;line-height:1.5}.hg-daily-template-title{font-size:14px;line-height:1.4;font-weight:600}.hg-daily-template-tabs button,.hg-daily-appearance-option{font-size:12px}.hg-daily-stat-value{font-size:21px;line-height:1.2}.hg-daily-stat-label{font-size:12px;line-height:1.4}.hg-daily-bar-label{font-size:11px}.hg-daily-chart{height:110px}.hg-daily-bar-track{height:78px}
.hg-daily-review-task-row{font-size:12px;line-height:1.5;padding:10px}.hg-daily-review-task-row small,.hg-daily-review-task-chip em,.hg-daily-review-category-open,.hg-daily-archive-group-title span{font-size:11px;line-height:1.4}.hg-daily-review-task-chip{font-size:11px;line-height:1.4}.hg-daily-review-category-head,.hg-daily-review-category-head small{font-size:12px}.hg-daily-review-insight-item h4{font-size:13px}.hg-daily-review-insight-head .hg-daily-button{font-size:11px;height:31px}.hg-daily-archive-group-title,.hg-daily-archive-copy{font-size:12px;line-height:1.5}.hg-daily-archive-date{font-size:11px;line-height:1.4}.hg-daily-archive-entry{grid-template-columns:minmax(104px,132px) minmax(0,1fr) 14px;padding:10px}.hg-daily-archive-date{white-space:normal}
.hg-daily-schedule-heading h3{font-size:16px;line-height:1.35}.hg-daily-schedule-heading p,.hg-daily-schedule-summary,.hg-daily-schedule-empty,.hg-daily-schedule-mode-info{font-size:12px;line-height:1.5}.hg-daily-schedule-icon{width:40px;height:40px}.hg-daily-schedule-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0 2px 12px}.hg-daily-schedule-summary{margin:0;font-size:12px}.hg-daily-schedule-next{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--hg-text-secondary);font-size:11px}.hg-daily-schedule-toolbar .hg-daily-link-button{height:28px;padding:0 7px;font-size:11px}
.hg-daily-schedule-agenda{margin-bottom:14px;padding:12px;border:1px solid var(--dsw-alias-border-l1);border-radius:15px;background:var(--dsw-alias-bg-layer-1)}.hg-daily-schedule-agenda-title{margin:0 0 8px;font-size:13px;font-weight:700}.hg-daily-schedule-agenda-list{display:flex;flex-direction:column;gap:6px}.hg-daily-schedule-agenda-item{display:grid;grid-template-columns:88px minmax(0,1fr) auto;gap:8px;align-items:center;width:100%;padding:9px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-overlay);color:var(--hg-text-primary);font:inherit;text-align:left;cursor:pointer}.hg-daily-schedule-agenda-item:hover{border-color:var(--hg-brand-text)}.hg-daily-schedule-agenda-item[data-current="true"]{border-color:var(--hg-success-text);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,var(--dsw-alias-bg-overlay))}.hg-daily-schedule-agenda-item[data-completed="true"] .hg-daily-schedule-agenda-name{color:var(--hg-text-secondary);text-decoration:line-through}.hg-daily-schedule-agenda-time{color:var(--hg-brand-text);font-size:11px;font-weight:700}.hg-daily-schedule-agenda-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;font-weight:600}.hg-daily-schedule-agenda-badge{padding:2px 6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);color:var(--hg-success-text);font-size:11px;font-weight:700}.hg-daily-schedule-agenda-badge[data-done="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent);color:var(--hg-brand-text)}
.hg-daily-time-label{font-size:11px;line-height:1.4;color:var(--hg-text-secondary)}.hg-daily-time-row[data-current="true"]{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,transparent)}.hg-daily-schedule-now-dot{display:inline-block;width:6px;height:6px;margin-left:5px;border-radius:50%;background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 14%,transparent)}.hg-daily-schedule-event{padding:11px 12px}.hg-daily-schedule-event[data-completed="true"]{opacity:1}.hg-daily-schedule-event[data-completed="true"] .hg-daily-schedule-event-title{color:var(--hg-text-secondary)}.hg-daily-schedule-event-time{font-size:12px;line-height:1.4;color:var(--hg-brand-text)}.hg-daily-schedule-event-title{font-size:14px;line-height:1.45;font-weight:600}.hg-daily-schedule-event-notes{font-size:12px;line-height:1.5;color:var(--hg-text-secondary)}.hg-daily-schedule-event-edit{display:block;width:100%;padding:0;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}.hg-daily-schedule-event-edit>span{display:block}.hg-daily-schedule-work-block{background:linear-gradient(120deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,var(--dsw-alias-bg-overlay)),var(--dsw-alias-bg-overlay));border-style:dashed}.hg-daily-free-slots-label,.hg-daily-free-slots button{font-size:11px;line-height:1.4;color:var(--hg-text-secondary)}.hg-daily-schedule-class .hg-daily-button,.hg-daily-schedule-mode-info .hg-daily-button{font-size:11px;height:30px}
.hg-daily-duration-row{display:flex;flex-wrap:wrap;gap:7px}.hg-daily-duration-button{height:31px;padding:0 10px;border:1px solid var(--hg-control-border);border-radius:9px;background:var(--dsw-alias-bg-overlay);color:var(--hg-text-secondary);font:inherit;font-size:11px;font-weight:600;cursor:pointer}.hg-daily-duration-button[aria-pressed="true"]{border-color:var(--hg-brand-text);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-overlay));color:var(--hg-brand-text)}.hg-daily-schedule-conflict{margin-bottom:12px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,var(--dsw-alias-border-l1));border-radius:11px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,var(--dsw-alias-bg-layer-1));color:var(--hg-error-text);font-size:12px;line-height:1.5}
.hg-daily-badge{min-width:18px;height:18px;font-size:11px}.hg-daily-status,.hg-daily-sync-step,.hg-daily-footer,.hg-daily-summary-tag,.hg-daily-summary-sub,.hg-daily-picker-manage,.hg-daily-picker-option,.hg-daily-confirm-button,.hg-daily-cancel-button,.hg-daily-review-auto-hint,.hg-daily-review-more{font-size:11px;line-height:1.45}.hg-daily-summary-sub{line-height:1.5}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-input,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-textarea,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-select,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-time-input,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-date-input,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-button{border-color:var(--hg-control-border)!important}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-schedule-event-time,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-free-slots-label{color:var(--hg-brand-text)}
/* Custom controls: no native select/time/date popups. */
.hg-daily-panel:has(.hg-select-popover),.hg-daily-editor:has(.hg-select-popover),.hg-daily-category-manager:has(.hg-select-popover){overflow:visible!important}.hg-select-menu{position:relative;width:100%;min-width:0}.hg-select-trigger{display:flex;align-items:center;gap:8px;width:100%;height:40px;padding:0 11px;border:1px solid var(--hg-control-border);border-radius:11px;background:var(--dsw-alias-bg-overlay);color:var(--hg-text-primary);font:inherit;font-size:13px;font-weight:600;text-align:left;cursor:pointer}.hg-select-trigger:hover{border-color:var(--hg-brand-text);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,var(--dsw-alias-bg-overlay))}.hg-select-trigger:disabled{opacity:.55;cursor:default}.hg-select-trigger-icon{display:grid;place-items:center;width:20px;height:20px;flex:none;font-size:15px}.hg-select-trigger-label{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hg-select-trigger>svg{flex:none;color:var(--hg-text-secondary);transition:transform .16s ease}.hg-select-trigger[aria-expanded="true"]>svg{transform:rotate(180deg)}.hg-select-popover{position:absolute;z-index:1000;top:calc(100% + 6px);left:0;right:0;overflow:hidden;border:1px solid var(--hg-control-border);border-radius:14px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 18px 45px rgba(31,24,38,.2);animation:hg-daily-pop-in .14s ease-out}.hg-select-list{max-height:var(--hg-select-list-max,280px);overflow:auto;padding:6px;overscroll-behavior:contain}.hg-select-option{display:flex;align-items:center;gap:9px;width:100%;min-height:38px;padding:8px 9px;border:0;border-radius:9px;background:transparent;color:var(--hg-text-primary);font:inherit;text-align:left;cursor:pointer}.hg-select-option:hover,.hg-select-option:focus-visible{outline:0;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,transparent)}.hg-select-option[aria-selected="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent);color:var(--hg-brand-text)}.hg-select-option:disabled{opacity:.45;cursor:default}.hg-select-option-icon{display:grid;place-items:center;width:22px;height:22px;flex:none;font-size:16px}.hg-select-option-copy{display:flex;flex:1;flex-direction:column;gap:2px;min-width:0}.hg-select-option-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:600;line-height:1.4}.hg-select-option-description{color:var(--hg-text-secondary);font-size:11px;line-height:1.35}.hg-select-option-check{display:grid;place-items:center;width:18px;height:18px;flex:none;border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 13%,transparent)}.hg-select-group+.hg-select-group{margin-top:5px;padding-top:5px;border-top:1px solid var(--dsw-alias-border-l1)}.hg-select-group-label{padding:6px 9px 4px;color:var(--hg-text-secondary);font-size:11px;font-weight:700;letter-spacing:.3px}.hg-select-footer{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:36px;border:0;border-top:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,var(--dsw-alias-bg-layer-1));color:var(--hg-brand-text);font:inherit;font-size:11px;font-weight:700;cursor:pointer}.hg-select-footer:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-1))}.hg-daily-picker .hg-select-trigger{height:36px}.hg-daily-picker .hg-select-popover{min-width:220px}
.hg-time-field,.hg-date-field{display:flex;align-items:center;gap:8px;width:100%;height:40px;padding:0 11px;border:1px solid var(--hg-control-border);border-radius:11px;background:var(--dsw-alias-bg-overlay);color:var(--hg-text-secondary);transition:border-color .14s ease,box-shadow .14s ease,background-color .14s ease}.hg-time-field:focus-within,.hg-date-field:focus-within{border-color:var(--hg-brand-text);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent)}.hg-time-field[data-invalid="true"],.hg-date-field[data-invalid="true"]{border-color:var(--hg-error-text);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}.hg-time-field>svg,.hg-date-field>svg{flex:none}.hg-time-input,.hg-date-input{width:100%;min-width:0;height:100%;padding:0;border:0;outline:0;background:transparent;color:var(--hg-text-primary);font:inherit;font-size:14px;font-weight:600;letter-spacing:.4px}.hg-time-input::placeholder,.hg-date-input::placeholder{color:var(--hg-text-secondary);font-weight:400}.hg-time-input:disabled,.hg-date-input:disabled,.hg-time-input[readonly],.hg-date-input[readonly]{cursor:default}.hg-daily-datetime-row{display:grid;grid-template-columns:1.25fr .75fr;gap:10px}.hg-history-date-field{width:150px}.hg-work-controls .hg-time-field{width:104px;height:31px}.hg-work-controls .hg-time-input{font-size:12px}
.hg-daily-panel input[type="checkbox"]{appearance:none;-webkit-appearance:none;display:grid;place-items:center;width:18px;height:18px;margin:0;border:2px solid var(--hg-control-border);border-radius:5px;background:var(--dsw-alias-bg-overlay);color:#fff;cursor:pointer}.hg-daily-panel input[type="checkbox"]:checked{border-color:var(--dsw-alias-brand-primary);background:var(--dsw-alias-brand-primary)}.hg-daily-panel input[type="checkbox"]:checked:after{content:'✓';font-size:12px;font-weight:800;line-height:1}.hg-daily-panel input[type="checkbox"]:disabled{opacity:.5;cursor:default}
.hg-daily-panel :is(button,input,select,textarea,[tabindex]):focus-visible{outline:2px solid var(--hg-brand-text);outline-offset:2px}.hg-daily-panel ::-webkit-scrollbar{width:8px;height:8px}.hg-daily-panel ::-webkit-scrollbar-thumb{border:2px solid transparent;border-radius:999px;background:color-mix(in srgb,var(--hg-text-secondary) 38%,transparent);background-clip:padding-box}.hg-daily-panel ::-webkit-scrollbar-track{background:transparent}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-popover{background:#211e35!important;border-color:#756b89!important;box-shadow:0 20px 50px rgba(0,0,0,.5)!important;color:#f3edff!important;color-scheme:dark}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-trigger,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-time-field,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-date-field{background:#211e35!important;color:#f3edff!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-option{color:#f3edff!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-option[aria-selected="true"]{background:#4c3570!important;color:#ffe1f4!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-option:hover,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-option:focus-visible{background:#322d45!important;color:#fff!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-group-label,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-option-description{color:#cfc3e6!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-select-footer{background:#29243f!important;color:#e3d4ff!important;border-top-color:#4a3f63!important}html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-label,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-data-hint,html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-delete-hint{color:#d9cfe8!important}
.hg-daily-panel:has(.hg-calendar-portal),.hg-daily-editor:has(.hg-calendar-portal){overflow:visible!important}.hg-date-calendar-button{display:grid;place-items:center;width:22px;height:26px;flex:none;padding:0;border:0;background:transparent;color:inherit;cursor:pointer}.hg-calendar-portal{position:fixed;z-index:1100;width:288px;animation:hg-daily-pop-in .14s ease-out}.hg-calendar-popover{padding:12px;border:1px solid var(--hg-control-border);border-radius:15px;background:var(--dsw-alias-bg-layer-1);color:var(--hg-text-primary);box-shadow:0 20px 50px rgba(0,0,0,.28)}.hg-calendar-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.hg-calendar-title{font-size:13px;font-weight:700}.hg-calendar-weekdays,.hg-calendar-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.hg-calendar-weekdays{margin-bottom:5px}.hg-calendar-weekdays span{padding:4px 0;color:var(--hg-text-secondary);font-size:11px;font-weight:600;text-align:center}.hg-calendar-day,.hg-calendar-day-empty{height:32px}.hg-calendar-day{border:0;border-radius:9px;background:transparent;color:var(--hg-text-primary);font:inherit;font-size:12px;cursor:pointer}.hg-calendar-day:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,transparent)}.hg-calendar-day[data-today="true"]{box-shadow:inset 0 0 0 1px var(--hg-brand-text)}.hg-calendar-day[data-selected="true"]{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-overlay);font-weight:700}.hg-calendar-day:disabled{opacity:.28;cursor:default}.hg-calendar-today{width:100%;height:32px;margin-top:9px;border:0;border-top:1px solid var(--dsw-alias-border-l1);background:transparent;color:var(--hg-brand-text);font:inherit;font-size:12px;font-weight:700;cursor:pointer}.hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-popover{background:#211e35!important;border-color:#756b89!important;color:#f3edff!important}.hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-day{color:#f3edff!important}.hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-day[data-selected="true"]{background:#7c5cff!important;color:#fff!important}.hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-weekdays span,.hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-today{color:#cfc3e6!important}
.hg-select-popover[data-hg-appearance="dark"]{background:#211e35!important;border-color:#756b89!important;color:#f3edff!important;color-scheme:dark}.hg-select-popover[data-hg-appearance="dark"] .hg-select-option{color:#f3edff!important}.hg-select-popover[data-hg-appearance="dark"] .hg-select-option[aria-selected="true"]{background:#4c3570!important;color:#ffe1f4!important}.hg-select-popover[data-hg-appearance="dark"] .hg-select-option:hover,.hg-select-popover[data-hg-appearance="dark"] .hg-select-option:focus-visible{background:#322d45!important;color:#fff!important}.hg-select-popover[data-hg-appearance="dark"] .hg-select-group-label,.hg-select-popover[data-hg-appearance="dark"] .hg-select-option-description{color:#cfc3e6!important}.hg-select-popover[data-hg-appearance="dark"] .hg-select-footer{background:#29243f!important;color:#e3d4ff!important;border-top-color:#4a3f63!important}
.hg-daily-history-nav{display:grid;grid-template-columns:36px minmax(150px,1fr) 36px auto;gap:8px;align-items:center}.hg-history-date-field{width:100%}.hg-daily-history-today{height:36px;white-space:nowrap}
@media (max-width:520px){.hg-daily-panel{width:calc(100vw - 16px)}.hg-daily-history-nav{grid-template-columns:32px minmax(0,1fr) 32px}.hg-daily-history-today{grid-column:1/-1;width:100%}.hg-daily-input,.hg-daily-textarea{font-size:16px}.hg-daily-schedule-agenda-item{grid-template-columns:78px minmax(0,1fr) auto}.hg-daily-review-task-columns{grid-template-columns:1fr}.hg-daily-archive-entry{grid-template-columns:minmax(92px,116px) minmax(0,1fr) 14px}}
@media (prefers-reduced-motion:reduce){.hg-daily-trigger,.hg-daily-trigger[data-reminder="true"]:after,.hg-daily-layer *{animation:none!important;transition:none!important;scroll-behavior:auto!important}.hg-daily-trigger:active{transform:none}}
/* Portal-safe overlay themes: explicit light/dark tokens, never inherited from the host shell. */
html body .hg-select-popover[data-hg-appearance="light"],html body .hg-calendar-portal[data-hg-appearance="light"] .hg-calendar-popover{background:#fffaf4!important;background-color:#fffaf4!important;background-image:none!important;color:#302a2d!important;border-color:#8c7c75!important;color-scheme:light}
html body .hg-select-popover[data-hg-appearance="dark"],html body .hg-calendar-portal[data-hg-appearance="dark"],html body .hg-calendar-portal[data-hg-appearance="dark"] .hg-calendar-popover{background:#211e35!important;background-color:#211e35!important;background-image:none!important;color:#f3edff!important;border-color:#756b89!important;color-scheme:dark}
html body .hg-daily-panel[data-hg-appearance="dark"] .hg-daily-picker-menu{background:#211e35!important;background-color:#211e35!important;background-image:none!important;color:#f3edff!important;color-scheme:dark}
html body .hg-select-list,html body .hg-select-group{background:transparent!important;background-color:transparent!important;background-image:none!important}
/* Schedule focus mode: keep the day list and core actions, hide secondary assistance. */
.hg-daily-schedule[data-hg-schedule-simple="true"] .hg-daily-schedule-head{background:var(--dsw-alias-bg-layer-1)!important;background-image:none!important;border-color:var(--dsw-alias-border-l1)!important;box-shadow:none!important;padding:10px 12px;margin-bottom:8px}
.hg-daily-schedule[data-hg-schedule-simple="true"] :is(.hg-daily-schedule-icon,.hg-daily-schedule-heading p,.hg-daily-schedule-mode,.hg-daily-schedule-mode-info,.hg-daily-free-slots,.hg-daily-schedule-toolbar,.hg-daily-schedule-agenda,.hg-daily-schedule-work-block,.hg-daily-time-actions,.hg-daily-schedule-now-dot,.hg-daily-schedule-class-icon,.hg-daily-schedule-class .hg-daily-button){display:none!important}
.hg-daily-schedule[data-hg-schedule-simple="true"] .hg-daily-time-row[data-empty="true"]{display:none!important}
.hg-daily-schedule[data-hg-schedule-simple="true"] .hg-daily-time-row[data-current="true"]{background:transparent!important}
.hg-daily-schedule[data-hg-schedule-simple="true"] .hg-daily-schedule-event{box-shadow:none!important}
.hg-daily-schedule[data-hg-schedule-simple="true"] .hg-daily-schedule-class{background:var(--dsw-alias-bg-overlay)!important}
.hg-daily-schedule-editor[data-hg-schedule-simple="true"] :is(.hg-daily-schedule-date,.hg-daily-schedule-conflict){display:none!important}
.hg-daily-schedule-focus{display:flex;align-items:center;gap:10px;margin-bottom:8px;padding:10px 12px;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,var(--dsw-alias-border-l1));border-radius:13px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1))}.hg-daily-schedule-focus[data-current="true"]{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 32%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,var(--dsw-alias-bg-layer-1))}.hg-daily-schedule-focus-copy{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.hg-daily-schedule-focus-label{display:inline-flex;align-items:center;gap:5px;color:var(--hg-brand-text);font-size:10px;font-weight:750;line-height:1.4}.hg-daily-schedule-focus-copy strong{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--hg-text-primary);font-size:13px;line-height:1.45}.hg-daily-schedule-focus-meta{color:var(--hg-text-secondary);font-size:10px;line-height:1.45}.hg-daily-schedule-focus-actions{display:flex;align-items:center;gap:6px;flex:none}.hg-daily-schedule-focus-actions .hg-daily-button{height:30px;padding:0 9px;font-size:10px}.hg-daily-schedule-filters{display:flex;gap:3px;margin-bottom:10px;padding:3px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-layer-1)}.hg-daily-schedule-filters button{display:inline-flex;align-items:center;justify-content:center;gap:5px;height:27px;flex:1;min-width:0;padding:0 7px;border:0;border-radius:8px;background:transparent;color:var(--hg-text-secondary);font:inherit;font-size:10px;font-weight:650;cursor:pointer}.hg-daily-schedule-filters button[aria-pressed="true"]{background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-overlay);box-shadow:0 3px 10px color-mix(in srgb,var(--dsw-alias-brand-primary) 26%,transparent)}.hg-daily-schedule-filters button[aria-pressed="true"] svg{flex:none}.hg-daily-schedule-filter-label{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hg-daily-schedule-filter-count{font-variant-numeric:tabular-nums;opacity:.72}.hg-daily-schedule-filters button[aria-pressed="true"] .hg-daily-schedule-filter-count{opacity:.9}.hg-daily-schedule-event[data-completed="true"] .hg-daily-check{border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent);color:var(--hg-success-text)}.hg-daily-schedule-event[data-completed="true"] .hg-daily-check svg{animation:hg-daily-check-draw .34s ease-out}
.hg-daily-schedule-suggestions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:-4px 0 12px}.hg-daily-schedule-suggestions .hg-daily-label{font-size:10px}.hg-daily-schedule-suggestions .hg-daily-duration-row{margin:0}.hg-daily-schedule-advanced{margin-top:2px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}.hg-daily-schedule-advanced-toggle{display:flex;align-items:center;gap:7px;width:100%;min-width:0;padding:4px 0;border:0;background:transparent;color:var(--hg-text-secondary);font:inherit;font-size:11px;font-weight:650;text-align:left;cursor:pointer}.hg-daily-schedule-advanced-toggle>svg{flex:none;transition:transform .16s ease}.hg-daily-schedule-advanced-toggle[aria-expanded="true"]>svg{transform:rotate(180deg)}.hg-daily-schedule-linked-goal{min-width:0;margin-left:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--hg-brand-text);font-size:10px;font-weight:600}.hg-daily-schedule-advanced-panel{padding:8px 0 2px}.hg-daily-schedule-advanced-panel>.hg-daily-data-hint{margin:0 0 10px}
/* Compact, complete controls and calm panel spacing. */
.hg-time-select{width:100%;min-width:0}.hg-time-select .hg-select-trigger{height:40px;min-width:0;padding:0 10px;font-variant-numeric:tabular-nums;letter-spacing:.2px}.hg-time-select .hg-select-trigger-label{min-width:0;white-space:nowrap;overflow:visible;text-overflow:clip}.hg-daily-setting-controls .hg-time-select{width:112px;flex:none}.hg-daily-work-controls .hg-time-select{width:104px}
.hg-daily-field-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.hg-daily-field-grid>*{min-width:0}.hg-daily-datetime-row{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.hg-daily-editor,.hg-daily-category-manager{min-width:0;max-width:100%}.hg-daily-editor-actions{flex-wrap:wrap}.hg-daily-editor-actions .hg-daily-button{min-width:72px}.hg-daily-input,.hg-daily-textarea,.hg-select-menu,.hg-date-field,.hg-time-field{box-sizing:border-box;min-width:0;max-width:100%}.hg-select-trigger{box-sizing:border-box}
.hg-daily-row[data-added="true"]{animation:hg-daily-row-enter .65s cubic-bezier(.2,.9,.3,1.05)}.hg-daily-composer[data-flash="true"]{animation:hg-daily-composer-flash .55s ease-out}.hg-daily-add-button[data-flash="true"]{opacity:1!important;animation:hg-daily-add-pop .45s cubic-bezier(.2,.9,.3,1.35)}
@keyframes hg-daily-row-enter{0%{opacity:0;transform:translateY(-8px) scale(.985);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 28%,transparent)}60%{opacity:1;transform:translateY(0) scale(1)}100%{box-shadow:0 0 0 0 transparent}}
@keyframes hg-daily-composer-flash{0%,100%{box-shadow:none}45%{box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 20%,transparent)}}
@keyframes hg-daily-add-pop{0%{transform:scale(.86)}55%{transform:scale(1.08)}100%{transform:scale(1)}}
.hg-daily-journal-editor-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap}.hg-daily-journal-editor-head .hg-daily-editor-title{margin:0}.hg-daily-journal-editor-subtitle{margin:5px 0 0;color:var(--hg-text-secondary);font-size:11px;line-height:1.55}.hg-daily-journal-period-value{display:flex;align-items:center;box-sizing:border-box;height:40px;padding:0 11px;border:1px solid var(--dsw-alias-border-l1);border-radius:11px;background:var(--dsw-alias-bg-overlay);color:var(--hg-text-primary);font-size:13px;font-weight:650}.hg-daily-journal-quick-dates{display:flex;gap:5px;margin:-4px 0 10px}.hg-daily-journal-quick-dates button{height:28px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:transparent;color:var(--hg-text-secondary);font:inherit;font-size:10px;font-weight:650;cursor:pointer}.hg-daily-journal-quick-dates button[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-overlay));color:var(--hg-brand-text)}
/* Premium brand mark: bevelled gem, warm amber-coral in light, violet-pink in dark. */
.hg-daily-brand-mark{display:block;overflow:visible}
.hg-daily-panel[data-hg-appearance="dark"]{--hg-mark-top:#a78bfa;--hg-mark-mid:#b16ff0;--hg-mark-low:#f472b6;--hg-mark-spark:#ffe9f8}
.hg-daily-mark-spark,.hg-daily-mark-tiny{transform-box:fill-box;transform-origin:center}
/* Trigger: a small polished tile that lifts, glints and twinkles. */
.hg-daily-trigger{width:36px;height:36px;border-radius:12px;border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,var(--dsw-alias-border-l1));background:linear-gradient(155deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 8%,var(--dsw-alias-bg-layer-1)),color-mix(in srgb,var(--dsw-alias-bg-layer-1) 90%,var(--dsw-alias-brand-primary)));box-shadow:0 1px 2px color-mix(in srgb,var(--dsw-alias-bg-base) 12%,transparent),inset 0 1px 0 color-mix(in srgb,var(--dsw-alias-bg-overlay) 80%,transparent);transition:transform .24s cubic-bezier(.2,.9,.3,1.5),box-shadow .24s ease,border-color .24s ease,background-color .24s ease}
.hg-daily-trigger:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 48%,var(--dsw-alias-border-l1));box-shadow:0 8px 18px color-mix(in srgb,var(--dsw-alias-brand-primary) 26%,transparent),inset 0 1px 0 color-mix(in srgb,var(--dsw-alias-bg-overlay) 92%,transparent)}
.hg-daily-trigger:active{transform:translateY(0) scale(.94)}
.hg-daily-trigger[aria-expanded="true"]{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 58%,var(--dsw-alias-border-l1));box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent),0 6px 16px color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent)}
.hg-daily-trigger-icon{position:relative;border-radius:7px;overflow:hidden;filter:drop-shadow(0 4px 9px color-mix(in srgb,var(--dsw-alias-brand-primary) 34%,transparent));transition:transform .3s cubic-bezier(.2,.9,.3,1.5),filter .3s ease}
.hg-daily-trigger:hover .hg-daily-trigger-icon{transform:scale(1.07) rotate(-4deg);filter:drop-shadow(0 6px 12px color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,transparent))}
.hg-daily-trigger[aria-expanded="true"] .hg-daily-trigger-icon{transform:scale(1.03)}
.hg-daily-trigger-icon:after{content:"";position:absolute;top:-45%;left:-70%;width:52%;height:190%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.94),transparent);opacity:0;transform:skewX(-18deg);pointer-events:none}
.hg-daily-trigger:hover .hg-daily-trigger-icon:after{animation:hg-daily-sheen 1.15s ease-out}
.hg-daily-trigger[aria-expanded="true"] .hg-daily-trigger-icon:after{animation:hg-daily-sheen .8s ease-out}
.hg-daily-trigger:hover .hg-daily-mark-spark{animation:hg-daily-mark-twinkle 1.15s cubic-bezier(.3,.8,.3,1)}
.hg-daily-trigger:hover .hg-daily-mark-tiny{animation:hg-daily-mark-twinkle-sm 1.15s cubic-bezier(.3,.8,.3,1) .1s}
.hg-daily-badge{background:linear-gradient(150deg,color-mix(in srgb,var(--dsw-alias-brand-primary) 72%,#ffd68a),var(--dsw-alias-brand-primary));box-shadow:0 2px 6px color-mix(in srgb,var(--dsw-alias-brand-primary) 45%,transparent);font-weight:850}
/* Header mark gets a one-shot halo burst when the panel opens. */
.hg-daily-heading-icon.hg-daily-brand-host:after{content:"";position:absolute;inset:-7px;border-radius:22px;border:1.5px solid rgba(255,255,255,.66);opacity:0;pointer-events:none;animation:hg-daily-brand-burst .95s cubic-bezier(.2,.8,.3,1) .2s both}
/* Opening sequence: a short brand veil over the panel while the surface assembles. */
.hg-daily-splash{position:absolute;inset:0;z-index:40;display:grid;place-items:center;overflow:hidden;border-radius:inherit;pointer-events:none;background:radial-gradient(118% 92% at 50% 20%,#fffbf2 0%,#fdf1e3 48%,#f7e3d6 100%);animation:hg-daily-splash-lift .6s cubic-bezier(.5,0,.28,1) .16s both,hg-daily-splash-hide .01s step-end .78s forwards}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash{background:radial-gradient(118% 92% at 50% 20%,#241f40 0%,#1c1830 48%,#131120 100%)}
.hg-daily-splash-halo{position:absolute;width:232px;height:232px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,132,.55),rgba(255,196,132,0) 68%);animation:hg-daily-splash-halo .95s cubic-bezier(.2,.8,.3,1) both}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-halo{background:radial-gradient(circle,rgba(139,109,240,.6),rgba(139,109,240,0) 68%)}
.hg-daily-splash-core{position:relative;display:flex;flex-direction:column;align-items:center;animation:hg-daily-splash-core .74s cubic-bezier(.3,.85,.3,1) both}
.hg-daily-splash-badge{position:relative;display:grid;place-items:center;width:152px;height:152px}
.hg-daily-splash-ring{position:absolute;inset:0;border-radius:50%;border:1px solid rgba(231,111,81,.22);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5);animation:hg-daily-splash-ring .7s cubic-bezier(.3,.9,.3,1.1) both}
.hg-daily-splash-ring:before{content:"";position:absolute;inset:-1px;border-radius:50%;background:conic-gradient(from -90deg,rgba(231,111,81,.92),rgba(255,177,109,.34) 34%,transparent 58%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 2px));animation:hg-daily-splash-arc .8s cubic-bezier(.4,0,.3,1) both}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-ring{border-color:rgba(196,181,253,.3);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-ring:before{background:conic-gradient(from -90deg,rgba(196,181,253,.95),rgba(244,114,182,.4) 34%,transparent 58%)}
.hg-daily-splash-mark{position:relative;z-index:1;display:inline-flex;filter:drop-shadow(0 12px 24px rgba(240,124,84,.34));animation:hg-daily-splash-mark .64s cubic-bezier(.2,1.05,.35,1.2) both}
.hg-daily-splash-word{margin-top:22px;color:#8c4a34;font-size:16px;font-weight:800;line-height:1.2;letter-spacing:.4em;text-indent:.4em;white-space:nowrap;animation:hg-daily-splash-word .7s cubic-bezier(.3,.9,.3,1) .06s both}
.hg-daily-splash-latin{margin-top:9px;color:#bb8e77;font-size:8px;font-weight:800;line-height:1.2;letter-spacing:.46em;text-indent:.46em;white-space:nowrap;animation:hg-daily-splash-word .78s cubic-bezier(.3,.9,.3,1) .14s both}
.hg-daily-splash-latin:after{content:"";display:block;width:24px;height:1px;margin:11px auto 0;background:linear-gradient(90deg,transparent,rgba(180,110,80,.55),transparent)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-word{color:#f3e8ff}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-latin{color:#b9afd0}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-splash-latin:after{background:linear-gradient(90deg,transparent,rgba(196,181,253,.55),transparent)}
.hg-daily-panel>.hg-daily-header{animation:hg-daily-panel-rise .5s cubic-bezier(.22,.9,.28,1) .12s backwards}
.hg-daily-panel>.hg-daily-tabs{animation:hg-daily-panel-rise .5s cubic-bezier(.22,.9,.28,1) .19s backwards}
.hg-daily-panel[data-hg-intro="true"]:not([data-dir])>.hg-daily-view{animation:hg-daily-panel-rise .56s cubic-bezier(.22,.9,.28,1) .25s backwards}
.hg-daily-scrim{animation:hg-daily-scrim-in .34s ease-out both}
@keyframes hg-daily-sheen{0%{opacity:0;transform:translateX(0) skewX(-18deg)}14%{opacity:1}100%{opacity:0;transform:translateX(330%) skewX(-18deg)}}
@keyframes hg-daily-mark-twinkle{0%,100%{transform:scale(1) rotate(0)}38%{transform:scale(1.16) rotate(9deg)}70%{transform:scale(.95) rotate(-4deg)}}
@keyframes hg-daily-mark-twinkle-sm{0%,100%{transform:scale(1);opacity:.92}45%{transform:scale(1.32);opacity:1}72%{transform:scale(.86);opacity:.7}}
@keyframes hg-daily-brand-burst{0%{opacity:0;transform:scale(.72)}26%{opacity:.9}100%{opacity:0;transform:scale(1.44)}}
@keyframes hg-daily-splash-lift{0%{opacity:1;transform:scale(1)}72%{opacity:0}100%{opacity:0;transform:scale(1.045)}}
@keyframes hg-daily-splash-hide{to{visibility:hidden}}
@keyframes hg-daily-splash-halo{0%{opacity:0;transform:scale(.42)}30%{opacity:1}100%{opacity:0;transform:scale(1.42)}}
@keyframes hg-daily-splash-core{0%{opacity:0;transform:translateY(12px) scale(.93)}26%{opacity:1;transform:translateY(0) scale(1)}62%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-10px) scale(1.04)}}
@keyframes hg-daily-splash-ring{0%{opacity:0;transform:scale(.74)}45%{opacity:1}100%{opacity:.9;transform:scale(1)}}
@keyframes hg-daily-splash-arc{0%{opacity:0;transform:rotate(-46deg)}34%{opacity:1}100%{opacity:.5;transform:rotate(238deg)}}
@keyframes hg-daily-splash-mark{0%{opacity:0;transform:scale(.6) rotate(-12deg)}58%{opacity:1;transform:scale(1.04) rotate(1deg)}100%{opacity:1;transform:scale(1)}}
@keyframes hg-daily-splash-word{0%{opacity:0;transform:translateY(7px);letter-spacing:.92em}100%{opacity:1;transform:none}}
@keyframes hg-daily-panel-rise{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:none}}
@keyframes hg-daily-scrim-in{0%{opacity:0}100%{opacity:1}}
@media (prefers-reduced-motion:reduce){.hg-daily-trigger,.hg-daily-trigger-icon,.hg-daily-trigger-icon:after,.hg-daily-heading-icon.hg-daily-brand-host:after,.hg-daily-splash,.hg-daily-splash-halo,.hg-daily-splash-core,.hg-daily-splash-ring,.hg-daily-splash-ring:before,.hg-daily-splash-mark,.hg-daily-splash-word,.hg-daily-splash-latin,.hg-daily-scrim,.hg-daily-panel>.hg-daily-header,.hg-daily-panel>.hg-daily-tabs,.hg-daily-panel>.hg-daily-view,.hg-daily-mark-spark,.hg-daily-mark-tiny{animation:none!important;transform:none!important;letter-spacing:initial}.hg-daily-splash{display:none!important}.hg-daily-trigger:active{transform:none!important}}
/* Header with a sky: light dust, a horizon glow that follows the hour, and a rotating line of hope. */
.hg-daily-header{display:flex;flex-direction:column;align-items:stretch;gap:10px}
.hg-daily-header-row{position:relative;z-index:2;display:flex;align-items:center;gap:12px;min-width:0}
.hg-daily-header-decor{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
.hg-daily-header-decor:before{content:"";position:absolute;left:-12%;right:-12%;bottom:-46%;height:132%;background:radial-gradient(68% 120% at 16% 116%,var(--hg-sky-glow,rgba(255,214,170,.6)),transparent 72%)}
.hg-daily-header-decor:after{content:"";position:absolute;top:-55%;bottom:-55%;left:-58%;width:44%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.44),transparent);opacity:0;transform:rotate(0.001deg) skewX(-16deg);animation:hg-daily-sky-sheen 22s cubic-bezier(.45,0,.55,1) 2s infinite}
.hg-daily-header-decor i{position:absolute;display:block;width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 0 7px rgba(255,226,170,.9);opacity:0;animation:hg-daily-mote 18s ease-in-out infinite}
.hg-daily-header-decor i:nth-child(1){left:11%;bottom:3px;animation-duration:19s;animation-delay:-1s}
.hg-daily-header-decor i:nth-child(2){left:34%;bottom:6px;width:2px;height:2px;animation-duration:23s;animation-delay:-7s}
.hg-daily-header-decor i:nth-child(3){left:58%;bottom:2px;animation-duration:16s;animation-delay:-12s}
.hg-daily-header-decor i:nth-child(4){left:79%;bottom:5px;width:2px;height:2px;animation-duration:21s;animation-delay:-4s}
.hg-daily-header-decor i:nth-child(5){left:47%;bottom:8px;animation-duration:26s;animation-delay:-17s}
.hg-daily-header[data-hg-sky="dawn"]{--hg-sky-glow:rgba(255,205,158,.72)}
.hg-daily-header[data-hg-sky="morning"]{--hg-sky-glow:rgba(255,238,186,.52)}
.hg-daily-header[data-hg-sky="afternoon"]{--hg-sky-glow:rgba(255,223,196,.58)}
.hg-daily-header[data-hg-sky="dusk"]{--hg-sky-glow:rgba(255,188,164,.66)}
.hg-daily-header[data-hg-sky="night"]{--hg-sky-glow:rgba(206,214,255,.52)}
.hg-daily-cheer{position:relative;z-index:2;display:flex;align-items:center;gap:8px;width:100%;min-height:32px;padding:7px 8px 7px 10px;border:1px solid rgba(255,255,255,.62);border-radius:12px;background:rgba(255,255,255,.44);color:#7d5140;font:inherit;text-align:left;cursor:pointer;overflow:hidden;transition:background-color .2s ease,border-color .2s ease,box-shadow .2s ease}
.hg-daily-cheer:hover{background:rgba(255,255,255,.66);border-color:rgba(255,255,255,.9);box-shadow:0 4px 12px rgba(196,132,98,.14)}
.hg-daily-cheer:focus-visible{outline:2px solid rgba(231,111,81,.75);outline-offset:2px}
.hg-daily-cheer-mark{display:inline-flex;flex:none;color:#e2804d;filter:drop-shadow(0 0 5px rgba(255,186,120,.55));animation:hg-daily-cheer-spark 5.5s ease-in-out infinite}
.hg-daily-cheer-text{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;min-width:0;flex:1;overflow:hidden;font-size:12.5px;font-weight:620;line-height:1.5;letter-spacing:.01em;animation:hg-daily-cheer-in .6s cubic-bezier(.2,.9,.3,1) both}
.hg-daily-cheer-next{display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:7px;background:rgba(255,255,255,.5);color:#a8785f;flex:none;opacity:.55;transition:opacity .18s ease,transform .35s cubic-bezier(.2,.9,.3,1.4)}
.hg-daily-cheer:hover .hg-daily-cheer-next{opacity:1;transform:rotate(180deg)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-cheer{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.13);color:#ecdfd0}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-cheer:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.22);box-shadow:0 4px 14px rgba(0,0,0,.28)}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-cheer-mark{color:#f9d68c;filter:drop-shadow(0 0 6px rgba(249,214,140,.5))}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-cheer-next{background:rgba(255,255,255,.09);color:#cfc3e6}
.hg-daily-panel[data-hg-appearance="dark"] .hg-daily-header-decor i{background:rgba(240,226,255,.95);box-shadow:0 0 7px rgba(196,181,253,.9)}
@keyframes hg-daily-mote{0%{opacity:0;transform:translateY(0) scale(.6)}14%{opacity:.9}62%{opacity:.45}100%{opacity:0;transform:translateY(-64px) scale(1.05)}}
@keyframes hg-daily-sky-sheen{0%,74%{opacity:0;transform:rotate(0.001deg) translateX(0) skewX(-16deg)}80%{opacity:.85}100%{opacity:0;transform:rotate(0.001deg) translateX(360%) skewX(-16deg)}}
@keyframes hg-daily-cheer-in{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}
@keyframes hg-daily-cheer-spark{0%,100%{opacity:.85;transform:scale(1) rotate(0)}45%{opacity:1;transform:scale(1.16) rotate(18deg)}}
@media (max-width:520px){.hg-daily-cheer-text{font-size:11.5px}}
@media (prefers-reduced-motion:reduce){.hg-daily-header-decor i,.hg-daily-header-decor:after,.hg-daily-cheer-mark,.hg-daily-cheer-text,.hg-daily-cheer-next{animation:none!important}}
/* Switching: no page snapshots at all. Only the freshly mounted content runs one short
   opacity/transform animation, so switching stays as cheap as a normal re-render. */
.hg-daily-panel[data-dir="forward"]>.hg-daily-view{animation:hg-daily-enter-right .24s cubic-bezier(.22,.9,.28,1) backwards}
.hg-daily-panel[data-dir="back"]>.hg-daily-view{animation:hg-daily-enter-left .24s cubic-bezier(.22,.9,.28,1) backwards}
.hg-daily-panel[data-mode-dir="forward"] .hg-daily-mode{animation:hg-daily-enter-right .26s cubic-bezier(.22,.9,.28,1) backwards}
.hg-daily-panel[data-mode-dir="back"] .hg-daily-mode{animation:hg-daily-enter-left .26s cubic-bezier(.22,.9,.28,1) backwards}
.hg-daily-groups{animation:hg-daily-enter-soft .22s cubic-bezier(.22,.9,.28,1) backwards}
.hg-daily-view[data-hg-view="templates"] :is(.hg-daily-section-title,.hg-daily-template-list,.hg-daily-plan-head,.hg-daily-plan-group,.hg-daily-empty-compact){animation:hg-daily-enter-soft .24s cubic-bezier(.22,.9,.28,1) backwards}
@keyframes hg-daily-enter-right{0%{opacity:0;transform:translateX(16px)}55%{opacity:1}100%{opacity:1;transform:none}}
@keyframes hg-daily-enter-left{0%{opacity:0;transform:translateX(-16px)}55%{opacity:1}100%{opacity:1;transform:none}}
@keyframes hg-daily-enter-soft{0%{opacity:0;transform:translateY(6px)}58%{opacity:1}100%{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.hg-daily-panel[data-dir]>.hg-daily-view,.hg-daily-panel[data-mode-dir] .hg-daily-mode,.hg-daily-groups,.hg-daily-view[data-hg-view="templates"] :is(.hg-daily-section-title,.hg-daily-template-list,.hg-daily-plan-head,.hg-daily-plan-group,.hg-daily-empty-compact){animation:none!important}}
`

    function createExternalStore(initial) {
      let state = initial
      const listeners = new Set()
      return {
        getSnapshot: () => state,
        subscribe(listener) {
          listeners.add(listener)
          return () => listeners.delete(listener)
        },
        set(patch) {
          const next = typeof patch === 'function' ? patch(state) : { ...state, ...patch }
          if (Object.is(next, state)) return
          state = next
          for (const listener of listeners) listener()
        },
      }
    }

    const panelStore = createExternalStore({ open: false, board: null, todayBoard: null, reviewOpenNonce: 0 })
    const localeStore = createExternalStore(0)

    function usePanelStore() {
      return React.useSyncExternalStore(panelStore.subscribe, panelStore.getSnapshot, panelStore.getSnapshot)
    }

    function useLocaleRevision() {
      return React.useSyncExternalStore(localeStore.subscribe, localeStore.getSnapshot, localeStore.getSnapshot)
    }

    function interpolate(template, values = {}) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) => values[key] === undefined ? match : String(values[key]))
    }

    async function readResponse(response) {
      const text = await response.text()
      let data
      try {
        data = JSON.parse(text)
      } catch {
        throw new Error('服务器返回了无法解析的数据')
      }
      if (!response.ok || !data.ok) throw new Error(data.error || `请求失败（${response.status}）`)
      return data
    }

    async function loadBoard(date) {
      if (date) {
        const response = await fetch('/api/daily-tasks', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ action: 'list', date }),
        })
        return (await readResponse(response)).board
      }
      const response = await fetch('/api/daily-tasks', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      return (await readResponse(response)).board
    }

    async function exportBoard() {
      const response = await fetch('/api/daily-tasks/export', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      return (await readResponse(response)).data
    }

    async function restoreBoard(board) {
      const response = await fetch('/api/daily-tasks/restore', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ board }),
      })
      return (await readResponse(response)).board
    }

    async function mutateBoard(body) {
      const response = await fetch('/api/daily-tasks', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
      })
      return (await readResponse(response)).board
    }

    async function claimDailyReview() {
      const response = await fetch('/api/daily-tasks', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ action: 'dailyReview_claim' }),
      })
      return readResponse(response)
    }

    async function loadSyncStatus() {
      const response = await fetch('/api/daily-tasks/sync', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      return (await readResponse(response)).status
    }

    async function callSync(path, body) {
      const response = await fetch(`/api/daily-tasks/sync/${path}`, {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body ?? {}),
      })
      return (await readResponse(response)).status
    }

    function IconCheck({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M5 12.5l4.2 4.2L19 7', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    // Brand mark: a bevelled amber-coral gem holding a four-point "gleam".
    // Colours ride on CSS variables so the mark can turn violet in the dark theme.
    function BrandMark({ size = 24, className = '' }) {
      return h('svg', {
        width: size,
        height: size,
        viewBox: '0 0 64 64',
        fill: 'none',
        'aria-hidden': true,
        'data-hg-brand-mark': '',
        className: className ? `hg-daily-brand-mark ${className}` : 'hg-daily-brand-mark',
      },
        h('defs', null,
          h('linearGradient', { id: 'hgBrandBase', x1: '9', y1: '3', x2: '55', y2: '61', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: 'var(--hg-mark-top,#ffd06b)' } }),
            h('stop', { offset: '0.48', style: { stopColor: 'var(--hg-mark-mid,#ff9a5c)' } }),
            h('stop', { offset: '1', style: { stopColor: 'var(--hg-mark-low,#ee5b4d)' } })),
          h('linearGradient', { id: 'hgBrandDepth', x1: '32', y1: '30', x2: '32', y2: '61', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: '#7a2b1c', stopOpacity: '0' } }),
            h('stop', { offset: '1', style: { stopColor: '#7a2b1c', stopOpacity: '0.26' } })),
          h('radialGradient', { id: 'hgBrandSheen', cx: '22', cy: '16', r: '30', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: '#ffffff', stopOpacity: '0.62' } }),
            h('stop', { offset: '0.55', style: { stopColor: '#ffffff', stopOpacity: '0.16' } }),
            h('stop', { offset: '1', style: { stopColor: '#ffffff', stopOpacity: '0' } })),
          h('linearGradient', { id: 'hgBrandRim', x1: '12', y1: '58', x2: '52', y2: '8', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: '#ffffff', stopOpacity: '0.1' } }),
            h('stop', { offset: '0.45', style: { stopColor: '#ffffff', stopOpacity: '0.5' } }),
            h('stop', { offset: '1', style: { stopColor: '#ffffff', stopOpacity: '0.95' } })),
          h('linearGradient', { id: 'hgBrandSpark', x1: '30', y1: '11', x2: '30', y2: '45', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: '#fffdf6' } }),
            h('stop', { offset: '1', style: { stopColor: 'var(--hg-mark-spark,#ffe6a6)' } }))),
        h('rect', { x: 3.5, y: 3.5, width: 57, height: 57, rx: 18.5, fill: 'url(#hgBrandBase)' }),
        h('rect', { x: 3.5, y: 3.5, width: 57, height: 57, rx: 18.5, fill: 'url(#hgBrandDepth)' }),
        h('rect', { x: 3.5, y: 3.5, width: 57, height: 57, rx: 18.5, fill: 'url(#hgBrandSheen)' }),
        h('rect', { x: 4.45, y: 4.45, width: 55.1, height: 55.1, rx: 17.6, stroke: 'url(#hgBrandRim)', strokeWidth: 1.3 }),
        h('path', { d: 'M30 12.5Q33.2 23.3 44 26.5Q33.2 29.7 30 40.5Q26.8 29.7 16 26.5Q26.8 23.3 30 12.5Z', fill: 'url(#hgBrandSpark)', className: 'hg-daily-mark-spark' }),
        h('path', { d: 'M45.5 39Q46.9 43.1 51 44.5Q46.9 45.9 45.5 50Q44.1 45.9 40 44.5Q44.1 43.1 45.5 39Z', fill: '#fff8e2', fillOpacity: 0.92, className: 'hg-daily-mark-tiny' }))
    }

    function IconTasks({ size = 20 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 5, y: 4, width: 14, height: 17, rx: 3, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('path', { d: 'M9 3.5h6M8.5 9l1.6 1.6L13.5 8M8.5 15h7', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconPlus({ size = 15 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M12 5v14M5 12h14', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }))
    }

    function IconClose({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M6 6l12 12M18 6L6 18', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }))
    }

    function IconEdit({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M14.5 5.5L18.5 9.5M5 19l1-4L16.2 4.8a1.7 1.7 0 012.4 0l.6.6a1.7 1.7 0 010 2.4L9 18l-4 1z', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconTrash({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M4.5 7h15M9 7V4.5h6V7M7 7l.8 12h8.4L17 7M10 10.5v5.5M14 10.5v5.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconRepeat({ size = 11 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M17 3l3 3-3 3M20 6H8a4 4 0 00-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 004-4v-1', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconChevron({ size = 13 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M6 9l6 6 6-6', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconFolder({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M3.5 7.5A2.5 2.5 0 016 5h4l2 2h6A2.5 2.5 0 0120.5 9.5v8A2.5 2.5 0 0118 20H6a2.5 2.5 0 01-2.5-2.5v-10z', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
        h('path', { d: 'M8 13h8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function IconCarry({ size = 13 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M5 12h14M13 6l6 6-6 6', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconSun({ size = 15 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 4, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('path', { d: 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }))
    }

    function IconHistory({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M3.5 12a8.5 8.5 0 108.5-8.5A8.4 8.4 0 005.7 6', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }),
        h('path', { d: 'M3.5 3.5V7H7M12 7.5V12l3 2', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconChart({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M5 20V10M12 20V4M19 20v-7', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }))
    }

    function IconTemplate({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 4, y: 4, width: 16, height: 16, rx: 3, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { d: 'M8 9h8M8 13h5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function IconDownload({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M12 3v12M7 10l5 5 5-5M4 20h16', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconUpload({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M12 16V4M7 9l5-5 5 5M4 20h16', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconLeft({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M15 5l-7 7 7 7', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconRight({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M9 5l7 7-7 7', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconCalendar({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 4, y: 5.5, width: 16, height: 15, rx: 3, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { d: 'M8 3.5v4M16 3.5v4M4 10h16M8 14h2M14 14h2M8 17h2', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function IconClock({ size = 13 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 8.5, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('path', { d: 'M12 7.5V12l3 2', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconBell({ size = 15 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M6 10a6 6 0 1112 0v5l1.5 2H4.5L6 15v-5zM10 20h4', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconSettings({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 3, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', { d: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }))
    }

    function IconLink({ size = 15 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M9.5 14.5l5-5M8 16l-1 1a3.5 3.5 0 01-5-5l4-4a3.5 3.5 0 015 0M16 8l1-1a3.5 3.5 0 015 5l-4 4a3.5 3.5 0 01-5 0', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconNote({ size = 16 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M6 3.5h9l4 4V20a1 1 0 01-1 1H6a1 1 0 01-1-1V4.5a1 1 0 011-1z', stroke: 'currentColor', strokeWidth: 1.6, strokeLinejoin: 'round' }),
        h('path', { d: 'M14.5 3.5V8H19M8.5 12h7M8.5 16h5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }))
    }

    function IconSearch({ size = 14 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 10.5, cy: 10.5, r: 6.5, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('path', { d: 'M15.5 15.5L21 21', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' }))
    }

    function IconMoon({ size = 15 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M20 15.5A8.5 8.5 0 018.5 4 8.5 8.5 0 1020 15.5z', stroke: 'currentColor', strokeWidth: 1.7, strokeLinejoin: 'round' }))
    }

    function IconSpark({ size = 12 }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M12 2.2Q13.5 9.3 20.8 12Q13.5 14.7 12 21.8Q10.5 14.7 3.2 12Q10.5 9.3 12 2.2Z', fill: 'currentColor' }))
    }

    // 头部寄语：本地语料，按「日期 + 语言 + 轮次」确定性洗牌，一天之内不重复，
    // 每 9 秒自动翻一句，也可以点一下立刻换。
    // 配比：约六成讲「开始、做完、收尾」，四成是带出处的文学句子，交替出现避免单调。
    const CHEER_LINES = {
      zh: [
        '先做五分钟，剩下的交给惯性。',
        '你不需要准备好，你需要开始。',
        '完成比完美更接近你想要的结果。',
        '今天只赢一件小事，也算赢。',
        '清单不是用来吓人的，是用来一件件划掉的。',
        '手上这一件，做完再说下一件。',
        '拖延常常不是懒，是怕——先做最不重要的第一步。',
        '别用计划代替行动。',
        '你缺的不是时间，是不被打断的两小时。',
        '你不需要更努力，你需要更具体。',
        '焦虑大多来自还没开始。',
        '把最难的那件放在早上，剩下的都好办。',
        '把待办清单变短，比把它变长更值得庆祝。',
        '完成一件，胜过规划十件。',
        '事情一件件做，日子一天天过，都急不来。',
        '先做最丑的那一版，再改好看。',
        '你若瞄准月亮，即使迷失，也会落在星河之间。',
        '凡是过往，皆为序章。—— 莎士比亚',
        '满地都是六便士，他却抬头看见了月亮。—— 毛姆',
        '我们都在阴沟里，但仍有人仰望星空。—— 王尔德',
        '所谓无底深渊，下去，也是前程万里。—— 木心',
        '沉舟侧畔千帆过，病树前头万木春。—— 刘禹锡',
        '长风破浪会有时，直挂云帆济沧海。—— 李白',
        '山重水复疑无路，柳暗花明又一村。—— 陆游',
        '心之所向，素履以往。—— 七堇年',
        '认清生活真相后，依然热爱生活。—— 罗曼·罗兰',
      ],
      en: [
        'Done is better than perfect.',
        'Motivation follows action.',
        'You fall to the level of your systems, not your goals.',
        'If it takes less than two minutes, do it now.',
        'One thing at a time, and that thing done well.',
        'A year from now you may wish you had started today.',
        'Rest is part of the work.',
        'Shoot for the moon. Even if you miss, you will land among the stars.',
        'All the past is but a prologue. — Shakespeare',
        'We are all in the gutter, but some of us are looking at the stars. — Wilde',
        'The wound is the place where the light enters you. — Rumi',
        'Not all those who wander are lost. — Tolkien',
      ],
    }

    function cheerSeed(text) {
      let hash = 2166136261
      for (let index = 0; index < text.length; index += 1) {
        hash ^= text.charCodeAt(index)
        hash = Math.imul(hash, 16777619)
      }
      return hash >>> 0
    }

    function seededOrder(length, seed) {
      const order = Array.from({ length }, (_, index) => index)
      let state = seed || 1
      const next = () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0
        return state / 4294967296
      }
      for (let index = length - 1; index > 0; index -= 1) {
        const target = Math.floor(next() * (index + 1))
        const swap = order[index]
        order[index] = order[target]
        order[target] = swap
      }
      return order
    }

    // 一天里的光：清晨、上午、午后、黄昏、夜晚，色调跟着时间轻轻变化。
    function skyPhase(now = new Date()) {
      const hour = now.getHours()
      if (hour >= 5 && hour < 9) return 'dawn'
      if (hour >= 9 && hour < 12) return 'morning'
      if (hour >= 12 && hour < 17) return 'afternoon'
      if (hour >= 17 && hour < 21) return 'dusk'
      return 'night'
    }

    function CheerLine({ t, locale, today }) {
      const lines = CHEER_LINES[locale === 'en' ? 'en' : 'zh'] ?? CHEER_LINES.zh
      const total = lines.length
      // 起始句按当前时间错开，避免每次打开都看到同一句。
      const [cursor, setCursor] = React.useState(() => Math.floor(Date.now() / 180000) % total)
      const advance = React.useCallback(() => setCursor((current) => current + 1), [])
      React.useEffect(() => {
        const timer = window.setInterval(advance, 9000)
        return () => window.clearInterval(timer)
      }, [advance])
      const cycle = Math.floor(cursor / total)
      const slot = cursor % total
      // 洗牌由「日期 + 语言 + 轮次」决定：当天内不重复，走完一轮换一套新顺序。
      const order = seededOrder(total, cheerSeed(`${today}:${locale}:${cycle}`))
      if (cycle > 0) {
        const previous = seededOrder(total, cheerSeed(`${today}:${locale}:${cycle - 1}`))
        if (order[0] === previous[total - 1] && total > 1) {
          const swap = order[1]
          order[1] = order[0]
          order[0] = swap
        }
      }
      const phrase = lines[order[slot]] ?? lines[0]
      return h('button', {
        type: 'button',
        className: 'hg-daily-cheer',
        'data-hg-cheer': String(slot),
        title: t('cheerNext'),
        'aria-label': `${phrase} · ${t('cheerNext')}`,
        onClick: advance,
      },
        h('span', { className: 'hg-daily-cheer-mark', 'aria-hidden': true }, h(IconSpark, { size: 12 })),
        h('span', { key: `${order[slot]}:${slot}`, className: 'hg-daily-cheer-text' }, phrase),
        h('span', { className: 'hg-daily-cheer-next', 'aria-hidden': true }, h(IconRepeat, { size: 11 })))
    }

    const FIXED_CATEGORIES = [
      { id: 'life', icon: '🧹', tone: 'success', custom: false },
      { id: 'course', icon: '📚', tone: 'brand', custom: false },
      { id: 'self', icon: '🧠', tone: 'warn', custom: false },
      { id: 'other', icon: '📌', tone: 'idle', custom: false },
    ]
    const TONE_TOKEN = {
      brand: 'var(--dsw-alias-brand-primary)',
      success: 'var(--dsw-alias-state-success-primary)',
      warn: 'var(--dsw-alias-state-warn-primary)',
      idle: 'var(--dsw-alias-state-idle-primary)',
      error: 'var(--dsw-alias-state-error-primary)',
    }
    const TONE_ORDER = ['brand', 'success', 'warn', 'idle', 'error']

    function categoriesOf(board) {
      const dismissed = new Set((Array.isArray(board?.dismissedAutoCategories) ? board.dismissedAutoCategories : []).map((name) => String(name).trim().toLocaleLowerCase('zh-CN')))
      const custom = Array.isArray(board?.categories) ? board.categories.filter((category) => category?.custom && !dismissed.has(String(category.name).trim().toLocaleLowerCase('zh-CN'))) : []
      return [...FIXED_CATEGORIES, ...custom]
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
    function localCategoryIcon(name) {
      const raw = String(name ?? '').normalize('NFKC').trim()
      const explicit = raw.match(/^(\p{Extended_Pictographic}\uFE0F?)/u)?.[1]
      if (explicit) return explicit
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

    function categoryMeta(board, id) {
      return categoriesOf(board).find((category) => category.id === id) ?? FIXED_CATEGORIES[3]
    }

    function categoryLabel(category, t) {
      return category?.custom ? category.name : t(`category.${category?.id ?? 'other'}`)
    }

    function categoryStyle(category) {
      return { '--hg-category-color': TONE_TOKEN[category?.tone] ?? TONE_TOKEN.brand }
    }

    function taskCategory(task, board) {
      return categoriesOf(board).some((category) => category.id === task?.category) ? task.category : 'other'
    }

    function plainGoalTitle(value, t) {
      const text = String(value ?? '').replace(/^(?:\p{Extended_Pictographic}\uFE0F?\s*)+/u, '').trimStart()
      return text || t('untitledGoal')
    }

    const DUE_NOTIFY_KEY = 'hungerg-daily-goals:notified-due'
    function loadNotifiedDue() {
      try {
        if (typeof localStorage === 'undefined') return new Set()
        return new Set(JSON.parse(localStorage.getItem(DUE_NOTIFY_KEY) || '[]'))
      } catch {
        return new Set()
      }
    }
    const notifiedDueIds = loadNotifiedDue()
    function rememberNotifiedDue(key) {
      notifiedDueIds.add(key)
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(DUE_NOTIFY_KEY, JSON.stringify([...notifiedDueIds].slice(-500)))
      } catch {}
    }

    function localDateKey() {
      const now = new Date()
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    }

    function reviewNotificationBody(board, t) {
      const summary = board?.reviewSummary ?? { completed: 0, total: 0, progress: 0, remaining: 0, unfinished: [] }
      const done = (Array.isArray(board?.tasks) ? board.tasks : []).filter((task) => task.completed).map((task) => plainGoalTitle(task.title, t)).slice(0, 5)
      const unfinished = (summary.unfinished ?? []).slice(0, 8)
      return [
        interpolate(t('reviewProgressLine'), { done: summary.completed ?? 0, total: summary.total ?? 0, progress: summary.progress ?? 0, remaining: summary.remaining ?? 0 }),
        done.length > 0 ? interpolate(t('reviewDoneLine'), { items: done.join('、') }) : t('reviewEmptyDoneLine'),
        unfinished.length > 0 ? interpolate(t('reviewRemainingLine'), { items: unfinished.join('、') }) : t('reviewEmptyRemainingLine'),
        `${t('reviewPrompt1')} ${t('reviewPrompt2')} ${t('reviewPrompt3')}`,
      ].join('\n')
    }

    async function maybeNotify(board, t) {
      const NotificationCtor = window.Notification
      const granted = NotificationCtor && NotificationCtor.permission === 'granted'
      if (board?.settings?.reminders?.enabled && granted) {
        for (const task of board.reminderDue ?? []) {
          const key = `${task.id}|${task.dueAt ?? ''}`
          if (notifiedDueIds.has(key)) continue
          try {
            new NotificationCtor(t('reminderTitle'), { body: plainGoalTitle(task.title, t) })
            rememberNotifiedDue(key)
          } catch {}
        }
      }
      const review = board?.settings?.dailyReview
      const now = new Date()
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      const today = localDateKey()
      const canDeliverReview = granted || (board?.settings?.sync?.feishu?.enabled && board.settings?.sync?.feishu?.authorizedAt)
      if (review?.enabled && canDeliverReview && review.lastPreviewDate !== today && currentTime >= review.time) {
        const claim = await claimDailyReview()
        if (!claim.claimed) return
        const current = panelStore.getSnapshot()
        panelStore.set({ todayBoard: claim.board, board: current.open && current.board?.isToday ? claim.board : current.board })
        if (granted) {
          try {
            const notification = new NotificationCtor(t('reviewPreview'), { body: reviewNotificationBody(claim.board, t) })
            notification.onclick = () => {
              try { window.focus() } catch {}
              panelStore.set({ open: true, reviewOpenNonce: panelStore.getSnapshot().reviewOpenNonce + 1 })
            }
          } catch {}
        }
        if (claim.board.settings?.sync?.feishu?.enabled && claim.board.settings?.sync?.feishu?.authorizedAt) {
          callSync('push', { scope: 'review' }).catch(() => {})
        }
      }
    }

    function FooterAction({ t }) {
      const state = usePanelStore()
      useLocaleRevision()
      const stats = state.todayBoard?.stats
      const remaining = stats?.remaining ?? 0
      const reminderCount = state.todayBoard?.reminderDue?.length ?? 0

      React.useEffect(() => {
        let cancelled = false
        const refresh = () => loadBoard()
          .then((board) => {
            if (cancelled) return
            const current = panelStore.getSnapshot()
            panelStore.set({ todayBoard: board, board: current.open ? current.board : board })
            maybeNotify(board, t).catch(() => {})
          })
          .catch(() => {})
        refresh()
        const timer = window.setInterval(refresh, 30000)
        return () => {
          cancelled = true
          window.clearInterval(timer)
        }
      }, [t])

      return h('button', {
        type: 'button',
        className: 'hg-daily-trigger',
        'data-hg-daily-trigger': 'true',
        'data-reminder': String(reminderCount > 0),
        'aria-label': reminderCount > 0 ? `${t('open')} · ${interpolate(t('reminderDue'), { count: reminderCount })}` : t('open'),
        'aria-haspopup': 'dialog',
        'aria-expanded': state.open,
        title: t('open'),
        onClick: () => panelStore.set({ open: !state.open }),
      },
        h('span', { className: 'hg-daily-trigger-icon' }, h(BrandMark, { size: 23 })),
        h('span', { className: 'hg-daily-badge', 'data-zero': String(remaining === 0), 'aria-hidden': true }, remaining))
    }

    function TaskRow({ task, board, t, busy, completing = false, added = false, pendingDelete, onToggle, onEdit, onDelete, onCancelDelete, onSaveTemplate, readOnly = false }) {
      const category = categoryMeta(board, taskCategory(task, board))
      return h('div', { className: 'hg-daily-row', role: 'listitem', 'data-completed': String(task.completed), 'data-completing': String(completing), 'data-added': String(added), 'data-readonly': String(readOnly), 'data-task-id': task.id, style: categoryStyle(category) },
        h('button', {
          type: 'button',
          className: 'hg-daily-check',
          'data-hg-task-check': '',
          role: 'checkbox',
          'aria-checked': task.completed,
          'aria-label': `${plainGoalTitle(task.title, t)} · ${task.completed ? t('reopened') : t('completed')}`,
          disabled: busy || completing || readOnly,
          onClick: () => { if (!readOnly) onToggle(task) },
        }, h(IconCheck, { size: 13 })),
        h('div', { className: 'hg-daily-task-main' },
          readOnly
            ? h('span', { className: 'hg-daily-task-title' }, plainGoalTitle(task.title, t))
            : h('button', { type: 'button', className: 'hg-daily-task-title', 'data-hg-task-title': '', disabled: busy, onClick: () => onEdit(task) }, plainGoalTitle(task.title, t)),
          task.notes && h('p', { className: 'hg-daily-task-notes' }, task.notes),
          h('div', { className: 'hg-daily-task-meta' },
            task.priority !== 'normal' && h('span', { className: 'hg-daily-priority', 'data-priority': task.priority },
              h('span', { className: 'hg-daily-priority-dot', 'aria-hidden': true }), t(`priority.${task.priority}`)),
            task.repeat !== 'none' && h('span', { className: 'hg-daily-repeat' }, h(IconRepeat), t(`repeat.${task.repeat}`)),
            task.dueAt && h('span', { className: 'hg-daily-due' }, h(IconClock), interpolate(t('dueTime'), { time: formatDue(task.dueAt) })))),
        !readOnly && (pendingDelete
          ? h('div', { className: 'hg-daily-delete-confirm' },
              h('button', { type: 'button', className: 'hg-daily-confirm-button', disabled: busy, onClick: () => onDelete(task) }, t('confirmDelete')),
              h('button', { type: 'button', className: 'hg-daily-cancel-button', onClick: onCancelDelete }, t('cancel')))
          : h('div', { className: 'hg-daily-actions' },
              h('button', { type: 'button', className: 'hg-daily-icon-button', 'data-hg-task-template': '', 'aria-label': `${plainGoalTitle(task.title, t)} · ${t('saveAsTemplate')}`, title: t('saveAsTemplate'), disabled: busy, onClick: () => onSaveTemplate(task) }, h(IconTemplate)),
              h('button', { type: 'button', className: 'hg-daily-icon-button', 'data-hg-task-edit': '', 'aria-label': `${plainGoalTitle(task.title, t)} · ${t('edit')}`, title: t('edit'), disabled: busy, onClick: () => onEdit(task) }, h(IconEdit)),
              h('button', { type: 'button', className: 'hg-daily-icon-button', 'data-hg-task-delete': '', 'aria-label': `${plainGoalTitle(task.title, t)} · ${t('delete')}`, title: t('delete'), disabled: busy, onClick: () => onDelete(task) }, h(IconTrash)))))
    }

    function TaskEditor({ task, board, t, busy, initialDueAt, onSave, onDelete, onClose }) {
      const [title, setTitle] = React.useState(task?.title ?? '')
      const [notes, setNotes] = React.useState(task?.notes ?? '')
      const [category, setCategory] = React.useState(task?.categorySource === 'auto' ? 'auto' : taskCategory(task, board))
      const [priority, setPriority] = React.useState(task?.priority ?? 'normal')
      const [repeat, setRepeat] = React.useState(task?.repeat ?? 'none')
      const initialDue = toDateTimeLocal(task?.dueAt ?? initialDueAt)
      const [dueDate, setDueDate] = React.useState(initialDue.slice(0, 10))
      const [dueTime, setDueTime] = React.useState(initialDue.slice(11, 16))
      const [deleteArmed, setDeleteArmed] = React.useState(false)
      const categories = categoriesOf(board)

      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])

      const submit = (event) => {
        event.preventDefault()
        if (title.trim().length === 0 || busy) return
        onSave({ title: title.trim(), notes: notes.trim(), category, priority, repeat, dueAt: dueDate && dueTime ? new Date(`${dueDate}T${dueTime}:00`).toISOString() : null })
      }

      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('form', { className: 'hg-daily-editor', 'data-hg-task-editor': '', role: 'dialog', 'aria-modal': 'true', 'aria-label': task ? t('edit') : t('newTask'), onSubmit: submit },
          h('h3', { className: 'hg-daily-editor-title' }, task ? t('edit') : t('newTask')),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('title')),
            h('input', { className: 'hg-daily-input', 'data-hg-task-title-input': '', value: title, maxLength: 200, required: true, autoFocus: true, placeholder: t('titlePlaceholder'), onChange: (event) => setTitle(event.target.value) })),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('notes')),
            h('textarea', { className: 'hg-daily-textarea', value: notes, maxLength: 2000, placeholder: t('notesPlaceholder'), onChange: (event) => setNotes(event.target.value) })),
          h('div', { className: 'hg-daily-field-grid' },
            h('label', { className: 'hg-daily-field hg-daily-field-wide' },
              h('span', { className: 'hg-daily-label' }, t('dueAt')),
              h('div', { className: 'hg-daily-datetime-row' },
                h(DateField, { value: dueDate, onChange: setDueDate, label: t('dueAt'), calendar: true }),
                h(TimeField, { value: dueTime, onChange: setDueTime, label: t('dueAt') }))),
            h('label', { className: 'hg-daily-field hg-daily-field-wide' },
              h('span', { className: 'hg-daily-label' }, t('category')),
              h(SelectMenu, {
                value: category,
                onChange: setCategory,
                label: t('category'),
                options: [
                  { value: 'auto', label: t('category.auto'), icon: '🪄' },
                  ...categories.map((item) => ({ value: item.id, label: categoryLabel(item, t), icon: item.icon || '🏷️' })),
                ],
              })),
            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('priority')),
              h(SelectMenu, {
                value: priority,
                onChange: setPriority,
                label: t('priority'),
                options: [
                  { value: 'high', label: t('priority.high'), icon: '🔴' },
                  { value: 'normal', label: t('priority.normal'), icon: '🟡' },
                  { value: 'low', label: t('priority.low'), icon: '🟢' },
                ],
              })),
            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('repeat')),
              h(SelectMenu, {
                value: repeat,
                onChange: setRepeat,
                label: t('repeat'),
                options: [
                  { value: 'none', label: t('repeat.none'), icon: '—' },
                  { value: 'daily', label: t('repeat.daily'), icon: '🔁' },
                  { value: 'weekdays', label: t('repeat.weekdays'), icon: '🗓️' },
                ],
              }))),
          task && h('p', { className: 'hg-daily-delete-hint' }, t('deleteHint')),
          h('div', { className: 'hg-daily-editor-actions' },
            task && h('button', {
              type: 'button',
              className: 'hg-daily-button',
              'data-kind': 'danger',
              disabled: busy,
              onClick: () => {
                if (!deleteArmed) {
                  setDeleteArmed(true)
                  return
                }
                onDelete(task)
              },
            }, deleteArmed ? t('confirmDelete') : t('delete')),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('cancel')),
            h('button', { type: 'submit', className: 'hg-daily-button', 'data-hg-task-save': '', 'data-kind': 'primary', disabled: busy || title.trim().length === 0 }, t('save')))))
    }

    function CategoryManager({ board, t, busy, onClose, onSave, onDelete }) {
      const categories = categoriesOf(board)
      const custom = categories.filter((category) => category.custom)
      const [editingId, setEditingId] = React.useState('')
      const [name, setName] = React.useState('')
      const [icon, setIcon] = React.useState('')
      const iconTouchedRef = React.useRef(false)
      const [tone, setTone] = React.useState('brand')
      const [reassignTo, setReassignTo] = React.useState('other')
      const [deletingId, setDeletingId] = React.useState('')
      const [deleteArmed, setDeleteArmed] = React.useState(false)

      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])

      React.useEffect(() => {
        if (editingId || iconTouchedRef.current || name.trim().length < 2) return
        setIcon(localCategoryIcon(name.trim()))
      }, [name, editingId])

      const reset = () => {
        setEditingId('')
        setName('')
        setIcon('')
        iconTouchedRef.current = false
        setTone('brand')
        setDeletingId('')
        setDeleteArmed(false)
      }

      const startEdit = (category) => {
        setEditingId(category.id)
        setName(category.name)
        setIcon(category.icon || '')
        iconTouchedRef.current = true
        setTone(category.tone || 'brand')
        setDeletingId('')
        setDeleteArmed(false)
      }

      const submit = (event) => {
        event.preventDefault()
        if (name.trim().length === 0 || busy) return
        onSave(editingId
          ? { action: 'category_update', categoryId: editingId, name: name.trim(), ...(icon.trim() ? { icon: icon.trim() } : {}), tone }
          : { action: 'category_create', name: name.trim(), ...(icon.trim() ? { icon: icon.trim() } : {}), tone })
      }

      const remove = (category) => {
        if (!deleteArmed || deletingId !== category.id) {
          setDeletingId(category.id)
          setDeleteArmed(true)
          setReassignTo('other')
          return
        }
        onDelete({ action: 'category_delete', categoryId: category.id, reassignTo })
      }

      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('section', { className: 'hg-daily-category-manager', 'data-hg-category-manager': '', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('categoryManager') },
          h('h3', { className: 'hg-daily-editor-title' }, t('categoryManager')),
          h('p', { className: 'hg-daily-manager-hint' }, t('categoryManagerHint')),
          h('div', { className: 'hg-daily-fixed-list' }, categories.filter((category) => !category.custom).map((category) =>
            h('span', { key: category.id, className: 'hg-daily-fixed-item' }, `${category.icon} ${categoryLabel(category, t)}`))),
          custom.length === 0
            ? h('div', { className: 'hg-daily-manager-empty' }, t('noCustomCategories'))
            : h('div', { className: 'hg-daily-custom-list' }, custom.map((category) =>
                h('div', { key: category.id, className: 'hg-daily-custom-row', style: categoryStyle(category) },
                  h('span', { className: 'hg-daily-custom-glyph', 'aria-hidden': true }, category.icon || '🏷️'),
                  h('span', { className: 'hg-daily-custom-name' }, category.name),
                  h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('editCategory'), title: t('editCategory'), onClick: () => startEdit(category) }, h(IconEdit)),
                  h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('deleteCategory'), title: t('deleteCategory'), disabled: busy, onClick: () => remove(category) }, h(IconTrash))))),
          deleteArmed && h('div', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('categoryDeleteHint')),
            h(SelectMenu, {
              value: reassignTo,
              onChange: setReassignTo,
              label: t('moveTasksTo'),
              options: categories.filter((category) => category.id !== deletingId).map((category) => ({ value: category.id, label: categoryLabel(category, t), icon: category.icon || '🏷️' })),
            })),
          h('form', { className: 'hg-daily-manager-form', onSubmit: submit },
            h('h4', { className: 'hg-daily-manager-form-title' }, editingId ? t('editCategory') : t('createCategory')),
            h('div', { className: 'hg-daily-field-grid' },
              h('label', { className: 'hg-daily-field' },
                h('span', { className: 'hg-daily-label' }, t('categoryName')),
                h('input', { className: 'hg-daily-input', value: name, maxLength: 20, required: true, autoFocus: true, placeholder: t('categoryNamePlaceholder'), onChange: (event) => setName(event.target.value) })),
              h('label', { className: 'hg-daily-field' },
                h('span', { className: 'hg-daily-label' }, t('categoryIcon')),
                h('input', { className: 'hg-daily-input', value: icon, maxLength: 8, placeholder: t('categoryIconAuto'), onChange: (event) => { iconTouchedRef.current = true; setIcon(event.target.value) } }),
                h('span', { className: 'hg-daily-data-hint' }, t('categoryIconHint')))),
            h('div', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('categoryTone')),
              h('div', { className: 'hg-daily-tone-row' }, TONE_ORDER.map((value) =>
                h('button', { key: value, type: 'button', className: 'hg-daily-tone', style: categoryStyle({ tone: value }), 'aria-pressed': tone === value, onClick: () => setTone(value) },
                  h('span', { className: 'hg-daily-tone-dot', 'aria-hidden': true }), t(`tone${value[0].toUpperCase()}${value.slice(1)}`))))),
            h('div', { className: 'hg-daily-editor-actions' },
              editingId && h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: reset }, t('cancel')),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('close')),
              h('button', { type: 'submit', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy || name.trim().length === 0 }, editingId ? t('updateCategory') : t('createCategory'))))))
    }

    function formatDate(date, locale) {
      try {
        return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
          timeZone: 'Asia/Shanghai',
          month: 'long',
          day: 'numeric',
          weekday: 'long',
        }).format(new Date(`${date}T12:00:00+08:00`))
      } catch {
        return date
      }
    }

    function TaskGroup({ category, tasks, board, t, collapsed, onToggleGroup, renderTask }) {
      const done = tasks.filter((task) => task.completed).length
      const progress = tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100)
      const listRef = React.useRef(null)
      const previousTops = React.useRef(new Map())
      useLayoutEffect(() => {
        const list = listRef.current
        if (!list) {
          previousTops.current = new Map()
          return
        }
        const nextTops = new Map()
        for (const element of list.querySelectorAll('[data-task-id]')) {
          const id = element.dataset.taskId
          const top = element.offsetTop
          nextTops.set(id, top)
          const previous = previousTops.current.get(id)
          const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
          if (previous !== undefined && Math.abs(previous - top) > 1 && !reduceMotion && typeof element.animate === 'function') {
            if (typeof element.getAnimations === 'function') {
              for (const animation of element.getAnimations()) animation.cancel()
            }
            element.animate([
              { transform: `translateY(${previous - top}px)` },
              { transform: 'translateY(0)' },
            ], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' })
          }
        }
        previousTops.current = nextTops
      })
      return h('section', { className: 'hg-daily-group', 'data-category': category.id, 'data-hg-group': category.id, style: categoryStyle(category) },
        h('button', {
          type: 'button',
          className: 'hg-daily-group-header',
          'aria-expanded': !collapsed,
          'aria-label': `${categoryLabel(category, t)} · ${interpolate(t('groupProgress'), { done, total: tasks.length })}`,
          onClick: onToggleGroup,
        },
          h('span', { className: 'hg-daily-group-icon', 'aria-hidden': true }, category.icon || '🏷️'),
          h('span', { className: 'hg-daily-group-title' }, categoryLabel(category, t)),
          h('span', { className: 'hg-daily-group-count' }, interpolate(t('groupProgress'), { done, total: tasks.length })),
          h('span', { className: 'hg-daily-group-track', 'aria-hidden': true }, h('span', { className: 'hg-daily-group-fill', style: { width: `${progress}%` } })),
          h('span', { className: 'hg-daily-group-chevron', 'aria-hidden': true }, h(IconChevron))),
        !collapsed && h('div', { ref: listRef, className: 'hg-daily-group-tasks', role: 'list' }, tasks.map((task) => renderTask(task))))
    }

    function shiftDate(date, delta) {
      const value = new Date(`${date}T12:00:00Z`)
      value.setUTCDate(value.getUTCDate() + delta)
      return value.toISOString().slice(0, 10)
    }

    function weekStartDate(date) {
      const value = new Date(`${date}T12:00:00Z`)
      const weekday = value.getUTCDay()
      return shiftDate(date, weekday === 0 ? -6 : 1 - weekday)
    }

    function journalPeriodFor(scope, date) {
      if (scope === 'weekly') return weekStartDate(date)
      if (scope === 'monthly') return `${date.slice(0, 7)}-01`
      if (scope === 'yearly') return `${date.slice(0, 4)}-01-01`
      return date
    }

    const JOURNAL_SCOPES = ['daily', 'weekly', 'monthly']
    const JOURNAL_SCOPE_SUFFIX = { daily: 'Daily', weekly: 'Weekly', monthly: 'Monthly', yearly: 'Yearly' }
    function journalFieldLabel(scope, field, t) {
      return t(`journal${field}${JOURNAL_SCOPE_SUFFIX[scope] ?? 'Daily'}`)
    }

    function toDateTimeLocal(iso) {
      if (!iso) return ''
      const date = new Date(iso)
      if (Number.isNaN(date.getTime())) return ''
      return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
    }

    function formatDue(iso, locale) {
      if (!iso) return ''
      try {
        return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : locale === 'en' ? 'en-US' : undefined, {
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(iso))
      } catch {
        return iso
      }
    }

    function scheduleMinutes(value) {
      const [hour, minute] = String(value || '0:0').split(':').map(Number)
      return (Number.isFinite(hour) ? hour : 0) * 60 + (Number.isFinite(minute) ? minute : 0)
    }

    function scheduleClock(minutes) {
      const safe = Math.max(0, Math.min(1439, Math.round(minutes)))
      return `${String(Math.floor(safe / 60)).padStart(2, '0')}:${String(safe % 60).padStart(2, '0')}`
    }

    function addScheduleMinutes(value, amount) {
      return scheduleClock(scheduleMinutes(value) + amount)
    }

    function scheduleRangesOverlap(left, right) {
      const leftEnd = left.end ? scheduleMinutes(left.end) : scheduleMinutes(left.start) + 30
      const rightEnd = right.end ? scheduleMinutes(right.end) : scheduleMinutes(right.start) + 30
      return scheduleMinutes(left.start) < rightEnd && scheduleMinutes(right.start) < leftEnd
    }

    const VIEW_ORDER = ['today', 'history', 'review', 'templates', 'settings']

    function handleTabKeyDown(event, values, current, onChange) {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
      event.preventDefault()
      const index = values.indexOf(current)
      const nextIndex = event.key === 'Home' ? 0 : event.key === 'End' ? values.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + values.length) % values.length
      const next = values[nextIndex]
      onChange(next)
      window.requestAnimationFrame?.(() => event.currentTarget.parentElement?.querySelectorAll?.('[role="tab"]')?.[nextIndex]?.focus?.())
    }

    function motivationKey(stats) {
      if (stats.total > 0 && stats.completed >= stats.total) return 'energyDone'
      if (stats.progress >= 50) return 'energyHalf'
      if (stats.completed > 0) return 'energyKeep'
      return 'energyStart'
    }

    function TaskSummary({ stats, t, label }) {
      return h('div', { className: 'hg-daily-summary hg-daily-summary-compact' },
        h('div', { className: 'hg-daily-ring', style: { '--hg-progress': `${stats.progress}%` }, role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': stats.progress, 'aria-label': t('progress') },
          h('span', { className: 'hg-daily-ring-value' }, `${stats.progress}%`)),
        h('div', { className: 'hg-daily-summary-copy' },
          h('div', { className: 'hg-daily-summary-main' }, stats.remaining > 0 ? interpolate(t('remaining'), { count: stats.remaining }) : t('allDone')),
          h('div', { className: 'hg-daily-summary-sub' }, interpolate(t('completedSummary'), { done: stats.completed, total: stats.total }))),
        h('span', { className: 'hg-daily-summary-tag' }, label || t('today')))
    }

    function carryoverGroupsOf(candidates, board) {
      const categories = categoriesOf(board)
      const groups = []
      for (const task of candidates) {
        let dateGroup = groups.find((group) => group.date === task.date)
        if (dateGroup === undefined) {
          dateGroup = { date: task.date, categories: [] }
          groups.push(dateGroup)
        }
        const category = categoryMeta(board, taskCategory(task, board))
        let categoryGroup = dateGroup.categories.find((group) => group.category.id === category.id)
        if (categoryGroup === undefined) {
          categoryGroup = { category, tasks: [] }
          dateGroup.categories.push(categoryGroup)
        }
        categoryGroup.tasks.push(task)
      }
      return groups
    }

    function CarryoverCard({ candidates, groups: providedGroups, board, t, selected, busy, onToggle, onToggleAll, onApply, onSkip }) {
      if (candidates.length === 0) return null
      const allSelected = candidates.every((task) => selected.includes(task.id))
      const groups = Array.isArray(providedGroups) && providedGroups.length > 0 ? providedGroups : carryoverGroupsOf(candidates, board)
      return h('section', { className: 'hg-daily-carryover', 'data-hg-carryover': '' },
        h('div', { className: 'hg-daily-carryover-head' },
          h('span', { className: 'hg-daily-carryover-icon' }, h(IconCarry, { size: 17 })),
          h('div', null,
            h('div', { className: 'hg-daily-carryover-title' }, interpolate(t('carryoverTitle'), { count: candidates.length })),
            h('div', { className: 'hg-daily-carryover-hint' }, t('carryoverHint')))),
        h('div', { className: 'hg-daily-carryover-list' }, groups.map((dateGroup) =>
          h('div', { key: dateGroup.date, className: 'hg-daily-carryover-date-group', 'data-carryover-date': dateGroup.date },
            h('div', { className: 'hg-daily-carryover-date-head' }, h('span', null, dateGroup.date), h('span', null, `${dateGroup.categories.reduce((sum, group) => sum + group.tasks.length, 0)} 项`)),
            dateGroup.categories.map((categoryGroup) => h('div', { key: categoryGroup.category.id, className: 'hg-daily-carryover-category', style: categoryStyle(categoryGroup.category), 'data-carryover-category': categoryGroup.category.id },
              h('div', { className: 'hg-daily-carryover-category-head' },
                h('span', { 'aria-hidden': true }, categoryGroup.category.icon || '🏷️'),
                h('span', null, categoryLabel(categoryGroup.category, t)),
                h('span', { className: 'hg-daily-carryover-category-count' }, categoryGroup.tasks.length)),
              categoryGroup.tasks.map((task) => h('label', { key: task.id, className: 'hg-daily-carryover-item' },
                h('input', {
                  type: 'checkbox',
                  checked: selected.includes(task.id),
                  disabled: busy,
                  onChange: () => onToggle(task.id),
                }),
                h('span', { className: 'hg-daily-carryover-name' }, plainGoalTitle(task.title, t)),
))))))),
        h('div', { className: 'hg-daily-carryover-actions' },
          h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy || selected.length === 0, onClick: () => onApply(selected) }, interpolate(t('carryoverSelected'), { count: selected.length })),
          h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => onApply(candidates.map((task) => task.id)) }, t('carryoverAll')),
          h('button', { type: 'button', className: 'hg-daily-link-button', disabled: busy, onClick: onSkip }, t('skipToday')),
          h('button', { type: 'button', className: 'hg-daily-link-button', onClick: onToggleAll }, t(allSelected ? 'cancel' : 'selectAll'))))
    }

    function journalEntryFor(board, scope, date) {
      if (!date) return null
      const period = journalPeriodFor(scope, date)
      const archiveEntries = Array.isArray(board?.journalArchive) ? board.journalArchive.flatMap((group) => Array.isArray(group.entries) ? group.entries : []) : []
      const entries = [...(Array.isArray(board?.journal) ? board.journal : []), ...archiveEntries]
      const seen = new Set()
      return entries.find((entry) => {
        if (entry.scope !== scope || entry.period !== period || seen.has(entry.id)) return false
        seen.add(entry.id)
        return true
      }) ?? null
    }

    function JournalCard({ board, t, busy, onEdit }) {
      const [scope, setScope] = React.useState('daily')
      const entry = journalEntryFor(board, scope, board?.today)
      const rows = [
        { key: 'summary', label: journalFieldLabel(scope, 'Past', t), value: entry?.summary },
        { key: 'reminder', label: journalFieldLabel(scope, 'Reminder', t), value: entry?.reminder },
        scope === 'daily' && { key: 'next', label: journalFieldLabel(scope, 'Next', t), value: entry?.next },
      ].filter((row) => row && row.value)
      return h('section', { className: 'hg-daily-journal', 'data-hg-journal-card': scope },
        h('div', { className: 'hg-daily-journal-head' },
          h('span', { className: 'hg-daily-journal-icon', 'aria-hidden': true }, h(IconNote, { size: 18 })),
          h('div', { className: 'hg-daily-journal-heading' },
            h('div', { className: 'hg-daily-journal-title' }, t('journalTitle'))),
          h('div', { className: 'hg-daily-journal-scopes', role: 'group', 'aria-label': t('journalTitle') }, JOURNAL_SCOPES.map((value) =>
            h('button', { key: value, type: 'button', 'aria-pressed': scope === value, onClick: () => setScope(value) }, t(`journal${JOURNAL_SCOPE_SUFFIX[value]}`)))),
          h('button', { type: 'button', className: 'hg-daily-button hg-daily-journal-edit', disabled: busy, onClick: () => onEdit(scope) }, h(IconEdit), entry ? t('edit') : t('journalEdit'))),
        rows.length > 0
          ? h('div', { className: 'hg-daily-journal-preview' }, rows.map((row) =>
              h('div', { key: row.key, className: 'hg-daily-journal-preview-row' },
                h('span', { className: 'hg-daily-journal-preview-label' }, row.label),
                h('span', { className: 'hg-daily-journal-preview-text' }, row.value))))
          : h('div', { className: 'hg-daily-journal-empty' }, t('journalEmpty')))
    }

    function TodayJournalStrip({ board, t, busy, onEdit }) {
      const entry = journalEntryFor(board, 'daily', board?.today)
      const text = entry?.reminder || entry?.next || entry?.summary || ''
      const title = entry?.reminder ? t('journalReminderDaily') : entry?.next ? t('journalNextDaily') : entry?.summary ? t('journalPastDaily') : t('journalTitle')
      return h('button', { type: 'button', className: 'hg-daily-journal-strip', 'data-hg-journal-strip': '', disabled: busy, onClick: onEdit },
        h('span', { className: 'hg-daily-journal-strip-icon', 'aria-hidden': true }, h(IconNote, { size: 15 })),
        h('span', { className: 'hg-daily-journal-strip-copy' },
          h('span', { className: 'hg-daily-journal-strip-title' }, title),
          h('span', { className: 'hg-daily-journal-strip-text' }, text || t('journalHint'))),
        h('span', { className: 'hg-daily-journal-strip-action' }, t('journalEdit')),
        h(IconRight, { size: 13 }))
    }

    function JournalEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {
      const initialEntry = draft.entry ?? journalEntryFor(board, draft.scope, draft.date)
      const [scope, setScope] = React.useState(draft.scope)
      const [date, setDate] = React.useState(draft.date)
      const [summary, setSummary] = React.useState(initialEntry?.summary ?? '')
      const [reminder, setReminder] = React.useState(initialEntry?.reminder ?? '')
      const [next, setNext] = React.useState(initialEntry?.next ?? '')
      const [deleteArmed, setDeleteArmed] = React.useState(false)
      const entry = draft.entry?.scope === scope && draft.entry?.period === journalPeriodFor(scope, date) ? draft.entry : journalEntryFor(board, scope, date)

      React.useEffect(() => {
        const selected = journalEntryFor(board, scope, date)
        setSummary(selected?.summary ?? '')
        setReminder(selected?.reminder ?? '')
        setNext(selected?.next ?? '')
        setDeleteArmed(false)
      }, [scope, date])

      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])

      const submit = (event) => {
        event.preventDefault()
        if (busy || !date) return
        onSave({ action: 'journal_save', scope, date, summary: summary.trim(), reminder: reminder.trim(), next: next.trim() })
      }

      const todayDate = board?.today ?? date
      const quickDates = scope === 'daily' ? [
        ['journalYesterday', shiftDate(todayDate, -1)],
        ['journalToday', todayDate],
        ['journalTomorrow', shiftDate(todayDate, 1)],
      ] : []
      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('form', { className: 'hg-daily-editor hg-daily-journal-editor', 'data-hg-journal-editor': '', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('journalTitle'), onSubmit: submit },
          h('div', { className: 'hg-daily-journal-editor-head' },
            h('div', null,
              h('h3', { className: 'hg-daily-editor-title' }, `${t('journalEdit')} · ${t(`journal${JOURNAL_SCOPE_SUFFIX[scope]}`)}`),
              h('p', { className: 'hg-daily-journal-editor-subtitle' }, t('journalHint'))),
            h('div', { className: 'hg-daily-journal-scopes', role: 'group', 'aria-label': t('journalPeriod') }, JOURNAL_SCOPES.map((value) =>
              h('button', { key: value, type: 'button', 'aria-pressed': scope === value, onClick: () => setScope(value) }, t(`journal${JOURNAL_SCOPE_SUFFIX[value]}`))))),
          h('div', { className: 'hg-daily-field-grid hg-daily-journal-period-row' },
            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('journalPeriod')),
              h('div', { className: 'hg-daily-journal-period-value' }, t(`journal${JOURNAL_SCOPE_SUFFIX[scope]}`))),
            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('journalDate')),
              h(DateField, { value: date, onChange: (value) => value && setDate(value), label: t('journalDate'), required: true, calendar: true }))),
          quickDates.length > 0 && h('div', { className: 'hg-daily-journal-quick-dates', role: 'group', 'aria-label': t('journalDate') }, quickDates.map(([key, value]) =>
            h('button', { key, type: 'button', 'aria-pressed': date === value, onClick: () => setDate(value) }, t(key)))),
          h('p', { className: 'hg-daily-data-hint' }, t('journalPeriodHint')),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, journalFieldLabel(scope, 'Past', t)),
            h('textarea', { className: 'hg-daily-textarea hg-daily-journal-textarea', value: summary, maxLength: 2000, placeholder: t('journalHint'), onChange: (event) => setSummary(event.target.value) })),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, journalFieldLabel(scope, 'Reminder', t)),
            h('textarea', { className: 'hg-daily-textarea hg-daily-journal-textarea', value: reminder, maxLength: 2000, onChange: (event) => setReminder(event.target.value) })),
          scope === 'daily' && h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, journalFieldLabel(scope, 'Next', t)),
            h('textarea', { className: 'hg-daily-textarea hg-daily-journal-textarea', value: next, maxLength: 2000, onChange: (event) => setNext(event.target.value) })),
          h('div', { className: 'hg-daily-editor-actions' },
            entry && h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'danger', disabled: busy, onClick: () => { if (!deleteArmed) { setDeleteArmed(true); return } onDelete(entry) } }, deleteArmed ? t('confirmDelete') : t('delete')),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('cancel')),
            h('button', { type: 'submit', className: 'hg-daily-button', 'data-kind': 'primary', 'data-hg-journal-save': '', disabled: busy || !date }, t('save')))))
    }

    function HistoryNav({ date, today, t, onChange, onToday }) {
      return h('div', { className: 'hg-daily-history-nav' },
        h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('prevDay'), title: t('prevDay'), onClick: () => onChange(shiftDate(date, -1)) }, h(IconLeft)),
        h(DateField, { value: date, max: today, label: t('selectedDate'), onChange: (value) => { if (value) onChange(value) }, className: 'hg-history-date-field', calendar: true }),
        h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('nextDay'), title: t('nextDay'), disabled: date >= today, onClick: () => onChange(shiftDate(date, 1)) }, h(IconRight)),
        h('button', { type: 'button', className: 'hg-daily-button hg-daily-history-today', disabled: date === today, onClick: onToday }, t('backToday')))
    }

    function journalArchiveGroups(board) {
      if (Array.isArray(board?.journalArchive)) return board.journalArchive
      const entries = Array.isArray(board?.journal) ? board.journal : []
      return JOURNAL_SCOPES.map((scope) => ({ scope, entries: entries.filter((entry) => entry.scope === scope).sort((a, b) => b.period.localeCompare(a.period)).slice(0, 100), hasMore: false }))
    }

    function journalPeriodLabel(scope, period) {
      if (scope === 'weekly') return `${period} – ${shiftDate(period, 6)}`
      if (scope === 'monthly') return period.slice(0, 7)
      if (scope === 'yearly') return period.slice(0, 4)
      return period
    }

    function JournalArchive({ board, t, busy, onEdit }) {
      const groups = journalArchiveGroups(board).filter((group) => Array.isArray(group.entries) && group.entries.length > 0)
      if (groups.length === 0) return null
      return h('section', { className: 'hg-daily-chart-card hg-daily-journal-archive', 'data-hg-journal-archive': '' },
        h('div', { className: 'hg-daily-section-head' },
          h('div', null,
            h('h3', { className: 'hg-daily-section-title' }, t('reviewArchiveTitle')),
            h('p', { className: 'hg-daily-data-hint' }, t('reviewArchiveHint'))),
          h('span', { className: 'hg-daily-section-icon', 'aria-hidden': true }, h(IconNote, { size: 17 }))),
        groups.map((group) => h('div', { key: group.scope, className: 'hg-daily-archive-group', 'data-archive-scope': group.scope },
          h('h4', { className: 'hg-daily-archive-group-title' }, t(`journal${JOURNAL_SCOPE_SUFFIX[group.scope]}`), h('span', null, group.entries.length)),
          h('div', { className: 'hg-daily-archive-list' }, group.entries.map((entry) => h('button', {
            key: entry.id,
            type: 'button',
            className: 'hg-daily-archive-entry',
            disabled: busy,
            onClick: () => onEdit(group.scope, entry.period, entry),
          },
            h('span', { className: 'hg-daily-archive-date' }, journalPeriodLabel(group.scope, entry.period)),
            h('span', { className: 'hg-daily-archive-copy' }, entry.summary || entry.reminder || entry.next || t('journalEmpty')),
            h(IconRight, { size: 13 })))),
          group.hasMore && h('div', { className: 'hg-daily-data-hint' }, t('reviewArchiveMore')))))
    }

    function reviewItemsOf(board) {
      if (Array.isArray(board?.review?.items)) return board.review.items
      const tasks = (Array.isArray(board?.tasks) ? board.tasks : []).filter((task) => task.date === board?.today)
      const completed = tasks.filter((task) => task.completed)
      const open = tasks.filter((task) => !task.completed).sort((a, b) => ({ high: 0, normal: 1, low: 2 }[a.priority] ?? 1) - ({ high: 0, normal: 1, low: 2 }[b.priority] ?? 1))
      const items = []
      if (completed.length > 0) items.push({ kind: 'progress', count: completed.length, tasks: completed.slice(0, 3).map((task) => ({ id: task.id, title: task.title })) })
      if (open.length > 0) items.push({ kind: 'focus', count: open.length, tasks: open.slice(0, 3).map((task) => ({ id: task.id, title: task.title, priority: task.priority, carried: task.carriedFrom !== null })) })
      return items
    }

    function ReviewInsights({ board, t, onOpenToday }) {
      const items = reviewItemsOf(board)
      const summary = board?.reviewSummary ?? { completed: 0, total: 0, remaining: 0, progress: 0 }
      return h('section', { className: 'hg-daily-review-insight', 'data-hg-review-insight': '' },
        h('div', { className: 'hg-daily-review-insight-head' },
          h('span', { className: 'hg-daily-review-insight-icon', 'aria-hidden': true }, h(IconSun, { size: 21 })),
          h('div', { className: 'hg-daily-review-insight-heading' },
            h('h3', null, t('reviewInsightTitle')),
            h('p', null, interpolate(t('reviewProgressLine'), { done: summary.completed ?? 0, total: summary.total ?? 0, progress: summary.progress ?? 0, remaining: summary.remaining ?? 0 }))),
          h('button', { type: 'button', className: 'hg-daily-button', onClick: onOpenToday }, t('reviewOpenToday'))),
        h('div', { className: 'hg-daily-review-progress', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': summary.progress ?? 0 },
          h('span', { style: { width: `${summary.progress ?? 0}%` } })),
        items.length === 0
          ? h('p', { className: 'hg-daily-review-insight-empty' }, t('reviewInsightEmpty'))
          : h('div', { className: 'hg-daily-review-insight-list' }, items.map((item) => {
              const title = item.kind === 'progress' ? t('reviewProgressTitle') : item.kind === 'focus' ? t('reviewFocusTitle') : t('reviewStuckTitle')
              const body = item.kind === 'progress'
                ? interpolate(t('reviewProgressBody'), { count: item.count, items: item.tasks.map((task) => plainGoalTitle(task.title, t)).join('、') })
                : item.kind === 'focus'
                  ? interpolate(t('reviewFocusBody'), { count: item.count, items: item.tasks.map((task) => plainGoalTitle(task.title, t)).join('、') })
                  : interpolate(t('reviewStuckBody'), { count: item.count, items: item.tasks.map((task) => `${plainGoalTitle(task.title, t)} ×${task.count}`).join('、') })
              return h('article', { key: item.kind, className: 'hg-daily-review-insight-item', 'data-insight-kind': item.kind },
                h('span', { className: 'hg-daily-review-insight-item-icon', 'aria-hidden': true }, item.kind === 'progress' ? h(IconCheck, { size: 15 }) : item.kind === 'focus' ? h(IconTasks, { size: 15 }) : h(IconRepeat, { size: 15 })),
                h('div', null,
                  h('h4', null, title),
                  h('p', null, body),
                  item.kind === 'focus' && h('div', { className: 'hg-daily-review-task-chips' }, item.tasks.map((task) => h('span', { key: task.id, className: 'hg-daily-review-task-chip' },
                    plainGoalTitle(task.title, t),
                    task.overdue && h('em', null, t('reviewFocusOverdue')),
                    !task.overdue && task.priority === 'high' && h('em', null, t('reviewFocusHigh')),
                    task.carried && h('em', null, t('reviewFocusCarried')))))))
            })))
    }

    function ReviewView({ board, t, busy, onExport, onImport, onOpenToday, onEditJournal, panelId }) {
      const insights = board?.insights ?? { totalCompleted: 0, overallRate: 0, weekRate: 0, streak: 0, bestDay: null, daily: [] }
      const daily = Array.isArray(insights.daily) ? insights.daily : []
      const tasks = (Array.isArray(board?.tasks) ? board.tasks : []).filter((task) => task.date === board?.today)
      const categoryRows = categoriesOf(board).map((category) => {
        const items = tasks.filter((task) => taskCategory(task, board) === category.id)
        const done = items.filter((task) => task.completed).length
        return { category, total: items.length, done, open: items.length - done }
      }).filter((row) => row.total > 0).sort((a, b) => b.open - a.open || b.total - a.total)
      return h('div', { id: panelId, className: 'hg-daily-view', 'data-hg-view': 'review', role: 'tabpanel', 'aria-labelledby': 'hg-daily-tab-review' },
        h(JournalCard, { board, t, busy, onEdit: onEditJournal }),
        h(ReviewInsights, { board, t, onOpenToday }),
        categoryRows.length > 0 && h('section', { className: 'hg-daily-chart-card hg-daily-review-categories', 'data-hg-review-categories': '' },
          h('h3', { className: 'hg-daily-section-title' }, t('reviewCategoryTitle')),
          h('div', { className: 'hg-daily-review-category-list' }, categoryRows.map((row) => h('div', { key: row.category.id, className: 'hg-daily-review-category-row', style: categoryStyle(row.category) },
            h('div', { className: 'hg-daily-review-category-head' },
              h('span', null, `${row.category.icon || '🏷️'} ${categoryLabel(row.category, t)}`),
              h('small', null, interpolate(t('reviewCategoryStat'), { done: row.done, total: row.total }))),
            h('div', { className: 'hg-daily-review-category-track' }, h('span', { style: { width: `${Math.round(row.done / row.total * 100)}%` } })),
            row.open > 0 && h('div', { className: 'hg-daily-review-category-open' }, `${t('reviewOpenList')} ${row.open}`))))),
        h('div', { className: 'hg-daily-review-hero' },
          h('div', { className: 'hg-daily-stat-card' }, h('div', { className: 'hg-daily-stat-value' }, `${insights.weekRate ?? 0}%`), h('div', { className: 'hg-daily-stat-label' }, t('weekRate'))),
          h('div', { className: 'hg-daily-stat-card' }, h('div', { className: 'hg-daily-stat-value' }, insights.streak ?? 0), h('div', { className: 'hg-daily-stat-label' }, t('streak'))),
          h('div', { className: 'hg-daily-stat-card' }, h('div', { className: 'hg-daily-stat-value' }, insights.totalCompleted ?? 0), h('div', { className: 'hg-daily-stat-label' }, t('totalCompleted')))),
        h('section', { className: 'hg-daily-chart-card' },
          h('div', { className: 'hg-daily-section-head' },
            h('h3', { className: 'hg-daily-section-title' }, t('last7Days')),
            insights.bestDay && h('span', { className: 'hg-daily-data-hint' }, `${t('bestDay')} · ${insights.bestDay.date} · ${insights.bestDay.completed}/${insights.bestDay.total}`)),
          daily.length === 0
            ? h('p', { className: 'hg-daily-data-hint' }, t('noStats'))
            : h('div', { className: 'hg-daily-chart' }, daily.map((day) =>
                h('div', { key: day.date, className: 'hg-daily-bar-wrap', title: `${day.date}: ${day.completed}/${day.total}` },
                  h('div', { className: 'hg-daily-bar-track' }, h('div', { className: 'hg-daily-bar-fill', style: { height: `${Math.max(3, day.rate ?? 0)}%` } })),
                  h('span', { className: 'hg-daily-bar-label' }, day.date.slice(5)))))),
        h(JournalArchive, { board, t, busy, onEdit: onEditJournal }),
        h('section', { className: 'hg-daily-data-card' },
          h('h3', { className: 'hg-daily-section-title' }, `${t('exportData')} / ${t('importData')}`),
          h('div', { className: 'hg-daily-data-actions' },
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onExport }, h(IconDownload), t('exportData')),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onImport }, h(IconUpload), t('importData'))),
          h('p', { className: 'hg-daily-data-hint' }, t('restoreHint'))))
    }

    function TemplatesView({
      board, todayBoard, t, busy, panelId, initialTab = 'goals',
      onSave, onApply, onDelete,
      onSaveSchedule, onApplySchedule, onDeleteSchedule,
      onSavePlan, onApplyPlan, onDeletePlan,
    }) {
      const templates = Array.isArray(board?.templates) ? board.templates : []
      const scheduleTemplates = Array.isArray(board?.scheduleTemplates) ? board.scheduleTemplates : []
      const plans = Array.isArray(board?.planTemplates) ? board.planTemplates : []
      const todayTasks = todayBoard?.tasks ?? []
      const todaySchedule = (todayBoard?.schedule ?? []).filter((event) => event.date === todayBoard?.today)
      const [tab, setTab] = React.useState(initialTab)
      const [query, setQuery] = React.useState('')
      const viewRef = React.useRef(null)
      const savedScrollTopRef = React.useRef(0)
      const restoreScrollRef = React.useRef(false)
      useLayoutEffect(() => {
        if (!restoreScrollRef.current || !viewRef.current) return
        viewRef.current.scrollTop = Math.min(savedScrollTopRef.current, Math.max(0, viewRef.current.scrollHeight - viewRef.current.clientHeight))
        restoreScrollRef.current = false
      })
      const rememberScroll = () => {
        if (!viewRef.current) return
        savedScrollTopRef.current = viewRef.current.scrollTop
        restoreScrollRef.current = true
      }
      const normalized = query.trim().toLowerCase()
      const textMatches = (item) => !normalized || `${item.title || ''} ${item.name || ''} ${item.notes || ''}`.toLowerCase().includes(normalized)
      const matches = (item, sourceBoard) => {
        if (!textMatches(item)) return false
        if (!normalized) return true
        const category = categoryMeta(sourceBoard, item.category)
        return categoryLabel(category, t).toLowerCase().includes(normalized)
      }
      const visibleTemplates = templates.filter((template) => matches(template, board))
      const savedTaskSourceIds = new Set(templates.map((template) => template.sourceTaskId).filter(Boolean))
      const savedScheduleSourceIds = new Set(scheduleTemplates.map((template) => template.sourceScheduleId).filter(Boolean))
      const visibleTodayTasks = todayTasks.filter((task) => !savedTaskSourceIds.has(task.id) && matches(task, todayBoard))
      const visibleScheduleTemplates = scheduleTemplates.filter(textMatches)
      const visibleTodaySchedule = todaySchedule.filter((event) => !savedScheduleSourceIds.has(event.id) && textMatches(event))
      const visiblePlans = plans.filter(textMatches)
      return h('div', { ref: viewRef, id: panelId, className: 'hg-daily-view', 'data-hg-view': 'templates', role: 'tabpanel', 'aria-labelledby': 'hg-daily-tab-templates' },
        h('div', { className: 'hg-daily-template-tabs', role: 'tablist', 'aria-label': t('tabTemplates') },
          [['goals', 'templateGoals', IconTasks], ['schedule', 'templateSchedule', IconClock], ['plans', 'templatePlans', IconTemplate]].map(([value, key, Icon]) =>
            h('button', { key: value, type: 'button', role: 'tab', tabIndex: tab === value ? 0 : -1, 'aria-selected': tab === value, onClick: () => setTab(value), onKeyDown: (event) => handleTabKeyDown(event, ['goals', 'schedule', 'plans'], tab, setTab) }, h(Icon, { size: 13 }), t(key)))),
        h('label', { className: 'hg-daily-template-search' },
          h(IconSearch),
          h('input', { className: 'hg-daily-input', value: query, maxLength: 100, placeholder: t('templateSearchPlaceholder'), 'aria-label': t('templateSearch'), onChange: (event) => setQuery(event.target.value) }),
          query && h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('close'), onClick: () => setQuery('') }, h(IconClose))),
        tab === 'goals' && h(React.Fragment, null,
          h('h3', { className: 'hg-daily-section-title' }, t('templatesTitle')),
          h('p', { className: 'hg-daily-template-hint' }, t('templateGoalsHint')),
          visibleTemplates.length === 0
            ? h('div', { className: 'hg-daily-empty hg-daily-empty-compact' },
                h('div', { className: 'hg-daily-empty-icon' }, h(IconTemplate, { size: 25 })),
                h('p', { className: 'hg-daily-empty-title' }, normalized ? (visibleTodayTasks.length > 0 ? t('templateNoMatches') : t('templateNoResults')) : t('templateEmpty')),
                h('p', { className: 'hg-daily-empty-hint' }, normalized && visibleTodayTasks.length === 0 ? query : t('assistantHint')))
            : h('div', { className: 'hg-daily-template-list' }, visibleTemplates.map((template) => {
                const category = categoryMeta(board, template.category)
                return h('article', { key: template.id, className: 'hg-daily-template-card', style: categoryStyle(category) },
                  h('span', { className: 'hg-daily-template-glyph', 'aria-hidden': true }, template.icon || category.icon || '🏷️'),
                  h('div', { className: 'hg-daily-template-copy' },
                    h('div', { className: 'hg-daily-template-title' }, template.title),
                    h('div', { className: 'hg-daily-template-meta' }, `${categoryLabel(category, t)} · ${t(`priority.${template.priority}`)} · ${t(`repeat.${template.repeat}`)}`)),
                  h('div', { className: 'hg-daily-template-actions' },
                    h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('applyTemplate'), title: t('applyTemplate'), disabled: busy, onClick: () => onApply(template) }, h(IconPlus)),
                    h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('deleteTemplate'), title: t('deleteTemplate'), disabled: busy, onClick: () => onDelete(template) }, h(IconTrash))))
              })),
          visibleTodayTasks.length > 0 && h('section', { className: 'hg-daily-template-save-list' },
            h('h4', { className: 'hg-daily-section-title' }, `${t('todayTasks')} · ${visibleTodayTasks.length}`),
            visibleTodayTasks.map((task) => h('div', { key: task.id, className: 'hg-daily-template-save-row' },
              h('span', { className: 'hg-daily-carryover-name' }, plainGoalTitle(task.title, t)),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => { rememberScroll(); onSave(task) } }, h(IconTemplate), t('saveAsTemplate')))))),
        tab === 'schedule' && h(React.Fragment, null,
          h('h3', { className: 'hg-daily-section-title' }, t('templateSchedule')),
          h('p', { className: 'hg-daily-template-hint' }, t('templateScheduleHint')),
          visibleScheduleTemplates.length === 0
            ? h('div', { className: 'hg-daily-empty hg-daily-empty-compact' }, h(IconClock, { size: 25 }), h('p', { className: 'hg-daily-empty-title' }, t('scheduleTemplateEmpty')))
            : h('div', { className: 'hg-daily-template-list' }, visibleScheduleTemplates.map((template) =>
                h('article', { key: template.id, className: 'hg-daily-template-card hg-daily-schedule-template-card' },
                  h('span', { className: 'hg-daily-template-glyph', 'aria-hidden': true }, '🕒'),
                  h('div', { className: 'hg-daily-template-copy' },
                    h('div', { className: 'hg-daily-template-title' }, template.title),
                    h('div', { className: 'hg-daily-template-meta' }, `${template.start}${template.end ? `–${template.end}` : ''}${template.notes ? ` · ${template.notes}` : ''}`)),
                  h('div', { className: 'hg-daily-template-actions' },
                    h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('applyTemplate'), title: t('applyTemplate'), disabled: busy, onClick: () => onApplySchedule(template) }, h(IconPlus)),
                    h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('deleteTemplate'), title: t('deleteTemplate'), disabled: busy, onClick: () => onDeleteSchedule(template) }, h(IconTrash)))))),
          visibleTodaySchedule.length > 0 && h('section', { className: 'hg-daily-template-save-list' },
            h('h4', { className: 'hg-daily-section-title' }, t('saveCurrentSchedule')),
            visibleTodaySchedule.map((event) => h('div', { key: event.id, className: 'hg-daily-template-save-row' },
              h('span', { className: 'hg-daily-carryover-name' }, `${event.start} · ${event.title}`),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => { rememberScroll(); onSaveSchedule(event) } }, h(IconTemplate), t('saveAsTemplate')))))),
        tab === 'plans' && h(React.Fragment, null,
          h('div', { className: 'hg-daily-plan-head' },
            h('div', { className: 'hg-daily-plan-head-copy' },
              h('h3', { className: 'hg-daily-section-title' }, t('templatePlans')),
              h('p', { className: 'hg-daily-template-hint' }, t('plansHint'))),
            h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy, onClick: () => onSavePlan(null) }, h(IconPlus), t('saveTodayPlan'))),
          visiblePlans.length === 0
            ? h('div', { className: 'hg-daily-empty hg-daily-empty-compact' }, h(IconTemplate, { size: 25 }), h('p', { className: 'hg-daily-empty-title' }, t('planTemplateEmpty')))
            : [['workday', '💼'], ['weekend', '🌿'], ['custom', '✨']].map(([kind, glyph]) => {
                const group = visiblePlans.filter((plan) => (plan.kind || 'custom') === kind)
                if (group.length === 0) return null
                return h('section', { key: kind, className: 'hg-daily-plan-group', 'data-plan-kind': kind },
                  h('h4', { className: 'hg-daily-plan-group-title' }, h('span', { 'aria-hidden': true }, glyph), t(kind === 'workday' ? 'planWorkday' : kind === 'weekend' ? 'planWeekend' : 'planCustom'), h('span', { className: 'hg-daily-plan-group-count' }, group.length)),
                  h('div', { className: 'hg-daily-template-list' }, group.map((plan) =>
                    h('article', { key: plan.id, className: 'hg-daily-template-card hg-daily-plan-card' },
                      h('span', { className: 'hg-daily-template-glyph', 'aria-hidden': true }, plan.kind === 'workday' ? '💼' : plan.kind === 'weekend' ? '🌿' : '✨'),
                      h('div', { className: 'hg-daily-template-copy' },
                        h('div', { className: 'hg-daily-template-title' }, plan.name),
                        h('div', { className: 'hg-daily-template-meta' }, `${t(plan.kind === 'workday' ? 'planWorkday' : plan.kind === 'weekend' ? 'planWeekend' : 'planCustom')} · ${interpolate(t('planGoalsCount'), { count: plan.goals.length })} · ${interpolate(t('planScheduleCount'), { count: plan.schedule.length })}`)),
                      h('div', { className: 'hg-daily-template-actions' },
                        h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('applyTemplate'), title: t('applyTemplate'), disabled: busy, onClick: () => onApplyPlan(plan) }, h(IconPlus)),
                        h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('deleteTemplate'), title: t('deleteTemplate'), disabled: busy, onClick: () => onDeletePlan(plan) }, h(IconTrash)))))))
              })))
    }

    function PlanEditor({ t, busy, onSave, onClose }) {
      const [name, setName] = React.useState('')
      const [kind, setKind] = React.useState('workday')
      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])
      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('form', { className: 'hg-daily-editor', 'data-hg-plan-editor': '', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('saveTodayPlan'), onSubmit: (event) => { event.preventDefault(); if (name.trim() && !busy) onSave({ action: 'plan_template_save', name: name.trim(), kind }) } },
          h('h3', { className: 'hg-daily-editor-title' }, t('saveTodayPlan')),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('planName')),
            h('input', { className: 'hg-daily-input', value: name, maxLength: 40, required: true, autoFocus: true, onChange: (event) => setName(event.target.value) })),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('planKind')),
            h(SelectMenu, {
              value: kind,
              onChange: setKind,
              label: t('planKind'),
              options: [
                { value: 'workday', label: t('planWorkday'), icon: '💼' },
                { value: 'weekend', label: t('planWeekend'), icon: '🌿' },
                { value: 'custom', label: t('planCustom'), icon: '✨' },
              ],
            })),
          h('div', { className: 'hg-daily-editor-actions' },
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('cancel')),
            h('button', { type: 'submit', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy || !name.trim() }, t('save')))))
    }

    const OVERLAY_THEME = {
      light: {
        '--hg-text-primary': '#302a2d', '--hg-text-secondary': '#665b61', '--hg-brand-text': '#9f4f37',
        '--hg-control-border': '#8c7c75', '--dsw-alias-bg-layer-1': '#fffaf4', '--dsw-alias-bg-overlay': '#fff',
        '--dsw-alias-border-l1': '#eadfd6', '--dsw-alias-brand-primary': '#e76f51',
        backgroundColor: '#fffaf4', color: '#302a2d', borderColor: '#8c7c75', colorScheme: 'light', backgroundImage: 'none',
      },
      dark: {
        '--hg-text-primary': '#f3edff', '--hg-text-secondary': '#cfc3e6', '--hg-brand-text': '#e3d4ff',
        '--hg-control-border': '#756b89', '--dsw-alias-bg-layer-1': '#211e35', '--dsw-alias-bg-overlay': '#1e1b31',
        '--dsw-alias-border-l1': '#4a3f63', '--dsw-alias-brand-primary': '#c4b5fd',
        backgroundColor: '#211e35', color: '#f3edff', borderColor: '#756b89', colorScheme: 'dark', backgroundImage: 'none',
      },
    }

    function overlayAppearance(rootRef) {
      const panelElement = rootRef?.current?.closest?.('.hg-daily-panel') ?? document.querySelector?.('.hg-daily-panel')
      const explicit = panelElement?.getAttribute?.('data-hg-appearance')
      if (explicit === 'dark' || explicit === 'light') return explicit
      const panelStyle = panelElement && typeof getComputedStyle === 'function' ? getComputedStyle(panelElement) : null
      return panelStyle?.colorScheme === 'dark' ? 'dark' : 'light'
    }

    function overlayTheme(appearance) {
      return OVERLAY_THEME[appearance === 'dark' ? 'dark' : 'light']
    }

    function lockOverlaySurface(element, appearance) {
      if (!element?.style?.setProperty) return
      const dark = appearance === 'dark'
      const values = {
        background: dark ? '#211e35' : '#fffaf4',
        'background-color': dark ? '#211e35' : '#fffaf4',
        'background-image': 'none',
        color: dark ? '#f3edff' : '#302a2d',
        'border-color': dark ? '#756b89' : '#8c7c75',
        'color-scheme': dark ? 'dark' : 'light',
      }
      for (const [name, value] of Object.entries(values)) element.style.setProperty(name, value, 'important')
    }

    function lockTransparentSurface(element) {
      if (!element?.style?.setProperty) return
      element.style.setProperty('background', 'transparent', 'important')
      element.style.setProperty('background-color', 'transparent', 'important')
      element.style.setProperty('background-image', 'none', 'important')
    }

    function SelectPortal({ children, host }) {
      return ReactDOM?.createPortal ? ReactDOM.createPortal(children, host) : children
    }

    function SelectMenu({ value, onChange, options = [], groups = null, leadingOptions = [], footerAction = null, label, placeholder = '请选择', disabled = false, autoFocus = false, className = '' }) {
      const [open, setOpen] = React.useState(false)
      const [coords, setCoords] = React.useState(null)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      const popoverRef = React.useRef(null)
      const listRef = React.useRef(null)
      const typeaheadRef = React.useRef({ text: '', at: 0 })
      const flatOptions = groups ? [...leadingOptions, ...groups.flatMap((group) => group.options)] : [...leadingOptions, ...options]
      const selected = flatOptions.find((option) => option.value === value)

      React.useEffect(() => {
        if (autoFocus && !disabled) triggerRef.current?.focus()
      }, [autoFocus, disabled])

      React.useEffect(() => {
        if (!open) return undefined
        const onPointerDown = (event) => { if (!rootRef.current?.contains?.(event.target) && !popoverRef.current?.contains?.(event.target)) setOpen(false) }
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            event.stopPropagation()
            setOpen(false)
            triggerRef.current?.focus()
          }
        }
        document.addEventListener('pointerdown', onPointerDown, true)
        document.addEventListener('keydown', onKeyDown, true)
        const position = () => {
          const rect = triggerRef.current?.getBoundingClientRect?.()
          if (!rect) return
          const desired = Math.min(300, Math.max(170, flatOptions.length * 42 + (groups?.length ?? 0) * 28 + (footerAction ? 42 : 12)))
          const below = window.innerHeight - rect.bottom - 8
          const above = rect.top - 8
          const openUp = below < desired && above > below
          const available = Math.max(150, openUp ? above : below)
          const height = Math.min(desired, available)
          setCoords({ left: rect.left, top: openUp ? Math.max(8, rect.top - height - 6) : rect.bottom + 6, width: rect.width, height, listHeight: Math.max(110, height - (footerAction ? 42 : 12)), openUp })
        }
        position()
        window.addEventListener('resize', position)
        window.addEventListener('scroll', position, true)
        const frame = window.requestAnimationFrame?.(() => {
          const items = popoverRef.current?.querySelectorAll?.('[role="option"]:not([disabled])')
          const active = [...(items ?? [])].find((item) => item.getAttribute?.('aria-selected') === 'true') ?? items?.[0]
          active?.focus?.()
        })
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true)
          document.removeEventListener('keydown', onKeyDown, true)
          window.removeEventListener('resize', position)
          window.removeEventListener('scroll', position, true)
          if (typeof frame === 'number') window.cancelAnimationFrame?.(frame)
        }
      }, [open])

      const panelElement = rootRef.current?.closest?.('.hg-daily-panel') ?? document.querySelector?.('.hg-daily-panel')
      const appearance = overlayAppearance(rootRef)
      const themeStyle = overlayTheme(appearance)

      React.useEffect(() => {
        if (!open) return
        lockOverlaySurface(popoverRef.current, appearance)
        lockTransparentSurface(listRef.current)
      }, [open, appearance])

      const choose = (option) => {
        if (option.disabled) return
        onChange(option.value)
        setOpen(false)
        triggerRef.current?.focus()
      }
      const renderOption = (option) => h('button', {
        key: option.value,
        type: 'button',
        role: 'option',
        'aria-selected': option.value === value,
        className: 'hg-select-option',
        disabled: option.disabled,
        onClick: () => choose(option),
      },
        option.icon && h('span', { className: 'hg-select-option-icon', 'aria-hidden': true }, option.icon),
        h('span', { className: 'hg-select-option-copy' },
          h('span', { className: 'hg-select-option-label' }, option.label),
          option.description && h('span', { className: 'hg-select-option-description' }, option.description)),
        option.value === value && h('span', { className: 'hg-select-option-check', 'aria-hidden': true }, h(IconCheck, { size: 12 })))

      return h('div', { ref: rootRef, className: `hg-select-menu ${className}`.trim(), 'data-hg-select-menu': '' },
        h('button', {
          ref: triggerRef,
          type: 'button',
          className: 'hg-select-trigger',
          'aria-haspopup': 'listbox',
          'aria-expanded': open,
          'aria-label': label,
          'data-hg-category-picker': className.includes('hg-daily-picker') ? '' : undefined,
          disabled,
          autoFocus,
          onClick: () => setOpen((current) => !current),
          onKeyDown: (event) => {
            if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
              event.preventDefault()
              setOpen(true)
            }
          },
        },
          selected?.icon && h('span', { className: 'hg-select-trigger-icon', 'aria-hidden': true }, selected.icon),
          h('span', { className: 'hg-select-trigger-label' }, selected?.label ?? placeholder),
          h(IconChevron, { size: 13 })),
        open && h(SelectPortal, { host: panelElement ?? document.body }, h('div', {
          ref: popoverRef,
          className: 'hg-select-popover',
          'data-hg-appearance': appearance,
          style: {
            ...themeStyle,
            ...(ReactDOM?.createPortal
              ? coords ? { position: 'fixed', left: coords.left, top: coords.top, width: coords.width, maxHeight: coords.height, '--hg-select-list-max': `${coords.listHeight}px`, transformOrigin: coords.openUp ? 'bottom center' : 'top center' } : { visibility: 'hidden' }
              : { position: 'absolute', left: 0, right: 0, top: 'calc(100% + 6px)', maxHeight: coords?.height ?? 280, '--hg-select-list-max': `${coords?.listHeight ?? 268}px` }),
          },
          onBlur: (event) => { if (!rootRef.current?.contains?.(event.relatedTarget) && !popoverRef.current?.contains?.(event.relatedTarget)) setOpen(false) },
        },
          h('div', {
            ref: listRef,
            className: 'hg-select-list',
            role: 'listbox',
            'aria-label': label,
            onKeyDown: (event) => {
              const items = [...popoverRef.current.querySelectorAll('[role="option"]:not([disabled])')]
              if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
                const now = Date.now()
                const buffer = now - typeaheadRef.current.at > 700 ? event.key : typeaheadRef.current.text + event.key
                typeaheadRef.current = { text: buffer.toLocaleLowerCase(), at: now }
                const match = items.find((item) => item.textContent?.trim().toLocaleLowerCase().startsWith(buffer.toLocaleLowerCase()))
                if (match) { event.preventDefault(); match.focus(); match.scrollIntoView?.({ block: 'nearest' }) }
                return
              }
              if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()
              if (items.length === 0) return
              const current = items.indexOf(document.activeElement)
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : current < 0 ? (event.key === 'ArrowDown' ? 0 : items.length - 1) : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
              items[next]?.focus()
              items[next]?.scrollIntoView?.({ block: 'nearest' })
            },
          }, leadingOptions.map(renderOption), groups
            ? groups.filter((group) => group.options.length > 0).map((group) => h('div', { key: group.label, className: 'hg-select-group' },
                h('div', { className: 'hg-select-group-label' }, group.label),
                group.options.map(renderOption)))
            : options.map(renderOption)),
          footerAction && h('button', { type: 'button', className: 'hg-select-footer', onClick: () => { setOpen(false); footerAction.onClick() } },
            h(IconPlus, { size: 12 }), footerAction.label))))
    }

    function TimeField({ value, onChange, label, disabled = false, readOnly = false, required = false, max, className = '' }) {
      const options = []
      for (let minutes = 0; minutes < 24 * 60; minutes += 15) {
        const time = scheduleClock(minutes)
        if (!max || time <= max) options.push({ value: time, label: time, icon: '🕒' })
      }
      if (value && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) && !options.some((option) => option.value === value)) {
        options.push({ value, label: value, icon: '🕒' })
        options.sort((left, right) => left.value.localeCompare(right.value))
      }
      return h(SelectMenu, {
        value,
        onChange,
        label,
        disabled: disabled || readOnly,
        className: `hg-time-select ${className}`.trim(),
        placeholder: '--:--',
        options,
      })
    }

    function CalendarPopover({ value, max, label, onSelect, onClose, appearance = 'light' }) {
      const surfaceRef = React.useRef(null)
      const initial = /^\d{4}-\d{2}-\d{2}$/.test(value || '') ? new Date(`${value}T00:00:00.000Z`) : new Date()
      const [view, setView] = React.useState({ year: initial.getUTCFullYear(), month: initial.getUTCMonth() })
      React.useEffect(() => {
        lockOverlaySurface(surfaceRef.current, appearance)
      }, [appearance])
      const year = view.year
      const month = view.month
      const firstOffset = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7
      const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
      const cells = Array.from({ length: 42 }, (_, index) => {
        const day = index - firstOffset + 1
        if (day < 1 || day > daysInMonth) return null
        return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
      })
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
      const moveMonth = (delta) => {
        const next = new Date(Date.UTC(year, month + delta, 1))
        setView({ year: next.getUTCFullYear(), month: next.getUTCMonth() })
      }
      return h('div', { ref: surfaceRef, className: 'hg-calendar-popover', role: 'dialog', 'aria-label': label },
        h('div', { className: 'hg-calendar-head' },
          h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': '上一月', onClick: () => moveMonth(-1) }, h(IconLeft, { size: 14 })),
          h('span', { className: 'hg-calendar-title' }, `${year} 年 ${month + 1} 月`),
          h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': '下一月', onClick: () => moveMonth(1) }, h(IconRight, { size: 14 }))),
        h('div', { className: 'hg-calendar-weekdays' }, ['一', '二', '三', '四', '五', '六', '日'].map((day) => h('span', { key: day }, day))),
        h('div', { className: 'hg-calendar-grid' }, cells.map((date, index) => date
          ? h('button', {
              key: date,
              type: 'button',
              className: 'hg-calendar-day',
              'data-selected': String(date === value),
              'data-today': String(date === today),
              disabled: Boolean(max && date > max),
              onClick: () => { onSelect(date); onClose() },
            }, Number(date.slice(-2)))
          : h('span', { key: `empty-${index}`, className: 'hg-calendar-day-empty' }))),
        (!max || today <= max) && h('button', { type: 'button', className: 'hg-calendar-today', onClick: () => { onSelect(today); onClose() } }, '今天'))
    }

    function DateField({ value, onChange, label, disabled = false, readOnly = false, required = false, max, calendar = false, className = '' }) {
      const validValueRef = React.useRef(value)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      const popoverRef = React.useRef(null)
      const [draft, setDraft] = React.useState(value)
      const [invalid, setInvalid] = React.useState(false)
      const [calendarOpen, setCalendarOpen] = React.useState(false)
      const [coords, setCoords] = React.useState(null)
      React.useEffect(() => {
        setDraft(value)
        if (/^\d{4}-\d{2}-\d{2}$/.test(value || '')) validValueRef.current = value
      }, [value])
      React.useEffect(() => {
        if (!calendar || !calendarOpen) return undefined
        const appearance = overlayAppearance(rootRef)
        const onPointerDown = (event) => { if (!rootRef.current?.contains?.(event.target) && !popoverRef.current?.contains?.(event.target)) setCalendarOpen(false) }
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          event.stopPropagation()
          setCalendarOpen(false)
          triggerRef.current?.focus()
        }
        const position = () => {
          const rect = triggerRef.current?.getBoundingClientRect?.()
          if (!rect) return
          const below = window.innerHeight - rect.bottom - 8
          const above = rect.top - 8
          const openUp = below < 350 && above > below
          setCoords({ left: Math.max(8, Math.min(window.innerWidth - 296, rect.left)), top: openUp ? Math.max(8, rect.top - 350) : rect.bottom + 6, openUp, appearance })
        }
        position()
        document.addEventListener('pointerdown', onPointerDown, true)
        document.addEventListener('keydown', onKeyDown, true)
        window.addEventListener('resize', position)
        window.addEventListener('scroll', position, true)
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true)
          document.removeEventListener('keydown', onKeyDown, true)
          window.removeEventListener('resize', position)
          window.removeEventListener('scroll', position, true)
        }
      }, [calendar, calendarOpen])
      const format = (raw) => {
        const digits = String(raw).replace(/\D/g, '').slice(0, 8)
        return [digits.slice(0, 4), digits.slice(4, 6), digits.slice(6, 8)].filter(Boolean).join('-')
      }
      const isRealDate = (candidate) => {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(candidate)) return false
        const parsed = new Date(`${candidate}T00:00:00.000Z`)
        return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === candidate
      }
      const commit = () => {
        if (!draft) { validValueRef.current = ''; setInvalid(false); onChange(''); return }
        const valid = isRealDate(draft) && (!max || draft <= max)
        if (valid) {
          validValueRef.current = draft
          setInvalid(false)
          onChange(draft)
        } else {
          setInvalid(true)
          setDraft(validValueRef.current ?? '')
        }
      }
      const panelElement = rootRef.current?.closest?.('.hg-daily-panel') ?? document.querySelector?.('.hg-daily-panel')
      const appearance = overlayAppearance(rootRef)
      const calendarTheme = overlayTheme(appearance)
      const chooseDate = (date) => {
        validValueRef.current = date
        setDraft(date)
        setInvalid(false)
        onChange(date)
      }
      return h('div', { ref: rootRef, className: `hg-date-field ${className}`.trim(), 'data-invalid': invalid },
        calendar && !readOnly
          ? h('button', { ref: triggerRef, type: 'button', className: 'hg-date-calendar-button', 'aria-label': label, 'aria-expanded': calendarOpen, disabled, onClick: () => setCalendarOpen((current) => !current) }, h(IconCalendar, { size: 14 }))
          : h(IconCalendar, { size: 14 }),
        h('input', {
          type: 'text',
          inputMode: 'numeric',
          className: 'hg-date-input',
          value: draft,
          maxLength: 10,
          required,
          disabled,
          readOnly,
          'aria-label': label,
          'aria-invalid': invalid,
          placeholder: 'YYYY-MM-DD',
          onClick: () => { if (calendar && !readOnly && !disabled) setCalendarOpen(true) },
          onChange: (event) => { setDraft(format(event.target.value)); setInvalid(false) },
          onBlur: commit,
          onKeyDown: (event) => { if (event.key === 'Enter') event.currentTarget.blur() },
        }),
        calendarOpen && h(SelectPortal, { host: panelElement ?? document.body }, h('div', {
          ref: popoverRef,
          className: 'hg-calendar-portal',
          'data-hg-appearance': coords?.appearance ?? appearance,
          style: { ...calendarTheme, ...(coords ? { position: 'fixed', left: coords.left, top: coords.top, transformOrigin: coords.openUp ? 'bottom center' : 'top center' } : { visibility: 'hidden' }) },
        }, h(CalendarPopover, { value: draft, max, label, onSelect: chooseDate, onClose: () => setCalendarOpen(false), appearance }))))
    }

    function CategoryPicker({ categories, value, t, busy, onSelect, onManage }) {
      return h(SelectMenu, {
        value,
        onChange: onSelect,
        label: t('category'),
        disabled: busy,
        className: 'hg-daily-picker',
        options: [
          { value: 'auto', label: t('category.auto'), icon: '🪄' },
          ...categories.map((category) => ({ value: category.id, label: categoryLabel(category, t), icon: category.icon || '🏷️' })),
        ],
        footerAction: { label: t('manageCategories'), onClick: onManage },
      })
    }

    function SettingsView({
      board,
      t,
      busy,
      notificationPermission,
      onSaveSettings,
      onRequestNotification,
      onPreviewReview,
      panelId,
    }) {
      const settings = board?.settings ?? {}
      const reminders = settings.reminders ?? { enabled: false, leadMinutes: 30 }
      const dailyReview = settings.dailyReview ?? { enabled: false, time: '21:30' }
      const notificationGranted = notificationPermission === 'granted'
      const appearance = settings.appearance === 'dark' ? 'dark' : 'light'

      return h('div', { id: panelId, className: 'hg-daily-view', 'data-hg-view': 'settings', role: 'tabpanel', 'aria-labelledby': 'hg-daily-tab-settings' },
        h('div', { className: 'hg-daily-settings' },
          h('section', { className: 'hg-daily-setting-card hg-daily-appearance-card' },
            h('div', { className: 'hg-daily-setting-head' },
              h('span', { className: 'hg-daily-setting-icon' }, appearance === 'dark' ? h(IconMoon) : h(IconSun)),
              h('div', { style: { flex: 1 } },
                h('div', { className: 'hg-daily-setting-title' }, t('appearanceTitle')),
                h('div', { className: 'hg-daily-setting-hint' }, t('appearanceHint'))),
              h('div', { className: 'hg-daily-appearance-options', role: 'group', 'aria-label': t('appearanceTitle') },
                h('button', { type: 'button', className: 'hg-daily-appearance-option', 'data-appearance': 'light', 'aria-pressed': appearance === 'light', disabled: busy, onClick: () => onSaveSettings({ appearance: 'light' }) }, h(IconSun), t('appearanceLight')),
                h('button', { type: 'button', className: 'hg-daily-appearance-option', 'data-appearance': 'dark', 'aria-pressed': appearance === 'dark', disabled: busy, onClick: () => onSaveSettings({ appearance: 'dark' }) }, h(IconMoon), t('appearanceDark'))))),
          h('section', { className: 'hg-daily-setting-card' },
            h('div', { className: 'hg-daily-setting-head' },
              h('span', { className: 'hg-daily-setting-icon' }, h(IconBell)),
              h('div', { style: { flex: 1 } },
                h('div', { className: 'hg-daily-setting-title' }, t('reminderTitle')),
                h('div', { className: 'hg-daily-setting-hint' }, t('reminderHint'))),
              h('button', { type: 'button', className: 'hg-daily-switch', role: 'switch', 'aria-checked': reminders.enabled === true, 'aria-label': t('reminderTitle'), disabled: busy, onClick: () => onSaveSettings({ reminders: { enabled: reminders.enabled !== true, leadMinutes: reminders.leadMinutes ?? 30 } }) })),
            h('div', { className: 'hg-daily-setting-controls' },
              h('label', { className: 'hg-daily-label' }, t('reminderLead')),
              h(SelectMenu, {
                value: reminders.leadMinutes ?? 30,
                label: t('reminderLead'),
                disabled: busy,
                onChange: (value) => onSaveSettings({ reminders: { enabled: reminders.enabled === true, leadMinutes: Number(value) } }),
                options: [5, 10, 15, 30, 60].map((value) => ({ value, label: `${value} ${t('minutes')}`, icon: '⏱️' })),
              }),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy || notificationGranted, onClick: onRequestNotification }, h(IconBell), notificationGranted ? t('notificationGranted') : t('enableNotification'))),
            !notificationGranted && h('p', { className: 'hg-daily-data-hint' }, t('notificationDenied'))),
          h('section', { className: 'hg-daily-setting-card' },
            h('div', { className: 'hg-daily-setting-head' },
              h('span', { className: 'hg-daily-setting-icon' }, h(IconSun)),
              h('div', { style: { flex: 1 } },
                h('div', { className: 'hg-daily-setting-title' }, t('dailyReviewEnabled')),
                h('div', { className: 'hg-daily-setting-hint' }, t('dailyReviewHint'))),
              h('button', { type: 'button', className: 'hg-daily-switch', role: 'switch', 'aria-checked': dailyReview.enabled === true, 'aria-label': t('dailyReviewEnabled'), disabled: busy, onClick: () => onSaveSettings({ dailyReview: { enabled: dailyReview.enabled !== true, time: dailyReview.time ?? '21:30' } }) })),
            h('div', { className: 'hg-daily-setting-controls' },
              h('label', { className: 'hg-daily-label' }, t('reviewTime')),
              h(TimeField, { value: dailyReview.time ?? '21:30', label: t('reviewTime'), disabled: busy, onChange: (value) => onSaveSettings({ dailyReview: { enabled: dailyReview.enabled === true, time: value } }) }),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onPreviewReview }, h(IconSun), t('previewReview')))),
          h('section', { className: 'hg-daily-setting-card hg-daily-mobile-sync', 'data-hg-mobile-sync': '' },
            h('div', { className: 'hg-daily-setting-head' },
              h('span', { className: 'hg-daily-setting-icon' }, h(IconLink)),
              h('div', { style: { flex: 1 } },
                h('div', { className: 'hg-daily-setting-title' }, t('mobileSyncTitle')),
                h('div', { className: 'hg-daily-setting-hint' }, t('mobileSyncHint'))),
              h('span', { className: 'hg-daily-status' }, t('mobileSyncStatus'))))))
    }

    function ScheduleView({ board, t, today, busy, onEdit, onToggle, onDelete, onSaveSettings, onImportTimetable, onAddGoalAt }) {
      const events = (Array.isArray(board?.schedule) ? board.schedule : [])
        .filter((event) => event.date === today)
        .slice()
        .sort((left, right) => left.start.localeCompare(right.start) || left.title.localeCompare(right.title))
      const scheduleSettings = board?.settings?.schedule ?? { mode: 'student', workStart: '09:00', workEnd: '18:00' }
      const mode = scheduleSettings.mode === 'work' ? 'work' : 'student'
      const weekday = new Date(`${today}T12:00:00Z`).getUTCDay() || 7
      const classes = mode === 'student'
        ? (Array.isArray(board?.timetable) ? board.timetable : []).filter((item) => item.weekday === weekday)
        : []
      const done = events.filter((event) => event.completed).length
      const toMinutes = scheduleMinutes
      const toClock = scheduleClock
      const [showFullDay, setShowFullDay] = React.useState(true)
      const dayStart = showFullDay ? 0 : toMinutes('06:00')
      const dayEnd = showFullDay ? 1439 : toMinutes('23:30')
      const now = new Date()
      const shanghaiTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
      const [nowHour, nowMinute] = shanghaiTime.split(':').map(Number)
      const nowMinutes = nowHour * 60 + nowMinute
      const currentHour = Math.floor(nowMinutes / 60)
      const suggestedStart = nowMinutes < dayStart ? toClock(dayStart) : nowMinutes >= dayEnd ? toClock(dayEnd) : toClock(Math.min(dayEnd, Math.ceil(nowMinutes / 30) * 30))
      const currentEvent = events.find((event) => nowMinutes >= toMinutes(event.start) && nowMinutes < toMinutes(event.end || addScheduleMinutes(event.start, 30)))
      const nextEvent = events.find((event) => !event.completed && toMinutes(event.start) > nowMinutes)
      const workStart = toMinutes(scheduleSettings.workStart)
      const workEnd = toMinutes(scheduleSettings.workEnd)
      const busyRanges = [
        ...(mode === 'student' ? classes : []).map((item) => [toMinutes(item.start), toMinutes(item.end)]),
        ...events.map((event) => [toMinutes(event.start), toMinutes(event.end) + (event.end ? 0 : 30)]),
      ].filter(([start, end]) => end > start).sort((left, right) => left[0] - right[0])
      const segments = (mode === 'work' && workEnd > workStart
        ? [[dayStart, workStart, 'beforeWork'], [workStart, workEnd, 'inWork'], [workEnd, dayEnd, 'afterWork']]
        : [[dayStart, dayEnd, 'freeTime']])
        .map(([start, end, label]) => [Math.max(dayStart, start), Math.min(dayEnd, end), label])
        .filter(([start, end]) => end - start >= 30)
      const freeSlots = []
      for (const [segmentStart, segmentEnd, label] of segments) {
        if (segmentEnd - segmentStart < 30) continue
        let cursor = segmentStart
        for (const [start, end] of busyRanges) {
          if (end <= cursor) continue
          if (start >= segmentEnd) break
          if (start - cursor >= 30) freeSlots.push([cursor, start, label])
          cursor = Math.max(cursor, end)
          if (cursor >= segmentEnd) break
        }
        if (segmentEnd - cursor >= 30) freeSlots.push([cursor, segmentEnd, label])
      }
      const [statusFilter, setStatusFilter] = React.useState('all')
      const [pendingDelete, setPendingDelete] = React.useState('')
      const visibleEvents = events.filter((event) => statusFilter === 'all' || (statusFilter === 'open' ? !event.completed : event.completed))
      const focusEvent = currentEvent && !currentEvent.completed ? currentEvent : nextEvent
      const focusCountdown = focusEvent
        ? Math.max(0, (focusEvent === currentEvent
          ? toMinutes(focusEvent.end || addScheduleMinutes(focusEvent.start, 30))
          : toMinutes(focusEvent.start)) - nowMinutes)
        : 0
      const hours = Array.from({ length: showFullDay ? 24 : 19 }, (_, index) => showFullDay ? index : index + 6)
      const updateSettings = (patch) => onSaveSettings({ schedule: { ...scheduleSettings, ...patch } })
      const jumpToNow = () => {
        const scroll = () => {
          const row = document.querySelector(`[data-hour="${String(currentHour).padStart(2, '0')}:00"]`)
          row?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
        }
        if (currentHour < 6 && !showFullDay) {
          setShowFullDay(true)
          window.requestAnimationFrame?.(scroll)
        } else {
          scroll()
        }
      }
      return h('section', { className: 'hg-daily-schedule', 'data-hg-schedule': mode, 'data-hg-schedule-simple': 'true' },
        h('div', { className: 'hg-daily-schedule-head' },
          h('span', { className: 'hg-daily-schedule-icon', 'aria-hidden': true }, h(IconClock, { size: 18 })),
          h('div', { className: 'hg-daily-schedule-heading' },
            h('h3', null, t('scheduleTitle')),
            h('p', null, t('scheduleHint'))),
          h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy, onClick: () => onEdit({ date: today, start: suggestedStart, end: null, title: '', notes: '' }) }, h(IconPlus), t('scheduleAdd'))),
        focusEvent && h('section', { className: 'hg-daily-schedule-focus', 'data-hg-schedule-focus': focusEvent.id, 'data-current': String(focusEvent === currentEvent) },
          h('div', { className: 'hg-daily-schedule-focus-copy' },
            h('span', { className: 'hg-daily-schedule-focus-label' }, focusEvent === currentEvent ? h(IconClock, { size: 12 }) : h(IconTasks, { size: 12 }), t(focusEvent === currentEvent ? 'scheduleInProgress' : 'scheduleUpNext')),
            h('strong', null, focusEvent.title),
            h('span', { className: 'hg-daily-schedule-focus-meta' }, `${focusEvent.start}${focusEvent.end ? `–${focusEvent.end}` : ''} · ${interpolate(t(focusEvent === currentEvent ? 'scheduleEndsIn' : 'scheduleStartsIn'), { count: focusCountdown })}`)),
          h('div', { className: 'hg-daily-schedule-focus-actions' },
            h('button', { type: 'button', className: 'hg-daily-check', role: 'checkbox', 'aria-checked': false, 'aria-label': `${focusEvent.title} · ${t('completed')}`, disabled: busy, onClick: () => onToggle(focusEvent) }, h(IconCheck, { size: 13 })),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => onEdit(focusEvent) }, h(IconEdit, { size: 13 }), t('scheduleEdit')))),
        h('div', { className: 'hg-daily-schedule-filters', role: 'group', 'aria-label': t('scheduleTitle') },
          [['all', 'filterAll', events.length], ['open', 'filterOpen', events.filter((event) => !event.completed).length], ['done', 'filterDone', events.filter((event) => event.completed).length]].map(([value, key, count]) =>
            h('button', { key: value, type: 'button', 'data-hg-schedule-filter': value, 'aria-pressed': statusFilter === value, disabled: busy, onClick: () => { if (statusFilter !== value) setStatusFilter(value) } },
              statusFilter === value && h(IconCheck, { size: 11 }), h('span', { className: 'hg-daily-schedule-filter-label' }, t(key)), h('span', { className: 'hg-daily-schedule-filter-count' }, count)))),
        h('div', { className: 'hg-daily-schedule-mode', role: 'group', 'aria-label': t('scheduleTitle') },
          h('button', { type: 'button', 'aria-pressed': mode === 'student', disabled: busy, onClick: () => updateSettings({ mode: 'student' }) }, h(IconTasks, { size: 13 }), t('studentMode')),
          h('button', { type: 'button', 'aria-pressed': mode === 'work', disabled: busy, onClick: () => updateSettings({ mode: 'work' }) }, h(IconLink, { size: 13 }), t('workMode'))),
        mode === 'student'
          ? h('div', { className: 'hg-daily-schedule-mode-info' },
              h('span', null, `${t('classAt')} · ${classes.length}`),
              h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onImportTimetable }, h(IconUpload), t('importTimetable')))
          : h('div', { className: 'hg-daily-schedule-mode-info hg-daily-work-controls' },
              h('span', null, t('workTime')),
              h(TimeField, { value: scheduleSettings.workStart, label: t('scheduleStart'), disabled: busy, onChange: (value) => updateSettings({ workStart: value }) }),
              h('span', null, '–'),
              h(TimeField, { value: scheduleSettings.workEnd, label: t('scheduleEnd'), disabled: busy, onChange: (value) => updateSettings({ workEnd: value }) })),
        freeSlots.length > 0 && h('div', { className: 'hg-daily-free-slots', 'data-hg-free-slots': mode },
          h('span', { className: 'hg-daily-free-slots-label' }, t('freeSlotHint')),
          ...freeSlots.slice(0, 8).map(([start, end, label]) => h('button', { key: `${start}-${end}`, type: 'button', disabled: busy, title: t('arrangeGoal'), onClick: () => onAddGoalAt(toClock(start), toClock(end)) },
            h(IconTasks, { size: 11 }), `${t(label)} ${toClock(start)}–${toClock(end)}`))),
        h('div', { className: 'hg-daily-schedule-toolbar' },
          h('span', { className: 'hg-daily-schedule-summary' }, interpolate(t('scheduleCompleted'), { done, total: events.length })),
          nextEvent && h('span', { className: 'hg-daily-schedule-next' }, interpolate(t('scheduleNext'), { time: nextEvent.start, title: nextEvent.title })),
          h('button', { type: 'button', className: 'hg-daily-link-button', disabled: busy, onClick: jumpToNow }, h(IconClock, { size: 12 }), `${t('scheduleNow')} ${shanghaiTime}`),
          h('button', { type: 'button', className: 'hg-daily-link-button', disabled: busy, onClick: () => setShowFullDay((value) => !value) }, t(showFullDay ? 'scheduleHideEarly' : 'scheduleShowEarly'))),
        events.length > 0 && h('section', { className: 'hg-daily-schedule-agenda', 'data-hg-schedule-agenda': '' },
          h('h4', { className: 'hg-daily-schedule-agenda-title' }, t('scheduleAgenda')),
          h('div', { className: 'hg-daily-schedule-agenda-list' }, events.map((event) => h('button', {
            key: `agenda-${event.id}`,
            type: 'button',
            className: 'hg-daily-schedule-agenda-item',
            'data-agenda-id': event.id,
            'data-current': String(event.id === currentEvent?.id),
            'data-next': String(event.id === nextEvent?.id),
            'data-completed': String(event.completed),
            disabled: busy,
            onClick: () => onEdit(event),
          },
            h('span', { className: 'hg-daily-schedule-agenda-time' }, `${event.start}${event.end ? `–${event.end}` : ''}`),
            h('span', { className: 'hg-daily-schedule-agenda-name' }, event.title),
            event.id === currentEvent?.id && h('span', { className: 'hg-daily-schedule-agenda-badge' }, t('scheduleCurrent')),
            event.completed && h('span', { className: 'hg-daily-schedule-agenda-badge', 'data-done': 'true' }, t('completed')))))),
        visibleEvents.length === 0 && classes.length === 0 && h('div', { className: 'hg-daily-schedule-empty' }, t(statusFilter === 'all' ? 'scheduleEmpty' : 'scheduleFilterEmpty')),
        h('div', { className: 'hg-daily-timeline' }, hours.map((hour) => {
          const label = `${String(hour).padStart(2, '0')}:00`
          const hourEvents = visibleEvents.filter((event) => Number(event.start.slice(0, 2)) === hour)
          const hourClasses = classes.filter((item) => Number(item.start.slice(0, 2)) === hour)
          const showWorkBlock = mode === 'work' && hour === Math.floor(workStart / 60)
          const empty = hourEvents.length === 0 && hourClasses.length === 0 && !showWorkBlock
          return h('div', { key: label, className: 'hg-daily-time-row', 'data-hour': label, 'data-current': String(hour === currentHour), 'data-empty': String(empty) },
            h('div', { className: 'hg-daily-time-label' }, label, hour === currentHour && h('span', { className: 'hg-daily-schedule-now-dot', 'aria-hidden': true })),

            h('div', { className: 'hg-daily-time-content' },
              showWorkBlock && h('article', { className: 'hg-daily-schedule-event hg-daily-schedule-work-block', 'data-hg-work-block': '' },
                h('span', { className: 'hg-daily-schedule-class-icon', 'aria-hidden': true }, '💼'),
                h('div', { className: 'hg-daily-schedule-event-copy' },
                  h('span', { className: 'hg-daily-schedule-event-time' }, `${scheduleSettings.workStart}–${scheduleSettings.workEnd}`),
                  h('span', { className: 'hg-daily-schedule-event-title' }, t('workBlock')))),
              hourClasses.map((item) => h('article', { key: `class-${item.id}`, className: 'hg-daily-schedule-event hg-daily-schedule-class', 'data-hg-class': item.id },
                h('span', { className: 'hg-daily-schedule-class-icon', 'aria-hidden': true }, '📚'),
                h('div', { className: 'hg-daily-schedule-event-copy' },
                  h('div', { className: 'hg-daily-schedule-event-time' }, `${item.start}–${item.end}`),
                  h('div', { className: 'hg-daily-schedule-event-title' }, item.title)),
                h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => onAddGoalAt(item.end, null) }, h(IconTasks, { size: 12 }), t('arrangeGoal')))),
              hourEvents.map((event) => h('article', { key: event.id, className: 'hg-daily-schedule-event', 'data-hg-schedule-event': event.id, 'data-completed': String(event.completed) },
                h('button', { type: 'button', className: 'hg-daily-check', role: 'checkbox', 'aria-checked': event.completed, 'aria-label': `${event.title} · ${event.completed ? t('reopened') : t('completed')}`, disabled: busy, onClick: () => onToggle(event) }, h(IconCheck, { size: 13 })),
                h('button', { type: 'button', className: 'hg-daily-schedule-event-copy hg-daily-schedule-event-edit', onClick: () => onEdit(event) },
                  h('span', { className: 'hg-daily-schedule-event-time' }, `${event.start}${event.end ? `–${event.end}` : ''}`),
                  h('span', { className: 'hg-daily-schedule-event-title' }, event.title),
                  event.notes && h('span', { className: 'hg-daily-schedule-event-notes' }, event.notes)),
                pendingDelete === event.id
                  ? h('div', { className: 'hg-daily-delete-confirm' },
                      h('button', { type: 'button', className: 'hg-daily-confirm-button', disabled: busy, onClick: () => { onDelete(event); setPendingDelete('') } }, t('confirmDelete')),
                      h('button', { type: 'button', className: 'hg-daily-cancel-button', onClick: () => setPendingDelete('') }, t('cancel')))
                  : h('div', { className: 'hg-daily-actions' },
                      h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('scheduleEdit'), title: t('scheduleEdit'), disabled: busy, onClick: () => onEdit(event) }, h(IconEdit)),
                      h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('delete'), title: t('delete'), disabled: busy, onClick: () => setPendingDelete(event.id) }, h(IconTrash))))),
              h('div', { className: 'hg-daily-time-actions' },
                h('button', { type: 'button', className: 'hg-daily-time-add', 'aria-label': interpolate(t('scheduleQuickAdd'), { time: label }), title: interpolate(t('scheduleQuickAdd'), { time: label }), disabled: busy, onClick: () => onAddGoalAt(label === '24:00' ? '23:30' : label) }, h(IconPlus, { size: 12 })),
                h('button', { type: 'button', className: 'hg-daily-time-add', 'aria-label': t('arrangeGoal'), title: t('arrangeGoal'), disabled: busy, onClick: () => onAddGoalAt(label === '24:00' ? '23:30' : label) }, h(IconTasks, { size: 11 })))))
          })))
    }

    function TimetableImport({ t, busy, initialText = '', onImport, onClose }) {
      const [text, setText] = React.useState(initialText)
      const [formError, setFormError] = React.useState('')
      const [clearArmed, setClearArmed] = React.useState(false)
      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])
      const submit = (event) => {
        event.preventDefault()
        const weekdayMap = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '日': 7, '天': 7, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, mon: 1, monday: 1, tue: 2, tuesday: 2, wed: 3, wednesday: 3, thu: 4, thursday: 4, fri: 5, friday: 5, sat: 6, saturday: 6, sun: 7, sunday: 7 }
        const entries = []
        for (const [index, rawLine] of text.split(/\r?\n/).entries()) {
          const line = rawLine.trim()
          if (!line) continue
          const match = /^(?:(?:周|星期)\s*)?([一二三四五六日天1-7]|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\s+(\d{1,2}):(\d{2})\s*[-–—~至]\s*(\d{1,2}):(\d{2})\s+(.+)$/i.exec(line)
          if (!match) { setFormError(`${t('loadFailed')} · ${index + 1}`); return }
          const startHour = Number(match[2])
          const startMinute = Number(match[3])
          const endHour = Number(match[4])
          const endMinute = Number(match[5])
          if (startHour > 23 || endHour > 23 || startMinute > 59 || endMinute > 59) { setFormError(`${t('scheduleTime')} · ${index + 1}`); return }
          const start = `${String(startHour).padStart(2, '0')}:${String(startMinute).padStart(2, '0')}`
          const end = `${String(endHour).padStart(2, '0')}:${String(endMinute).padStart(2, '0')}`
          if (end <= start) { setFormError(`${t('scheduleEnd')} · ${index + 1}`); return }
          const weekday = weekdayMap[match[1].toLowerCase()]
          if (entries.some((entry) => entry.weekday === weekday && scheduleRangesOverlap({ start, end }, entry))) { setFormError(`${t('scheduleConflict')} · ${index + 1}`); return }
          entries.push({ id: globalThis.crypto?.randomUUID?.() ?? `timetable-${Date.now()}-${index}`, weekday, start, end, title: match[6].trim() })
        }
        if (entries.length === 0) { setFormError(t('timetableHint')); return }
        setFormError('')
        onImport(entries)
      }
      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('form', { className: 'hg-daily-editor', 'data-hg-timetable-editor': '', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('timetableImport'), onSubmit: submit },
          h('h3', { className: 'hg-daily-editor-title' }, t('timetableImport')),
          h('p', { className: 'hg-daily-manager-hint' }, t('timetableHint')),
          h('textarea', { className: 'hg-daily-textarea hg-daily-timetable-textarea', value: text, placeholder: t('timetablePlaceholder'), onChange: (event) => setText(event.target.value) }),
          formError && h('div', { className: 'hg-daily-field-error', role: 'alert' }, formError),
          h('div', { className: 'hg-daily-editor-actions' },
            initialText && h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'danger', disabled: busy, onClick: () => { if (!clearArmed) { setClearArmed(true); return } onImport([]) } }, clearArmed ? t('confirmDelete') : t('scheduleClearTimetable')),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('cancel')),
            h('button', { type: 'submit', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy || !text.trim() }, t('importData')))))
    }

    function ScheduleEditor({ board, draft, t, busy, onSave, onDelete, onClose }) {
      const [date, setDate] = React.useState(draft.date)
      const goals = (Array.isArray(board?.tasks) ? board.tasks : []).filter((task) => task.date === date && (!task.completed || task.id === draft.goalId))
      const initialGoalId = draft.goalId ?? (draft.pickGoal ? goals.find((task) => task.title === draft.title)?.id ?? '' : '')
      const [start, setStart] = React.useState(draft.start)
      const slotDuration = draft.slotEnd ? Math.max(0, Math.min(60, scheduleMinutes(draft.slotEnd) - scheduleMinutes(draft.start))) : 0
      const [end, setEnd] = React.useState(draft.end ?? (slotDuration > 0 ? addScheduleMinutes(draft.start, slotDuration) : ''))
      const [goalId, setGoalId] = React.useState(initialGoalId)
      const [title, setTitle] = React.useState(draft.title ?? '')
      const [notes, setNotes] = React.useState(draft.notes ?? '')
      const [formError, setFormError] = React.useState('')
      const [deleteArmed, setDeleteArmed] = React.useState(false)
      const selectedGoal = goals.find((task) => task.id === goalId)
      const scheduledGoalIds = new Set((Array.isArray(board?.schedule) ? board.schedule : []).filter((entry) => entry.date === date && entry.goalId && entry.id !== draft.id).map((entry) => entry.goalId))
      const chooseGoal = (id) => {
        setGoalId(id)
        const goal = goals.find((task) => task.id === id)
        setTitle(goal?.title ?? '')
        setFormError('')
      }
      const candidate = { start, end: end || null, title: title || selectedGoal?.title || '日程' }
      const eventConflict = (Array.isArray(board?.schedule) ? board.schedule : []).find((entry) => entry.date === date && entry.id !== draft.id && scheduleRangesOverlap(candidate, entry))
      const weekday = new Date(`${date}T12:00:00Z`).getUTCDay() || 7
      const classConflict = board?.settings?.schedule?.mode !== 'work'
        ? (Array.isArray(board?.timetable) ? board.timetable : []).find((entry) => entry.weekday === weekday && scheduleRangesOverlap(candidate, entry))
        : null
      const conflictMessage = eventConflict ? `“${eventConflict.title}”` : classConflict ? `“${classConflict.title}”` : ''
      const maxEndMinutes = draft.slotEnd ? scheduleMinutes(draft.slotEnd) : 1439
      const durationOptions = [30, 60, 90].filter((minutes) => scheduleMinutes(start) + minutes <= maxEndMinutes)
      const setDuration = (minutes) => {
        setEnd(scheduleClock(Math.min(maxEndMinutes, scheduleMinutes(start) + minutes)))
        setFormError('')
      }
      const changeStart = (value) => {
        const duration = end ? scheduleMinutes(end) - scheduleMinutes(start) : 0
        setStart(value)
        if (duration > 0) {
          setEnd(scheduleClock(Math.min(maxEndMinutes, scheduleMinutes(value) + duration)))
        }
        setFormError('')
      }

      React.useEffect(() => {
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          onClose()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [onClose])

      const submit = (event) => {
        event.preventDefault()
        if (busy || !date || !start || !title.trim()) return
        if (end && end <= start) {
          setFormError(t('scheduleEnd'))
          return
        }
        if (draft.slotEnd && end > draft.slotEnd) {
          setFormError(`${t('scheduleEnd')} · ${draft.slotEnd}`)
          return
        }
        if (conflictMessage) {
          setFormError(interpolate(t('scheduleConflict'), { message: conflictMessage }))
          return
        }
        setFormError('')
        onSave({ action: 'schedule_save', id: draft.id, date, start, end: end || null, goalId: goalId || null, title: title.trim(), notes: notes.trim() })
      }

      return h('div', { className: 'hg-daily-editor-backdrop', onMouseDown: (event) => { if (event.target === event.currentTarget) onClose() } },
        h('form', { className: 'hg-daily-editor hg-daily-schedule-editor', 'data-hg-schedule-editor': '', 'data-hg-schedule-simple': 'true', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('scheduleTitle'), onSubmit: submit },
          h('h3', { className: 'hg-daily-editor-title' }, draft.id ? t('scheduleEdit') : t('scheduleAdd')),
          h('div', { className: 'hg-daily-field-grid' },
            h('label', { className: 'hg-daily-field hg-daily-schedule-date' },
              h('span', { className: 'hg-daily-label' }, t('journalDate')),
              h(DateField, { value: date, label: t('journalDate'), readOnly: true, title: t('tabToday') })),

            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('scheduleStart')),
              h(TimeField, { value: start, label: t('scheduleStart'), required: true, onChange: changeStart })),
            h('label', { className: 'hg-daily-field' },
              h('span', { className: 'hg-daily-label' }, t('scheduleEnd')),
              h(TimeField, { value: end, max: draft.slotEnd || undefined, label: t('scheduleEnd'), onChange: setEnd }))),
          !end && durationOptions.length > 0 && h('div', { className: 'hg-daily-schedule-suggestions', 'data-hg-schedule-suggestions': '' },
            h('span', { className: 'hg-daily-label' }, t('scheduleSuggestEnd')),
            h('div', { className: 'hg-daily-duration-row', role: 'group', 'aria-label': t('scheduleSuggestEnd') },
              durationOptions.map((minutes) => h('button', { key: minutes, type: 'button', className: 'hg-daily-duration-button', 'data-minutes': minutes, disabled: busy, onClick: () => setDuration(minutes) }, `${minutes} ${t('minutes')}`)))),
          h('label', { className: 'hg-daily-field hg-daily-schedule-goal' },
            h('span', { className: 'hg-daily-label' }, t('scheduleChooseGoal')),
            h(SelectMenu, {
              value: goalId,
              autoFocus: false,
              label: t('scheduleChooseGoal'),
              onChange: chooseGoal,
              leadingOptions: [{ value: '', label: t('scheduleNoGoal'), icon: '—' }],
              groups: categoriesOf(board).map((category) => ({
                label: `${category.icon || '🏷️'} ${categoryLabel(category, t)}`,
                options: goals.filter((task) => taskCategory(task, board) === category.id).map((task) => ({
                  value: task.id,
                  label: plainGoalTitle(task.title, t),
                  description: scheduledGoalIds.has(task.id) ? t('scheduleGoalScheduled') : '',
                })),
              })),
            })),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('title')),
            h('input', { className: 'hg-daily-input', value: title, maxLength: 200, required: true, readOnly: Boolean(selectedGoal), autoFocus: !selectedGoal, placeholder: t('titlePlaceholder'), onChange: (event) => { setGoalId(''); setTitle(event.target.value) } })),
          h('label', { className: 'hg-daily-field' },
            h('span', { className: 'hg-daily-label' }, t('notes')),
            h('textarea', { className: 'hg-daily-textarea', value: notes, maxLength: 2000, placeholder: t('notesPlaceholder'), onChange: (event) => setNotes(event.target.value) })),
          conflictMessage && h('div', { className: 'hg-daily-schedule-conflict', role: 'alert' }, interpolate(t('scheduleConflict'), { message: conflictMessage })),
          formError && h('div', { className: 'hg-daily-field-error', role: 'alert' }, formError),
          h('div', { className: 'hg-daily-editor-actions' },
            draft.id && h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'danger', disabled: busy, onClick: () => { if (!deleteArmed) { setDeleteArmed(true); return } onDelete(draft) } }, deleteArmed ? t('confirmDelete') : t('delete')),
            h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: onClose }, t('cancel')),
            h('button', { type: 'submit', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy || !date || !start || !title.trim() }, t('save')))))
    }

    const PanelBoundary = React.Component
      ? class PanelBoundary extends React.Component {
          constructor(props) {
            super(props)
            this.state = { error: null }
          }
          static getDerivedStateFromError(error) {
            return { error }
          }
          componentDidCatch(error, info) {
            console.error('[hungerg-daily-goals] panel render failed:', error, info)
          }
          render() {
            if (this.state.error) {
              return h('div', { className: 'hg-daily-error', role: 'alert', style: { margin: 16 } },
                h('span', null, `${this.props.t('meta.title')}面板加载失败：${this.state.error?.message || String(this.state.error)}`),
                h('button', { type: 'button', className: 'hg-daily-retry', onClick: () => window.location.reload() }, '重新加载'))
            }
            return this.props.children
          }
        }
      : function PanelBoundary({ children }) { return children }

    const OverlayBoundary = React.Component
      ? class OverlayBoundary extends React.Component {
          constructor(props) {
            super(props)
            this.state = { error: null }
          }
          static getDerivedStateFromError(error) {
            return { error }
          }
          componentDidCatch(error, info) {
            console.error('[hungerg-daily-goals] overlay render failed:', error, info)
          }
          render() {
            if (this.state.error) {
              return h('div', { className: 'hg-daily-layer' },
                h('button', { type: 'button', className: 'hg-daily-scrim', 'aria-label': this.props.t('close'), onClick: () => panelStore.set({ open: false }) }),
                h('section', { className: 'hg-daily-panel', role: 'alert', style: { padding: 20, overflow: 'auto' } },
                  h('h2', null, `${this.props.t('meta.title')}面板加载失败`),
                  h('p', null, this.state.error?.message || String(this.state.error)),
                  h('button', { type: 'button', className: 'hg-daily-button', onClick: () => window.location.reload() }, '重新加载')))
            }
            return h(TaskOverlay, this.props)
          }
        }
      : function OverlayBoundary(props) { return h(TaskOverlay, props) }

    function TaskOverlay({ t, getLocale }) {
      const state = usePanelStore()
      useLocaleRevision()
      const locale = getLocale()
      const [loading, setLoading] = React.useState(false)
      const [error, setError] = React.useState('')
      const [view, setView] = React.useState('today')
      const [todayMode, setTodayMode] = React.useState('goals')
      const [scheduleEditor, setScheduleEditor] = React.useState(null)
      const [planEditorOpen, setPlanEditorOpen] = React.useState(false)
      const [timetableOpen, setTimetableOpen] = React.useState(false)
      const [selectedDate, setSelectedDate] = React.useState('')
      const [filter, setFilter] = React.useState('all')
      const [quickTitle, setQuickTitle] = React.useState('')
      const [quickCategory, setQuickCategory] = React.useState('other')
      const [batchMode, setBatchMode] = React.useState(false)
      const [collapsed, setCollapsed] = React.useState({})
      const [busy, setBusy] = React.useState('')
      const [editor, setEditor] = React.useState(null)
      const [categoryManagerOpen, setCategoryManagerOpen] = React.useState(false)
      const [pendingDelete, setPendingDelete] = React.useState(null)
      const [completingIds, setCompletingIds] = React.useState([])
      const [recentlyAddedIds, setRecentlyAddedIds] = React.useState([])
      const [composerFlash, setComposerFlash] = React.useState(false)
      const [journalEditor, setJournalEditor] = React.useState(null)
      const [carrySelection, setCarrySelection] = React.useState([])
      const [restoreDraft, setRestoreDraft] = React.useState(null)
      const [notificationPermission, setNotificationPermission] = React.useState(() => typeof window.Notification === 'undefined' ? 'unsupported' : window.Notification.permission)
      const [intro, setIntro] = React.useState(true)
      const [viewDir, setViewDir] = React.useState('')
      const [modeDir, setModeDir] = React.useState('')
      const panelRef = React.useRef(null)
      const quickInputRef = React.useRef(null)
      const fileInputRef = React.useRef(null)
      const completionTimers = React.useRef([])
      const needsInitialResetRef = React.useRef(false)
      const refreshEpochRef = React.useRef(0)
      const refreshTicketRef = React.useRef(0)
      const loadingTicketRef = React.useRef(0)
      const mutationTicketRef = React.useRef(0)
      const mutationInFlightRef = React.useRef(false)
      const board = state.board

      React.useEffect(() => () => {
        for (const timer of completionTimers.current) window.clearTimeout(timer)
      }, [])

      React.useEffect(() => {
        const timer = window.setTimeout(() => setIntro(false), 900)
        return () => window.clearTimeout(timer)
      }, [])

      const resetPanelScroll = React.useCallback(() => {
        const panel = panelRef.current
        if (!panel) return
        panel.scrollTop = 0
        panel.scrollLeft = 0
        for (const view of panel.querySelectorAll('.hg-daily-view')) {
          view.scrollTop = 0
          view.scrollLeft = 0
        }
      }, [])

      React.useEffect(() => {
        if (!selectedDate && board?.today) setSelectedDate(board.today)
      }, [selectedDate, board?.today])

      const candidateKey = (board?.carryoverCandidates ?? []).map((task) => `${task.id}:${task.date}:${task.category}:${task.title}:${task.notes ?? ''}`).join('|')
      React.useEffect(() => {
        setCarrySelection([])
      }, [board?.today, board?.carryoverDismissed, candidateKey])

      const refresh = React.useCallback(async (silent = false) => {
        if (!silent) {
          loadingTicketRef.current += 1
          setLoading(true)
        }
        const loadingTicket = loadingTicketRef.current
        const epoch = refreshEpochRef.current
        const ticket = ++refreshTicketRef.current
        try {
          const next = await loadBoard(selectedDate && selectedDate !== state.todayBoard?.today ? selectedDate : undefined)
          if (epoch !== refreshEpochRef.current || ticket !== refreshTicketRef.current) return
          const current = panelStore.getSnapshot()
          const applyNext = () => panelStore.set({ board: next, todayBoard: selectedDate === next.today ? next : current.todayBoard })
          applyNext()
          if (current.open && needsInitialResetRef.current) {
            needsInitialResetRef.current = false
            const settle = () => {
              resetPanelScroll()
              if (typeof requestAnimationFrame === 'function') requestAnimationFrame(resetPanelScroll)
            }
            if (typeof requestAnimationFrame === 'function') requestAnimationFrame(settle)
            else settle()
            window.setTimeout(settle, 80)
          }
          setError('')
        } catch (cause) {
          if (epoch !== refreshEpochRef.current || ticket !== refreshTicketRef.current) return
          setError(cause instanceof Error ? cause.message : String(cause))
        } finally {
          if (loadingTicket === loadingTicketRef.current) setLoading(false)
        }
      }, [selectedDate, state.todayBoard?.today, resetPanelScroll])

      React.useEffect(() => {
        if (!state.open) return undefined
        refresh(false)
        const timer = window.setInterval(() => refresh(true), 10000)
        const onFocus = () => refresh(true)
        window.addEventListener('focus', onFocus)
        return () => {
          window.clearInterval(timer)
          window.removeEventListener('focus', onFocus)
        }
      }, [state.open, refresh])

      React.useEffect(() => {
        if (!state.open || state.reviewOpenNonce === 0) return
        setView('review')
        panelStore.set({ reviewOpenNonce: 0 })
      }, [state.open, state.reviewOpenNonce])

      React.useEffect(() => {
        if (!state.open) return
        needsInitialResetRef.current = true
        resetPanelScroll()
        if (typeof requestAnimationFrame === 'function') requestAnimationFrame(resetPanelScroll)
        else resetPanelScroll()
      }, [state.open, resetPanelScroll])

      React.useEffect(() => {
        if (restoreDraft === null) return undefined
        const onRestoreKey = (event) => {
          if (event.key !== 'Escape' || event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
          event.preventDefault()
          event.stopPropagation()
          setRestoreDraft(null)
        }
        document.addEventListener('keydown', onRestoreKey, true)
        return () => document.removeEventListener('keydown', onRestoreKey, true)
      }, [restoreDraft])

      React.useEffect(() => {
        if (!state.open) return undefined
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            if (event.target?.closest?.('.hg-select-menu, .hg-select-popover, .hg-calendar-portal')) return
            if (editor !== null || journalEditor !== null || scheduleEditor !== null || planEditorOpen || timetableOpen || categoryManagerOpen || restoreDraft !== null) return
            event.preventDefault()
            panelStore.set({ open: false })
            return
          }
          if (event.key !== 'Tab' || panelRef.current === null) return
          const focusable = [...panelRef.current.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')]
            .filter((element) => element.offsetParent !== null)
          if (focusable.length === 0) return
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (event.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }
        document.addEventListener('keydown', onKeyDown)
        return () => document.removeEventListener('keydown', onKeyDown)
      }, [state.open, editor, journalEditor, scheduleEditor, planEditorOpen, timetableOpen, categoryManagerOpen, restoreDraft])

      const mutate = async (body, _successMessage, options = {}) => {
        if (mutationInFlightRef.current) return null
        mutationInFlightRef.current = true
        const ticket = ++mutationTicketRef.current
        refreshEpochRef.current += 1
        setBusy(body.id || body.categoryId || body.templateId || body.action)
        setError('')
        try {
          const next = await mutateBoard(body)
          if (ticket !== mutationTicketRef.current) return null
          panelStore.set({ board: next, todayBoard: next })
          if (!options.stayOnView) setView('today')
          setSelectedDate(next.today)
          return next
        } catch (cause) {
          if (ticket !== mutationTicketRef.current) return null
          setError(cause instanceof Error ? cause.message : String(cause))
          return null
        } finally {
          refreshEpochRef.current += 1
          mutationInFlightRef.current = false
          if (ticket === mutationTicketRef.current) setBusy('')
        }
      }

      const toggleBatchMode = () => {
        setBatchMode((current) => !current)
        window.setTimeout(() => { if (quickInputRef.current) quickInputRef.current.focus() }, 0)
      }

      const addQuick = async (event) => {
        event.preventDefault()
        const titles = (batchMode ? quickTitle.split(/\r?\n/) : [quickTitle.split(/\r?\n/)[0]]).map((title) => title.trim()).filter(Boolean)
        if (titles.length === 0 || busy) return
        if (titles.length > 100) {
          setError(batchMode ? '一次最多添加 100 项任务' : '任务标题不能为空')
          return
        }
        const body = batchMode
          ? { action: 'add_many', tasks: titles.map((title) => ({ title, category: quickCategory })) }
          : { action: 'add', title: titles[0], category: quickCategory }
        const beforeIds = new Set((board?.tasks ?? []).map((task) => task.id))
        const next = await mutate(body, batchMode ? t('batchAdd') : t('added'))
        if (next !== null) {
          const addedIds = (next.tasks ?? []).filter((task) => !beforeIds.has(task.id)).map((task) => task.id)
          setQuickTitle('')
          setFilter('all')
          setRecentlyAddedIds(addedIds)
          setComposerFlash(true)
          completionTimers.current.push(window.setTimeout(() => {
            setRecentlyAddedIds([])
            setComposerFlash(false)
          }, 900))
          quickInputRef.current?.focus()
        }
      }

      const toggleTask = (task) => {
        if (busy || completingIds.length > 0 || completingIds.includes(task.id)) return
        setPendingDelete(null)
        setCompletingIds((current) => [...current, task.id])
        const run = async () => {
          await mutate({ action: 'set_completed', id: task.id, completed: !task.completed }, task.completed ? t('reopened') : t('completed'))
          completionTimers.current.push(window.setTimeout(() => {
            setCompletingIds((current) => current.filter((id) => id !== task.id))
          }, 480))
        }
        completionTimers.current.push(window.setTimeout(run, task.completed ? 80 : 180))
      }

      const saveEditor = async (draft) => {
        const body = editor?.task
          ? { action: 'update', id: editor.task.id, ...draft }
          : { action: 'add', ...draft }
        const next = await mutate(body, editor?.task ? t('saved') : t('added'))
        if (next !== null) setEditor(null)
      }

      const deleteTask = async (task) => {
        const next = await mutate({ action: 'delete', id: task.id }, t('deleted'))
        if (next !== null) {
          setPendingDelete(null)
          if (editor?.task?.id === task.id) setEditor(null)
        }
      }

      const saveJournal = async (draft) => {
        const next = await mutate(draft, t('journalSaved'), { stayOnView: true })
        if (next !== null) setJournalEditor(null)
      }

      const deleteJournal = async (entry) => {
        const next = await mutate({ action: 'journal_delete', id: entry.id }, t('journalDeleted'), { stayOnView: true })
        if (next !== null) setJournalEditor(null)
      }

      const saveSchedule = async (draft) => {
        const next = await mutate(draft, t('saved'), { stayOnView: true })
        if (next !== null) setScheduleEditor(null)
      }

      const deleteSchedule = async (entry) => {
        const next = await mutate({ action: 'schedule_delete', id: entry.id }, t('deleted'), { stayOnView: true })
        if (next !== null) setScheduleEditor(null)
      }

      const toggleSchedule = async (entry) => {
        await mutate({ action: 'schedule_set_completed', id: entry.id, completed: !entry.completed }, entry.completed ? t('reopened') : t('completed'), { stayOnView: true })
      }

      const saveScheduleTemplate = async (entry) => {
        await mutate({ action: 'schedule_template_save', id: entry.id }, t('templateSaved'), { stayOnView: true })
      }
      const applyScheduleTemplate = async (template) => {
        await mutate({ action: 'schedule_template_apply', templateId: template.id }, t('templateApplied'), { stayOnView: true })
      }
      const deleteScheduleTemplate = async (template) => {
        await mutate({ action: 'schedule_template_delete', id: template.id }, t('templateDeleted'), { stayOnView: true })
      }
      const savePlan = async (draft) => {
        const next = await mutate(draft, t('templateSaved'), { stayOnView: true })
        if (next !== null) setPlanEditorOpen(false)
      }
      const applyPlan = async (plan) => {
        await mutate({ action: 'plan_template_apply', templateId: plan.id }, t('templateApplied'), { stayOnView: true })
      }
      const deletePlan = async (plan) => {
        await mutate({ action: 'plan_template_delete', id: plan.id }, t('templateDeleted'), { stayOnView: true })
      }

      const saveTemplate = async (task) => {
        await mutate({ action: 'template_save', id: task.id }, t('templateSaved'), { stayOnView: true })
      }

      const applyTemplate = async (template) => {
        await mutate({ action: 'template_apply', templateId: template.id }, t('templateApplied'), { stayOnView: true })
      }

      const deleteTemplate = async (template) => {
        await mutate({ action: 'template_delete', id: template.id }, t('templateDeleted'), { stayOnView: true })
      }

      const saveCategory = async (body) => {
        const before = new Set(categoriesOf(board).map((category) => category.id))
        const next = await mutate(body, body.action === 'category_create' ? t('categoryCreated') : t('categoryUpdated'))
        if (next !== null) {
          if (body.action === 'category_create') {
            const created = next.categories.find((category) => category.custom && !before.has(category.id))
            if (created) setQuickCategory(created.id)
          }
          setCategoryManagerOpen(false)
        }
      }

      const deleteCategory = async (body) => {
        const next = await mutate(body, t('categoryDeleted'))
        if (next !== null) {
          if (quickCategory === body.categoryId) setQuickCategory('other')
          setCategoryManagerOpen(false)
        }
      }

      const applyCarryover = async (ids) => {
        if (ids.length === 0) return
        await mutate({ action: 'carryover', ids }, interpolate(t('carriedCount'), { count: ids.length }))
      }

      const skipCarryover = async () => {
        await mutate({ action: 'dismiss_carryover' }, t('skipToday'))
      }

      const saveSettings = async (settings) => {
        await mutate({ action: 'settings_update', settings }, t('saved'), { stayOnView: true })
      }

      const importTimetable = async (entries) => {
        const next = await mutate({ action: 'timetable_save', entries }, t('saved'), { stayOnView: true })
        if (next !== null) setTimetableOpen(false)
      }

      const requestNotification = async () => {
        if (typeof window.Notification === 'undefined') {
          setError(t('notificationDenied'))
          return
        }
        try {
          const permission = await window.Notification.requestPermission()
          setNotificationPermission(permission)
          if (permission !== 'granted') setError(t('notificationDenied'))
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : String(cause))
        }
      }

      const previewReview = async () => {
        if (typeof window.Notification !== 'undefined' && window.Notification.permission === 'granted') {
          try {
            const notification = new window.Notification(t('reviewPreview'), { body: reviewNotificationBody(board, t) })
            notification.onclick = () => {
              try { window.focus() } catch {}
              panelStore.set({ open: true, reviewOpenNonce: panelStore.getSnapshot().reviewOpenNonce + 1 })
            }
          } catch {}
        } else if (typeof window.Notification === 'undefined' || window.Notification.permission !== 'granted') {
          setError(t('notificationDenied'))
          return
        }
        setError('')
      }

      const doExport = async () => {
        setBusy('export')
        setError('')
        try {
          const data = await exportBoard()
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = url
          link.download = `daily-goals-${state.todayBoard?.today || board?.today || new Date().toISOString().slice(0, 10)}.json`
          document.body.appendChild(link)
          link.click()
          link.remove()
          URL.revokeObjectURL(url)
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : String(cause))
        } finally {
          setBusy('')
        }
      }

      const chooseRestore = () => fileInputRef.current?.click()

      const readRestoreFile = async (event) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (!file) return
        try {
          if (file.size > 8 * 1024 * 1024) throw new Error('备份文件过大')
          const data = JSON.parse(await file.text())
          setRestoreDraft({ name: file.name, board: data.board ?? data })
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : String(cause))
        }
      }

      const confirmRestore = async () => {
        if (!restoreDraft) return
        refreshEpochRef.current += 1
        setBusy('restore')
        setError('')
        try {
          const next = await restoreBoard(restoreDraft.board)
          panelStore.set({ board: next, todayBoard: next })
          setSelectedDate(next.today)
          setView('today')
          setRestoreDraft(null)
        } catch (cause) {
          setError(cause instanceof Error ? cause.message : String(cause))
        } finally {
          refreshEpochRef.current += 1
          setBusy('')
        }
      }

      if (!state.open) return null

      const today = board?.today ?? state.todayBoard?.today ?? ''
      const headerDate = view === 'history' ? board?.date ?? selectedDate ?? today : today
      const headerLabel = view === 'history' ? t('selectedDate') : t('today')

      // 切换只做两件事：换状态 + 给新挂载的内容一个方向标记。
      // 不做任何页面快照（View Transitions 会把整个应用拍一遍，那是卡顿的来源）。
      const switchView = (next) => {
        if (next === view) return
        setViewDir(VIEW_ORDER.indexOf(next) > VIEW_ORDER.indexOf(view) ? 'forward' : 'back')
        setModeDir('')
        setView(next)
        if (next === 'today') setTodayMode('goals')
        if (next !== 'history') setSelectedDate(today)
      }
      const switchDayMode = (next) => {
        if (next === todayMode) return
        setModeDir(next === 'schedule' ? 'forward' : 'back')
        setTodayMode(next)
      }
      const switchFilter = (next) => {
        if (next === filter) return
        setFilter(next)
      }
      const tasks = board?.tasks ?? []
      const categories = categoriesOf(board)
      const stats = board?.stats ?? { total: 0, completed: 0, remaining: 0, progress: 0 }
      const todayStats = state.todayBoard?.stats ?? stats
      const visibleTasks = tasks
        .filter((task) => filter === 'all' || (filter === 'open' ? !task.completed : task.completed))
        .sort((left, right) => Number(left.completed) - Number(right.completed))
      const groups = categories
        .map((category) => ({ category, tasks: visibleTasks.filter((task) => taskCategory(task, board) === category.id) }))
        .filter((group) => group.tasks.length > 0)
      const candidates = board?.carryoverCandidates ?? []
      const renderTask = (task, readOnly = false) => h(TaskRow, {
        key: task.id,
        task,
        board,
        t,
        busy: busy !== '',
        completing: completingIds.includes(task.id),
        added: recentlyAddedIds.includes(task.id),
        pendingDelete: pendingDelete === task.id,
        readOnly,
        onToggle: toggleTask,
        onEdit: (selected) => { setEditor({ task: selected }); setPendingDelete(null) },
        onDelete: (selected) => {
          if (pendingDelete !== selected.id) {
            setPendingDelete(selected.id)
            return
          }
          deleteTask(selected)
        },
        onCancelDelete: () => setPendingDelete(null),
        onSaveTemplate: saveTemplate,
      })
      const renderGroups = (readOnly = false) => groups.map((group) => h(TaskGroup, {
        key: group.category.id,
        category: group.category,
        tasks: group.tasks,
        board,
        t,
        collapsed: collapsed[group.category.id] === true,
        onToggleGroup: () => setCollapsed((current) => ({ ...current, [group.category.id]: current[group.category.id] !== true })),
        renderTask: (task) => renderTask(task, readOnly),
      }))

      return h('div', { className: 'hg-daily-layer' },
        h('button', { type: 'button', className: 'hg-daily-scrim', 'aria-label': t('close'), onClick: () => panelStore.set({ open: false }) }),
        h('section', {
          ref: panelRef,
          className: 'hg-daily-panel',
          'data-hg-appearance': board?.settings?.appearance === 'dark' ? 'dark' : 'light',
          'data-hg-intro': String(intro),
          'data-dir': viewDir || undefined,
          'data-mode-dir': modeDir || undefined,
          role: 'dialog',
          'aria-label': t('meta.title'),
          'aria-modal': 'true',
          tabIndex: -1,
        },
          h(PanelBoundary, { t },
          h('header', { className: 'hg-daily-header', 'data-hg-sky': skyPhase() },
            h('span', { className: 'hg-daily-header-decor', 'aria-hidden': true },
              h('i'), h('i'), h('i'), h('i'), h('i')),
            h('div', { className: 'hg-daily-header-row' },
              h('span', { className: 'hg-daily-heading-icon hg-daily-brand-host' }, h(BrandMark, { size: 42 })),
              h('div', { className: 'hg-daily-heading' },
                h('h2', { className: 'hg-daily-title' }, t('meta.title')),
                board && h('div', { className: 'hg-daily-date' }, `${headerLabel} · ${formatDate(headerDate, locale)}`)),
              h('div', { className: 'hg-daily-header-actions' },
                h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('manageCategories'), title: t('manageCategories'), onClick: () => setCategoryManagerOpen(true) }, h(IconFolder)),
                h('button', { type: 'button', className: 'hg-daily-icon-button', 'aria-label': t('close'), title: t('close'), onClick: () => panelStore.set({ open: false }) }, h(IconClose)))),
            h(CheerLine, { t, locale, today })),
          h('nav', { className: 'hg-daily-tabs', role: 'tablist', 'aria-label': t('meta.title') },
            [['today', 'tabToday', IconTasks], ['history', 'tabHistory', IconHistory], ['review', 'tabReview', IconChart], ['templates', 'tabTemplates', IconTemplate], ['settings', 'tabSettings', IconSettings]].map(([value, key, Icon]) =>
              h('button', {
                key: value,
                id: `hg-daily-tab-${value}`,
                type: 'button',
                className: 'hg-daily-tab',
                role: 'tab',
                'aria-selected': view === value,
                'aria-controls': `hg-daily-view-${value}`,
                tabIndex: view === value ? 0 : -1,
                onClick: () => switchView(value),
                onKeyDown: (event) => {
                  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
                  event.preventDefault()
                  const tabs = [...event.currentTarget.parentElement.querySelectorAll('[role="tab"]')]
                  const current = tabs.indexOf(event.currentTarget)
                  const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length
                  tabs[next]?.focus()
                  tabs[next]?.click()
                },
              }, h(Icon), t(key)))),
          error && h('div', { className: 'hg-daily-error', role: 'alert' },
            h('span', null, `${t('loadFailed')}：${error}`),
            h('button', { type: 'button', className: 'hg-daily-retry', onClick: () => refresh(false) }, t('retry'))),
          view === 'today' && h('div', { id: 'hg-daily-view-today', className: 'hg-daily-view', 'data-hg-view': 'today', role: 'tabpanel', 'aria-labelledby': 'hg-daily-tab-today' },
            h('div', { className: 'hg-daily-day-bar' },
              h('div', { className: 'hg-daily-day-switch', role: 'tablist', 'aria-label': t('tabToday') },
                h('button', { type: 'button', role: 'tab', tabIndex: todayMode === 'goals' ? 0 : -1, 'aria-selected': todayMode === 'goals', onClick: () => switchDayMode('goals'), onKeyDown: (event) => handleTabKeyDown(event, ['goals', 'schedule'], todayMode, switchDayMode) }, h(IconTasks, { size: 14 }), t('dayGoals')),
                h('button', { type: 'button', role: 'tab', tabIndex: todayMode === 'schedule' ? 0 : -1, 'aria-selected': todayMode === 'schedule', onClick: () => switchDayMode('schedule'), onKeyDown: (event) => handleTabKeyDown(event, ['goals', 'schedule'], todayMode, switchDayMode) }, h(IconClock, { size: 14 }), t('daySchedule')))),
            h('div', { key: todayMode, className: 'hg-daily-mode' },
            todayMode === 'goals' && h(React.Fragment, null,
            h(TodayJournalStrip, { board, t, busy: busy !== '', onEdit: () => setJournalEditor({ scope: 'daily', date: today }) }),
            h(CarryoverCard, {
              candidates,
              groups: board?.carryoverGroups,
              board,
              t,
              selected: carrySelection,
              busy: busy !== '',
              onToggle: (id) => setCarrySelection((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id]),
              onToggleAll: () => setCarrySelection(candidates.every((task) => carrySelection.includes(task.id)) ? [] : candidates.map((task) => task.id)),
              onApply: applyCarryover,
              onSkip: skipCarryover,
            }),
            h('form', { className: 'hg-daily-composer', 'data-flash': String(composerFlash), onSubmit: addQuick },
              h('div', { className: 'hg-daily-composer-row' },
                batchMode
                  ? h('textarea', { ref: quickInputRef, className: 'hg-daily-input hg-daily-batch-input', value: quickTitle, maxLength: 20000, placeholder: t('batchPlaceholder'), 'aria-label': t('batchAdd'), onChange: (event) => setQuickTitle(event.target.value) })
                  : h('input', { ref: quickInputRef, className: 'hg-daily-input', value: quickTitle, maxLength: 200, placeholder: t('quickAdd'), 'aria-label': t('quickAdd'), onChange: (event) => setQuickTitle(event.target.value) }),
                h('button', { type: 'submit', className: 'hg-daily-add-button', 'data-flash': String(composerFlash), disabled: busy !== '' || quickTitle.trim().length === 0, 'aria-label': composerFlash ? t('added') : batchMode ? t('batchAdd') : t('add') },
                  h(composerFlash ? IconCheck : IconPlus),
                  h('span', null, composerFlash ? t('added') : batchMode ? t('batchAdd') : t('add')))),
              h('div', { className: 'hg-daily-composer-tools' },
                h('button', { type: 'button', className: 'hg-daily-batch-toggle', 'data-hg-batch-toggle': '', 'aria-pressed': batchMode, onClick: toggleBatchMode }, t(batchMode ? 'singleMode' : 'batchMode')),
                h(CategoryPicker, {
                  categories,
                  value: quickCategory,
                  t,
                  busy: busy !== '',
                  onSelect: (id) => setQuickCategory(id),
                  onManage: () => setCategoryManagerOpen(true),
                }),
                h('button', { type: 'button', className: 'hg-daily-manage-button', 'aria-label': t('manageCategories'), title: t('manageCategories'), onClick: () => setCategoryManagerOpen(true) },
                  h(IconPlus, { size: 14 })))),
            h('div', { className: 'hg-daily-toolbar' },
              h('div', { className: 'hg-daily-filters', role: 'group', 'aria-label': t('meta.title') },
                ['all', 'open', 'done'].map((value) => {
                  const count = value === 'all' ? tasks.length : value === 'open' ? stats.remaining : stats.completed
                  return h('button', { key: value, type: 'button', className: 'hg-daily-filter', 'aria-pressed': filter === value, onClick: () => switchFilter(value) },
                    t(value === 'all' ? 'filterAll' : value === 'open' ? 'filterOpen' : 'filterDone'), h('span', { className: 'hg-daily-filter-count' }, count))
                }))),
            loading && board === null
              ? h('div', { className: 'hg-daily-empty' }, h('div', { className: 'hg-daily-spinner', 'aria-hidden': true }), h('p', { className: 'hg-daily-empty-hint' }, t('loading')))
              : visibleTasks.length === 0
                ? h('div', { className: 'hg-daily-empty' },
                    h('div', { className: 'hg-daily-empty-icon' }, h(IconTasks, { size: 26 })),
                    h('p', { className: 'hg-daily-empty-title' }, tasks.length === 0 ? t('emptyTitle') : t('noTasks')),
                    h('p', { className: 'hg-daily-empty-hint' }, tasks.length === 0 ? t('emptyHint') : t('assistantHint')),
                    tasks.length === 0 && h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'primary', onClick: () => quickInputRef.current?.focus() }, h(IconPlus), t('addFirst')))
                : h('div', { key: `${filter}:${board?.date ?? ''}`, className: 'hg-daily-groups' }, renderGroups(false))),
            todayMode === 'schedule' && h(ScheduleView, {
              board, t, today, busy: busy !== '',
              onEdit: (draft) => setScheduleEditor(draft ?? { date: today, start: '09:00', end: null, title: '', notes: '' }),
              onToggle: toggleSchedule, onDelete: deleteSchedule,
              onSaveSettings: saveSettings,
              onImportTimetable: () => setTimetableOpen(true),
              onAddGoalAt: (time, slotEnd = null) => {
                const minutes = slotEnd ? Math.max(0, Math.min(60, scheduleMinutes(slotEnd) - scheduleMinutes(time))) : 0
                setScheduleEditor({ date: today, start: time, end: minutes > 0 ? addScheduleMinutes(time, minutes) : null, slotEnd, title: '', notes: '', pickGoal: true })
              },
            }))),
          view === 'history' && h('div', { id: 'hg-daily-view-history', className: 'hg-daily-view', 'data-hg-view': 'history', role: 'tabpanel', 'aria-labelledby': 'hg-daily-tab-history' },
            h(HistoryNav, { date: selectedDate || today, today, t, onChange: setSelectedDate, onToday: () => setSelectedDate(today) }),
            h(TaskSummary, { stats, t, label: selectedDate || today }),
            loading && board === null
              ? h('div', { className: 'hg-daily-empty' }, h('div', { className: 'hg-daily-spinner', 'aria-hidden': true }))
              : visibleTasks.length === 0
                ? h('div', { className: 'hg-daily-empty' }, h('div', { className: 'hg-daily-empty-icon' }, h(IconHistory, { size: 26 })), h('p', { className: 'hg-daily-empty-title' }, t('noHistory')), h('p', { className: 'hg-daily-empty-hint' }, t('historyEmpty')))
                : h('div', { key: `${filter}:${board?.date ?? ''}`, className: 'hg-daily-groups' }, renderGroups(true))),
          view === 'review' && h(ReviewView, { board, t, busy: busy !== '', onExport: doExport, onImport: chooseRestore, onOpenToday: () => { setViewDir('back'); setModeDir(''); setView('today'); setFilter('open'); setSelectedDate(today) }, onEditJournal: (scope, date = today, entry = null) => setJournalEditor({ scope, date, entry }), panelId: 'hg-daily-view-review' }),
          view === 'templates' && h(TemplatesView, {
            board, todayBoard: state.todayBoard ?? board, t, busy: busy !== '', panelId: 'hg-daily-view-templates',
            onSave: saveTemplate, onApply: applyTemplate, onDelete: deleteTemplate,
            onSaveSchedule: saveScheduleTemplate, onApplySchedule: applyScheduleTemplate, onDeleteSchedule: deleteScheduleTemplate,
            onSavePlan: () => setPlanEditorOpen(true), onApplyPlan: applyPlan, onDeletePlan: deletePlan,
          }),
          view === 'settings' && h(SettingsView, {
            board,
            panelId: 'hg-daily-view-settings',
            t,
            busy: busy !== '',
            notificationPermission,
            onSaveSettings: saveSettings,
            onRequestNotification: requestNotification,
            onPreviewReview: previewReview,
          }),
          journalEditor !== null && h(JournalEditor, {
            key: `${journalEditor.scope}:${journalEditor.date}`,
            board,
            draft: journalEditor,
            t,
            busy: busy !== '',
            onSave: saveJournal,
            onDelete: deleteJournal,
            onClose: () => setJournalEditor(null),
          }),
          scheduleEditor !== null && h(ScheduleEditor, {
            board,
            goals: tasks.filter((task) => !task.completed),
            draft: scheduleEditor,
            t,
            busy: busy !== '',
            onSave: saveSchedule,
            onDelete: deleteSchedule,
            onClose: () => setScheduleEditor(null),
          }),
          timetableOpen && h(TimetableImport, {
            t,
            busy: busy !== '',
            initialText: (Array.isArray(board?.timetable) ? board.timetable : []).slice().sort((a, b) => a.weekday - b.weekday || a.start.localeCompare(b.start)).map((entry) => `周${['一', '二', '三', '四', '五', '六', '日'][entry.weekday - 1]} ${entry.start}-${entry.end} ${entry.title}`).join('\n'),
            onImport: importTimetable,
            onClose: () => setTimetableOpen(false),
          }),
          planEditorOpen && h(PlanEditor, { t, busy: busy !== '', onSave: savePlan, onClose: () => setPlanEditorOpen(false) }),
          editor !== null && h(TaskEditor, {
            task: editor.task,
            board,
            t,
            busy: busy !== '',
            initialDueAt: editor.initialDueAt,
            onSave: saveEditor,
            onDelete: deleteTask,
            onClose: () => setEditor(null),
          }),
          categoryManagerOpen && h(CategoryManager, {
            board,
            t,
            busy: busy !== '',
            onClose: () => setCategoryManagerOpen(false),
            onSave: saveCategory,
            onDelete: deleteCategory,
          }),
          restoreDraft !== null && h('div', { className: 'hg-daily-editor-backdrop' },
            h('section', { className: 'hg-daily-editor', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('importData') },
              h('h3', { className: 'hg-daily-editor-title' }, t('importData')),
              h('p', { className: 'hg-daily-manager-hint' }, `${restoreDraft.name}: ${t('importConfirm')}`),
              h('div', { className: 'hg-daily-editor-actions' },
                h('button', { type: 'button', className: 'hg-daily-button', disabled: busy, onClick: () => setRestoreDraft(null) }, t('cancel')),
                h('button', { type: 'button', className: 'hg-daily-button', 'data-kind': 'primary', disabled: busy, autoFocus: true, onClick: confirmRestore }, t('importData'))))),
          h('div', { className: 'hg-daily-splash', 'aria-hidden': true },
            h('span', { className: 'hg-daily-splash-halo' }),
            h('div', { className: 'hg-daily-splash-core' },
              h('div', { className: 'hg-daily-splash-badge' },
                h('span', { className: 'hg-daily-splash-ring' }),
                h('span', { className: 'hg-daily-splash-mark' }, h(BrandMark, { size: 54 }))),
              h('span', { className: 'hg-daily-splash-word' }, t('meta.title')),
              h('span', { className: 'hg-daily-splash-latin' }, 'GLEAM'))),
          h('input', { ref: fileInputRef, type: 'file', accept: 'application/json,.json', hidden: true, onChange: readRestoreFile }))))
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const bound = ctx.locale.bind(NS)
        const t = (key, values) => interpolate(bound(key), values)
        const getLocale = () => ctx.locale.getLocale().active

        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'hungerg-daily-goals: dictionaries')
        ctx.effect(() => ctx.locale.subscribe(() => localeStore.set((revision) => revision + 1)), 'hungerg-daily-goals: locale updates')

        const style = document.createElement('style')
        style.dataset.plugin = 'hungerg-daily-goals'
        style.dataset.pluginCss = 'client'
        style.textContent = CSS
        document.head.appendChild(style)
        ctx.effect(() => () => style.remove(), 'hungerg-daily-goals: styles')

        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions',
          id: 'hungerg-daily-goals-trigger',
          order: -20,
          label: () => t('meta.title'),
        }, (props) => h(FooterAction, { ...props, t })))

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'hungerg-daily-goals-panel',
          order: 100,
          label: () => t('meta.title'),
        }, (props) => h(OverlayBoundary, { ...props, t, getLocale })))
      },
    }
  },
})
