/**
 * FlowOS Portfolio Demo Data
 * Centralized mock data for all portfolio screens.
 * Multi-scenario architecture — switchScenario(key) swaps all scenario-specific data.
 */
const DemoData = (() => {

  // ==================== Global Data ====================

  const chain = [
    { num: 1, color: '#f59e0b', title: '表层症状', desc: '系统孤岛，业务流程横跨4-6个系统' },
    { num: 2, color: '#d97706', title: '结构矛盾', desc: '软件边界≠业务边界 N×(N-1)/2' },
    { num: 3, color: '#ca8a04', title: '根因', desc: '缺少共同语言协调机制，LLM 使可行' },
    { num: 4, color: '#16a34a', title: '第一性原理', desc: '边界不可消灭，只能被穿透' },
    { num: 5, color: '#2563eb', title: '三原语', desc: 'Identity·State·Intent' },
    { num: 6, color: '#7c3aed', title: 'Agent Mesh', desc: 'Hub 懂世界·Agent 懂自己' }
  ];

  const kpis = [
    { label: '问题分析深度', value: '3', sub: '表层→结构→根因' },
    { label: '基本原语', value: '3', sub: 'Identity·State·Intent' },
    { label: 'Agent 类型', value: '2', sub: 'Hub + Sub-Agent' },
    { label: '协议消息', value: '5', sub: 'Intent·Event·Status·Query·Capability' }
  ];

  const analyticsKpis = [
    { label: '工作流执行次数', value: '12,847', change: '↑ 23% vs 上月', up: true },
    { label: 'AI 自动映射准确率', value: '94.2%', change: '↑ 2.1% vs 上月', up: true },
    { label: '平均执行耗时', value: '1.8s', change: '↓ 0.3s vs 上月', up: true },
    { label: '异常自愈率', value: '87%', change: '⚠ 3 个待人工处理', up: false }
  ];

  const workflowPerformance = [
    { name: '新客户签约同步', count: '3,421', rate: '99.2%', rateClass: 'green', ai: '字段映射 · 实体匹配', time: '1.2s' },
    { name: '库存预警 → 采购单', count: '2,891', rate: '97.8%', rateClass: 'green', ai: '阈值建议 · 供应商匹配', time: '0.8s' },
    { name: '月度报表自动生成', count: '856', rate: '100%', rateClass: 'green', ai: 'NL 描述 → SQL 生成', time: '3.5s' },
    { name: '设备异常 → 工单派发', count: '5,679', rate: '95.1%', rateClass: 'amber', ai: '故障分类 · 工程师推荐', time: '1.4s' }
  ];

  const aiCapabilities = [
    { icon: '🧠', title: 'NL → 工作流', desc: 'Hub 意图理解', bg: '#f5f3ff' },
    { icon: '🔗', title: '语义 Schema 映射', desc: 'Agent 翻译', bg: '#eff6ff' },
    { icon: '🔍', title: '实体身份匹配', desc: 'Hub 协调+Agent 指纹', bg: '#ecfdf5' },
    { icon: '🩺', title: '异常自愈', desc: 'Agent 本地+Hub 全局', bg: '#fffbeb' },
    { icon: '📈', title: '流程优化建议', desc: '历史数据分析', bg: '#fef2f2' }
  ];

  const archLayers = {
    primitive: { label: '原语层 (What)', items: ['Identity', 'State', 'Intent'] },
    protocol: { label: '协议层 (How)', items: ['Query', 'Event ↑', 'Status ↓', 'Intent →', 'Capability'] },
    runtime: {
      label: '运行层 (Where)',
      hub: { name: '🤖 Hub Agent', desc: '可水平扩展 · 无状态', sub: '意图理解 · 路由 · 身份 · 状态' },
      agents: [
        { name: '🤖 CRM Agent', desc: '懂 Salesforce' },
        { name: '🤖 ERP Agent', desc: '懂金蝶' },
        { name: '🤖 OA Agent', desc: '懂飞书' },
        { name: '🤖 消息 Agent', desc: '懂企微' }
      ]
    },
    cross: { label: '横切关注点', items: ['🔐 信任层·身份令牌', '🌐 生态层·Marketplace', '🔌 连接层·API/DB/文件'] }
  };

  // ==================== Protocol Messages ====================

  const protocolMessages = [
    {
      id: 'event',
      icon: '↑',
      name: 'Event（上行事件）',
      dir: 'agent → hub',
      color: '#f59e0b',
      bg: '#fffbeb', border: '#fde68a',
      desc: 'Agent 向 Hub 报告外部系统发生的事件。一切工作流的起点。',
      payload: {
        type: 'Event',
        source: 'crm.account.created',
        data: { name: '深圳锐视科技', amount: 380000 },
        ts: '2026-05-12T14:32:08.231Z'
      },
      scenario: 'CRM Agent 检测到新客户签约 → 封装为 Event → 上报 Hub → 匹配工作流',
      detail: 'Event 是系统间通信的触发信号。Agent 持续监听外部系统的变化（Webhook/轮询），将原始事件标准化为统一格式的 Event 消息上报 Hub。Hub 的意图匹配引擎根据事件类型和载荷判定是否需要触发已注册的工作流。'
    },
    {
      id: 'intent',
      icon: '→',
      name: 'Intent（下行指令）',
      dir: 'hub → agent',
      color: '#3b82f6',
      bg: '#eff6ff', border: '#bfdbfe',
      desc: 'Hub 向 Agent 下发执行指令。告诉 Agent "做一件事"。',
      payload: {
        type: 'Intent',
        target: 'erp.supplier.create',
        args: { name: '深圳锐视科技', code: 'SUP-2847' },
        trace_id: 'wf-2847-001'
      },
      scenario: 'Hub 解析工作流 → 向 ERP Agent 下发 Intent → ERP Agent 翻译为金蝶 API 调用',
      detail: 'Hub 拆解工作流为有序的 Action 列表，每个 Action 对应一条 Intent 消息下发给目标 Agent。Intent 包含目标操作和参数，Agent 负责将其翻译为目标系统的原生 API 调用。Intent 是 Hub "说"的语言。'
    },
    {
      id: 'status',
      icon: '↓',
      name: 'Status（回报结果）',
      dir: 'agent → hub',
      color: '#10b981',
      bg: '#ecfdf5', border: '#a7f3d0',
      desc: 'Agent 向 Hub 报告执行结果。成功或失败，数据带回。',
      payload: {
        type: 'Status',
        source: 'erp.supplier.create',
        result: 'success',
        data: { supplier_code: 'SUP-2847', cost_ms: 873 },
        trace_id: 'wf-2847-001'
      },
      scenario: 'ERP Agent 执行完创建供应商 → 回报 Status → Hub 判断下一步（OA 审批）',
      detail: 'Agent 执行 Intent 后，必须将执行结果封装为 Status 回报 Hub。Status 包含执行状态（success/failure）、返回数据和性能指标。Hub 根据 Status 决定工作流下一步路由：成功后下发下一个 Intent，失败则触发异常处理或回滚。'
    },
    {
      id: 'query',
      icon: '↔',
      name: 'Query（双向查询）',
      dir: 'hub ↔ agent',
      color: '#8b5cf6',
      bg: '#f5f3ff', border: '#ddd6fe',
      desc: 'Hub 向 Agent 发起语义查询，Agent 返回匹配结果。',
      payload: {
        type: 'Query',
        intent: 'identity_resolve',
        params: { entity: '深圳锐视科技', source: 'crm', target: 'erp' },
        strategy: 'name_fuzzy + tax_id_exact'
      },
      scenario: 'Hub 需要匹配 CRM "客户" → ERP "供应商" → 向两方 Agent 发起 Query',
      detail: 'Query 是 Hub 获取 Agent 内部知识的手段。Hub 不直接访问系统数据，而是通过 Query 向 Agent 询问。Agent 基于自身 Schema 理解和本地数据返回匹配结果。Query 是 Identity Layer 的核心通信模式。'
    },
    {
      id: 'capability',
      icon: '★',
      name: 'Capability（能力注册）',
      dir: 'agent → hub',
      color: '#ef4444',
      bg: '#fef2f2', border: '#fecaca',
      desc: 'Agent 向 Hub 注册自己的能力。告诉 Hub "我懂什么、能做什么"。',
      payload: {
        type: 'Capability',
        agent: 'crm-agent',
        version: '1.2.0',
        events: ['account.created', 'account.updated', 'opportunity.won'],
        actions: ['supplier.create', 'contact.query'],
        schema: { Account: ['name', 'industry', 'annual_revenue'] }
      },
      scenario: '新 Agent 加入网格 → 向 Hub 发送 Capability → Hub 更新路由表',
      detail: 'Capability 是 Agent 的"自我介绍"。Agent 启动时（或 Schema 变更时）向 Hub 发送 Capability 消息，声明自己支持的事件类型、可执行的操作、以及 Schema 定义。Hub 据此构建全局路由表和服务目录，实现"热插拔"——Agent 加入/离开无需停机。'
    }
  ];

  const scenarios = {

    // ---------- Scenario 1: 新客户签约同步 ----------
    'new-customer': {
      name: '新客户签约同步',
      desc: 'CRM 签约 → ERP 创建供应商 → OA 审批 → 飞书通知',
      color: '#6c5ce7',
      nlPlaceholder: '当 CRM 新签客户后，自动在 ERP 创建供应商，发 OA 审批，飞书通知…',
      nlDefault: '当 CRM 新签客户后，自动在 ERP 创建供应商，发 OA 审批，并在飞书群通知华南销售战队',

      workflowNodes: [
        { id: 'trigger', type: 'trigger', label: '🔔 Trigger', name: 'CRM 新客户签约', desc: 'Account.Created' },
        { id: 'identity', type: 'action', label: '🏷️ Identity', name: 'AI 实体匹配', desc: '客户→供应商映射' },
        { id: 'action1', type: 'action', label: '📋 Action 1', name: 'ERP 创建供应商', desc: '字段映射 ✓' },
        { id: 'action2', type: 'action', label: '✍️ Action 2', name: 'OA 发起审批', desc: '需人工确认' },
        { id: 'condition', type: 'condition', label: '🔀 Condition', name: '审批通过?', desc: '' },
        { id: 'action3a', type: 'action', label: '💬 Action 3A', name: '飞书群通知', desc: '审批通过' },
        { id: 'action3b', type: 'action', label: '📝 Action 3B', name: '通知发起人', desc: '审批驳回' }
      ],

      nodeDetails: {
        trigger: {
          title: 'Trigger: CRM 新客户签约',
          icon: '🔔', agent: 'CRM Agent (Salesforce)',
          protocol: 'Event (上行) — crm.account.created',
          fields: [
            { label: '事件源', value: 'Salesforce CRM · Account Object' },
            { label: '触发条件', value: 'Account.Status → "签约" AND Account.Amount > 0' },
            { label: '数据载荷', value: 'name, company, amount, industry, contact_info' },
            { label: 'Agent 处理', value: 'CRM Agent 监听 webhook → 标准化事件格式 → 上报 Hub' }
          ],
          aiRole: 'AI 判断事件是否属于已注册的工作流 (意图匹配)', timing: '实时 (webhook, ~200ms)'
        },
        identity: {
          title: 'Identity: AI 实体匹配',
          icon: '🏷️', agent: 'Hub (协调) + CRM Agent + ERP Agent',
          protocol: 'Query ↔ Status — 身份查询与匹配决策',
          fields: [
            { label: '匹配对象', value: 'CRM "客户" ↔ ERP "供应商"' },
            { label: '匹配策略', value: '名称模糊匹配 + 税号精确匹配 + 行业相似度' },
            { label: '匹配结果', value: '深圳锐视科技 ↔ RSTECH · 置信度 96% · 自动关联' },
            { label: '未匹配字段', value: 'Account.AnnualRevenue → Supplier 无对应字段 (标记忽略)' }
          ],
          aiRole: 'AI 提取实体指纹 → 跨系统相似度计算 → 置信度分级 → 匹配决策', timing: '实时 (~300ms)'
        },
        action1: {
          title: 'Action 1: ERP 创建供应商',
          icon: '📋', agent: 'ERP Agent (金蝶)',
          protocol: 'Intent (下发) — erp.supplier.create + Status (回报)',
          fields: [
            { label: '目标系统', value: '金蝶 ERP · Supplier Module' },
            { label: '字段映射', value: '5/6 自动映射, 1 字段需人工确认 (Industry→Category)' },
            { label: 'API 调用', value: 'POST /api/supplier/create — 返回 supplier_code' },
            { label: '执行结果', value: 'SUP-2847 · 耗时 873ms · 成功' }
          ],
          aiRole: 'Agent 将标准 Intent 翻译为 ERP 的 API 调用格式, 处理字段映射', timing: '~1s'
        },
        action2: {
          title: 'Action 2: OA 发起审批',
          icon: '✍️', agent: 'OA Agent (飞书)',
          protocol: 'Intent (下发) — oa.approval.submit + Status (回报)',
          fields: [
            { label: '目标系统', value: '飞书 OA · Approval Module' },
            { label: '审批表单', value: '供应商创建审批 #OA-2026-0521' },
            { label: '审批人', value: '张经理 (销售总监)' },
            { label: '超时策略', value: '24h 未响应 → 升级到 VP 审批' }
          ],
          aiRole: 'AI 预填审批表单, 自动推荐审批人 (基于组织架构和流程历史)', timing: '因人而异 (人机协同节点, TTL: 24h)'
        },
        condition: {
          title: '🔀 Condition: 审批通过?',
          icon: '🔀', agent: 'Hub (流程引擎)',
          protocol: 'Status (回报) — oa.approval.result 条件判断',
          fields: [
            { label: '判断逻辑', value: '审批单 OA-2026-0521 的 result 字段' },
            { label: '通过路径', value: '→ Action 3A: 飞书群通知 (审批通过)' },
            { label: '驳回路径', value: '→ Action 3B: 通知发起人修正 (审批驳回)' }
          ],
          aiRole: 'Hub 监听 OA Agent 回报 → 解析 Status → 路由到正确分支', timing: '实时 (~50ms)'
        },
        action3a: {
          title: 'Action 3A: 飞书群通知',
          icon: '💬', agent: '消息 Agent (飞书)',
          protocol: 'Intent (下发) — feishu.message.send + Status (回报)',
          fields: [
            { label: '目标', value: '飞书群: "华南销售战队"' },
            { label: '消息模板', value: '"🎉 新供应商已创建!\n名称: 深圳锐视科技\n编码: SUP-2847\n金额: ¥380,000"' },
            { label: '@提及', value: '@张经理 (创建人)' }
          ],
          aiRole: 'AI 根据工作流上下文生成通知内容, 选择最佳通知渠道', timing: '~500ms'
        },
        action3b: {
          title: 'Action 3B: 通知发起人',
          icon: '📝', agent: '消息 Agent (飞书)',
          protocol: 'Intent (下发) — feishu.message.send + Status (回报)',
          fields: [
            { label: '目标', value: '直接发送给工作流创建人' },
            { label: '消息模板', value: '"⚠️ 供应商创建审批被驳回\n驳回原因: {审批意见}\n请修改后重新提交"' }
          ],
          aiRole: 'AI 提取驳回原因, 生成修改建议', timing: '~500ms'
        }
      },

      aiParseSteps: [
        { d: '识别触发器: CRM 签约事件...', t: 500 },
        { d: '解析意图 → 拆解为 1 Trigger + 3 Actions...', t: 1000 },
        { d: '匹配 Agent: CRM · ERP · OA · 飞书...', t: 1500 },
        { d: '字段映射分析: 跨系统 Schema 对比...', t: 2000 },
        { d: '生成工作流草稿 ✓', t: 2500 }
      ],

      workflowDetail: [
        { label: '触发器', value: 'CRM: Account.Created (webhook)' },
        { label: 'Identity', value: 'AI 实体匹配: 客户 "深圳锐视科技" → 供应商 "RSTECH" (96%)' },
        { label: 'Action 1', value: 'ERP Agent: 创建供应商, 字段映射 5/6 (1 需人工确认)' },
        { label: 'Action 2', value: 'OA Agent: 发起审批, 待张经理人工确认' },
        { label: 'Condition', value: '审批通过 → 飞书通知 / 驳回 → 通知发起人' },
        { label: 'Action 3', value: '消息 Agent: 飞书群 "华南销售战队" 通知' },
        { label: 'AI 介入', value: '<span style="color:var(--green)">字段映射 ✓</span> · <span style="color:var(--amber)">身份匹配 96% ✓</span> · <span style="color:var(--green)">Schema 翻译 ✓</span>' }
      ],

      identityFields: [
        { src: 'Account.Name', dst: 'Supplier.supplier_name', conf: 98, status: 'ok' },
        { src: 'Account.Company__c', dst: 'Supplier.corp_name', conf: 95, status: 'ok' },
        { src: 'Account.AccountNumber', dst: 'Supplier.supplier_code', conf: 72, status: 'warn' },
        { src: 'Account.Industry', dst: 'Supplier.category', conf: 45, status: 'warn' },
        { src: 'Account.AnnualRevenue', dst: null, conf: 0, status: 'missing' }
      ],

      aiSuggestion: 'Industry → category 映射可基于值分布自动建立规则。AnnualRevenue 无对应字段，建议在 ERP 添加扩展字段或忽略。',

      matchHistory: [
        { time: '2026-05-12 14:32', entity: '深圳锐视科技', method: 'Tax ID 自动', conf: '99%', confClass: 'ok' },
        { time: '2026-05-12 11:20', entity: '杭州蓝鲸数据', method: 'AI 模糊匹配', conf: '87%', confClass: 'warn' },
        { time: '2026-05-11 09:15', entity: '广州新创科技', method: '人工审核', conf: '72% → 已确认', confClass: 'warn' }
      ],

      execInfo: { id: '#2847', status: '⏳ 进行中', statusColor: '#f59e0b', time: '14:32:08', workflow: '新客户签约同步' },

      timeline: [
        { dot: 'green', title: '🔔 Trigger 触发', detail: 'CRM webhook: Account.Created — 客户: "深圳锐视科技" · 金额: ¥380,000', time: '14:32:08.231' },
        { dot: 'purple', title: '🏷️ Identity 解析', detail: '"深圳锐视科技" ↔ ERP "供应商 RSTECH" · 置信度 96% · 自动关联', time: '14:32:08.245' },
        { dot: 'blue', title: '📋 Action 1 完成 · 创建供应商', detail: 'ERP supplier_code: SUP-2847 · 耗时 873ms', time: '14:32:09.104' },
        { dot: 'blue', title: '✍️ Action 2 进行中 · 发起 OA 审批', detail: '审批单 OA-2026-0521 · 待 张经理 审批 · ⏳ 等待中...', time: '14:32:09.221' },
        { dot: 'gray', title: '💬 Action 3 等待 · 飞书通知', detail: '等待审批结果...', time: '—', muted: true }
      ],

      eventLog: [
        { time: '14:32:08.231', tag: 'event', text: '[EVENT IN] crm.account.created {"name":"深圳锐视科技","amount":380000}' },
        { time: '14:32:08.245', tag: 'ai-event', text: '[AI:IDENTITY] lookup "深圳锐视科技" → matched "RSTECH" (score:0.96)' },
        { time: '14:32:08.312', tag: 'ai-event', text: '[AI:TRANSLATE] CRM.Account → ERP.Supplier schema mapping applied' },
        { time: '14:32:09.104', tag: 'ok', text: '[EVENT OUT] erp.supplier.created {"code":"SUP-2847","name":"锐视科技"}' },
        { time: '14:32:09.221', tag: 'ok', text: '[EVENT OUT] oa.approval.submitted {"form":"OA-2026-0521","approver":"张经理"}' },
        { time: '14:32:09.450', tag: 'warn', text: '[WAIT] human-in-the-loop: OA approval pending (TTL: 24h)' }
      ],

      simSteps: [
        { tl: 0, ev: [0],    delay: 600 },
        { tl: 1, ev: [1, 2], delay: 800 },
        { tl: 2, ev: [3],    delay: 900 },
        { tl: 3, ev: [4, 5], delay: 1200 },
        { tl: 4, ev: [6],    delay: 1000 }
      ],
      finalStatus: '⏳ 等待审批中',
      finalStatusColor: '#f59e0b'
    },

    // ---------- Scenario 2: 库存预警→采购单 ----------
    'inventory-alert': {
      name: '库存预警→采购单',
      desc: 'WMS 告警 → AI 建议补货 → ERP 采购单 → 供应商通知',
      color: '#10b981',
      nlPlaceholder: '当 WMS 库存低于阈值时，自动匹配供应商，生成采购单，通知供应商…',
      nlDefault: '当 WMS 报告某产品库存低于安全阈值时，自动匹配最优供应商，生成 ERP 采购订单，并通知供应商发货',

      workflowNodes: [
        { id: 'trigger', type: 'trigger', label: '📦 Trigger', name: 'WMS 库存告警', desc: 'Stock.UnderThreshold' },
        { id: 'identity', type: 'action', label: '🏷️ Identity', name: '产品→供应商匹配', desc: 'AI 智能匹配' },
        { id: 'action1', type: 'action', label: '🧮 Action 1', name: 'AI 建议补货量', desc: '最优采购建议' },
        { id: 'action2', type: 'action', label: '📋 Action 2', name: 'ERP 创建采购单', desc: '自动映射 ✓' },
        { id: 'condition', type: 'condition', label: '🔀 Condition', name: '金额 > ¥50,000?', desc: '' },
        { id: 'action3a', type: 'action', label: '✅ Action 3A', name: '自动审批', desc: '直接下单' },
        { id: 'action3b', type: 'action', label: '💬 Action 3B', name: '通知供应商', desc: '采购单通知' }
      ],

      nodeDetails: {
        trigger: {
          title: 'Trigger: WMS 库存告警',
          icon: '📦', agent: 'WMS Agent (仓库系统)',
          protocol: 'Event (上行) — wms.stock.alert',
          fields: [
            { label: '事件源', value: 'WMS · Inventory Monitor' },
            { label: '触发条件', value: 'stock.current < stock.safety_threshold' },
            { label: '数据载荷', value: 'product_id, current_qty, threshold, warehouse' },
            { label: 'Agent 处理', value: 'WMS Agent 轮询/事件监听 → 标准化告警 → 上报 Hub' }
          ],
          aiRole: 'AI 判断是否为真性缺货 (排除盘点/移库等暂时性波动)', timing: '实时 (轮询, ~500ms)'
        },
        identity: {
          title: 'Identity: 产品→供应商匹配',
          icon: '🏷️', agent: 'Hub (协调) + WMS Agent + 采购 Agent',
          protocol: 'Query ↔ Status — 供应关系查询',
          fields: [
            { label: '匹配对象', value: 'WMS "产品" ↔ 采购 "供应商物料"' },
            { label: '匹配策略', value: '物料编码精确匹配 + 规格型号模糊匹配' },
            { label: '匹配结果', value: 'A356-Bearing ↔ 精工轴承 · 置信度 93% · 首选供应商' },
            { label: '备选供应商', value: '精工轴承 (单价 ¥190) · 振华轴承 (单价 ¥175, 交期+5d)' }
          ],
          aiRole: 'AI 自动匹配首选供应商, 结合价格/交期推荐最优选择', timing: '实时 (~250ms)'
        },
        action1: {
          title: 'Action 1: AI 建议补货量',
          icon: '🧮', agent: 'Hub (AI 决策引擎)',
          protocol: 'Query — 补货推荐请求',
          fields: [
            { label: '输入参数', value: '日均消耗: 8 件 · 供应商交期: 15 天 · 安全库存: 30' },
            { label: '推荐算法', value: 'ROP (Re-Order Point) + EOQ (Economic Order Quantity)' },
            { label: '建议数量', value: '200 件 (覆盖 25 天消耗 + 安全库存)' },
            { label: 'AI 推理', value: '基于过去 90 天消耗趋势 + 季节性调整因子 ×1.2' }
          ],
          aiRole: 'AI 综合分析消耗速率、LeadTime、季节因子, 给出最优采购建议', timing: '~400ms'
        },
        action2: {
          title: 'Action 2: ERP 创建采购单',
          icon: '📋', agent: 'ERP Agent (金蝶)',
          protocol: 'Intent (下发) — erp.purchase_order.create + Status (回报)',
          fields: [
            { label: '目标系统', value: '金蝶 ERP · Purchase Module' },
            { label: '字段映射', value: '4/4 自动映射 (物料编码/数量/单价/交期)' },
            { label: 'API 调用', value: 'POST /api/purchase/create — 返回 po_number' },
            { label: '执行结果', value: 'PO-2026-0521 · 金额 ¥38,000 · 100% 自动' }
          ],
          aiRole: 'Agent 将 Intent 翻译为 ERP 采购单 API, 字段全自动映射', timing: '~800ms'
        },
        condition: {
          title: 'Condition: 金额 > ¥50,000?',
          icon: '🔀', agent: 'Hub (规则引擎)',
          protocol: 'Status 判断 — 规则路由',
          fields: [
            { label: '判断阈值', value: '采购单总金额 > ¥50,000 → 需 OA 审批' },
            { label: '当前金额', value: '¥38,000 (低于阈值)' },
            { label: '通过路径', value: '→ 自动审批 (无需人工介入)' },
            { label: '驳回路径', value: '→ OA 审批 (仅当金额超限)' }
          ],
          aiRole: 'Hub 根据业务规则自动路由, 无需 AI 判断 (确定性规则)', timing: '实时 (~20ms)'
        },
        action3a: {
          title: 'Action 3A: 自动审批',
          icon: '✅', agent: 'Hub (自动审批引擎)',
          protocol: 'Status (回报) — 自动确认',
          fields: [
            { label: '审批结果', value: '自动通过 (金额¥38,000 < 阈值¥50,000)' },
            { label: '审批规则', value: '金额 < ¥50,000 → 免人工审批' },
            { label: '下一步', value: '→ 通知供应商发货' }
          ],
          aiRole: '无需 AI 介入, 确定性规则触发自动审批', timing: '实时 (~50ms)'
        },
        action3b: {
          title: 'Action 3B: 通知供应商',
          icon: '💬', agent: '消息 Agent (企微/邮件)',
          protocol: 'Intent (下发) — message.supplier.notify + Status (回报)',
          fields: [
            { label: '目标', value: '供应商: 精工轴承 (对接人: 王经理)' },
            { label: '通知渠道', value: '企业微信 + 邮件 (双通道)' },
            { label: '消息内容', value: '"📦 采购单 PO-2026-0521\n产品: A356-Bearing\n数量: 200\n交期: 2026-05-27"' },
            { label: '发送结果', value: '企微 ✓ · 邮件 ✓ · 已读回执: 待确认' }
          ],
          aiRole: 'AI 生成采购通知, 选择合适的供应商对接人及渠道', timing: '~500ms'
        }
      },

      aiParseSteps: [
        { d: '识别触发器: WMS 库存告警事件...', t: 500 },
        { d: '解析意图 → 补货 + 采购 + 通知...', t: 1000 },
        { d: '匹配 Agent: WMS · 采购· ERP · 消息...', t: 1500 },
        { d: 'AI 建议补货量分析: 消耗速率 + 交期...', t: 2000 },
        { d: '生成工作流草稿 ✓', t: 2500 }
      ],

      workflowDetail: [
        { label: '触发器', value: 'WMS: Stock.UnderThreshold (event)' },
        { label: 'Identity', value: 'AI 匹配: 产品 "A356-Bearing" → 供应商 "精工轴承" (93%)' },
        { label: 'Action 1', value: 'AI 建议补货量: 最优采购 200 件 (消耗速率+LeadTime)' },
        { label: 'Action 2', value: 'ERP Agent: 创建采购单 PO-2026-0521, ¥38,000' },
        { label: 'Condition', value: '金额 < ¥50,000 → 自动审批 (免人工)' },
        { label: 'Action 3', value: '消息 Agent: 通知供应商 "精工轴承" 采购单详情' },
        { label: 'AI 介入', value: '<span style="color:var(--green)">补货建议 ✓</span> · <span style="color:var(--green)">供应商匹配 ✓</span> · <span style="color:var(--amber)">金额≤阈值自动通过</span>' }
      ],

      identityFields: [
        { src: 'Product.MaterialCode', dst: 'Supplier.material_code', conf: 98, status: 'ok' },
        { src: 'Product.SpecModel', dst: 'Supplier.product_spec', conf: 91, status: 'ok' },
        { src: 'WMS.MinStock', dst: 'Supplier.min_order_qty', conf: 67, status: 'warn' },
        { src: 'Product.UnitPrice', dst: 'Supplier.unit_price', conf: 0, status: 'missing' }
      ],

      aiSuggestion: 'MinStock → min_order_qty 建议关联: 设 WMS 安全库存 × 1.5 = 最低采购量。UnitPrice 无对应字段，建议在 ERP 供应商档案添加。',

      matchHistory: [
        { time: '2026-05-12 09:15', entity: '精工轴承', method: '物料编码匹配', conf: '100%', confClass: 'ok' },
        { time: '2026-05-11 16:30', entity: '振华轴承', method: 'AI 规格匹配', conf: '78%', confClass: 'warn' },
        { time: '2026-05-10 11:00', entity: '华强精密', method: '人工匹配', conf: '65% → 已修正', confClass: 'warn' }
      ],

      execInfo: { id: '#1842', status: '⏳ 进行中', statusColor: '#f59e0b', time: '09:15:00', workflow: '库存预警→采购单' },

      timeline: [
        { dot: 'green', title: '📦 Trigger 触发', detail: 'WMS alert: Product "A356-Bearing" 库存降至 18 件 (阈值: 20)', time: '09:15:00.112' },
        { dot: 'purple', title: '🏷️ Identity 解析', detail: '"A356-Bearing" ↔ 供应商 "精工轴承" · 置信度 93%', time: '09:15:00.134' },
        { dot: 'blue', title: '🧮 AI 建议补货量', detail: '最优采购量: 200 件 (基于消耗速率 + 交货周期)', time: '09:15:00.298' },
        { dot: 'blue', title: '📋 采购单已创建 (自动审批)', detail: 'PO-2026-0521 · 金额 ¥38,000 · 金额 < ¥50,000 → 免审批', time: '09:15:00.412' },
        { dot: 'gray', title: '💬 供应商通知', detail: '消息已发送至精工轴承 · 待确认回执', time: '—' }
      ],

      eventLog: [
        { time: '09:15:00.112', tag: 'event', text: '[EVENT IN] wms.stock.alert {"product":"A356-Bearing","current":18,"threshold":20}' },
        { time: '09:15:00.134', tag: 'ai-event', text: '[AI:IDENTITY] lookup "A356-Bearing" → matched supplier "精工轴承" (score:0.93)' },
        { time: '09:15:00.201', tag: 'ai-event', text: '[AI:RECOMMEND] optimal reorder qty: 200 (daily: 8, lead time: 15d, seasonal: 1.2)' },
        { time: '09:15:00.412', tag: 'ok', text: '[EVENT OUT] erp.purchase_order.created {"po":"PO-2026-0521","amount":38000}' },
        { time: '09:15:00.520', tag: 'event', text: '[EVENT IN] auto_approval.triggered (rule: amount<50000, approved)' },
        { time: '09:15:00.621', tag: 'ok', text: '[EVENT OUT] message.supplier.notified {"supplier":"精工轴承","po":"PO-2026-0521"}' }
      ],

      simSteps: [
        { tl: 0, ev: [0],    delay: 600 },
        { tl: 1, ev: [1],    delay: 800 },
        { tl: 2, ev: [2],    delay: 1000 },
        { tl: 3, ev: [3, 4], delay: 900 },
        { tl: 4, ev: [5],    delay: 800 }
      ],
      finalStatus: '✅ 自动完成 (免人工审批)',
      finalStatusColor: '#10b981'
    },

    // ---------- Scenario 3: 设备异常→工单派发 ----------
    'device-alert': {
      name: '设备异常→工单派发',
      desc: 'IoT 告警 → AI 故障分类 → ERP 工单 → 指派工程师',
      color: '#ef4444',
      nlPlaceholder: '当 IoT 设备上报异常时，自动识别故障类型，创建维修工单，指派工程师…',
      nlDefault: '当 IoT 设备上报错误代码时，自动匹配设备档案，AI 分类故障严重等级，创建 ERP 维修工单并指派工程师',

      workflowNodes: [
        { id: 'trigger', type: 'trigger', label: '🔧 Trigger', name: 'IoT 设备告警', desc: 'Device.Error' },
        { id: 'identity', type: 'action', label: '🏷️ Identity', name: '设备档案匹配', desc: 'AI 检索维修记录' },
        { id: 'action1', type: 'action', label: '🧠 Action 1', name: 'AI 故障分类', desc: 'Severity 判定' },
        { id: 'action2', type: 'action', label: '📋 Action 2', name: 'ERP 创建工单', desc: '维修工单生成' },
        { id: 'condition', type: 'condition', label: '🔀 Condition', name: '严重故障?', desc: '' },
        { id: 'action3a', type: 'action', label: '🚨 Action 3A', name: '紧急派单+SMS', desc: '30min 响应' },
        { id: 'action3b', type: 'action', label: '📅 Action 3B', name: '排入下一班次', desc: '常规维修' }
      ],

      nodeDetails: {
        trigger: {
          title: 'Trigger: IoT 设备告警',
          icon: '🔧', agent: 'IoT Agent (设备监控)',
          protocol: 'Event (上行) — iot.device.error',
          fields: [
            { label: '事件源', value: 'IoT Gateway · CNC Machine #313' },
            { label: '告警代码', value: '0xE42 — 主轴过温 (Spindle Overtemperature)' },
            { label: '事件载荷', value: 'device_id, error_code, temperature, runtime_hours' },
            { label: 'Agent 处理', value: 'IoT Agent 接收设备告警 → 标准化 → 校验有效性 → 上报 Hub' }
          ],
          aiRole: 'AI 过滤误报 (如短暂波动 vs 持续异常), 判断是否需要触发流程', timing: '实时 (~100ms)'
        },
        identity: {
          title: 'Identity: 设备档案匹配',
          icon: '🏷️', agent: 'Hub (协调) + IoT Agent + 维护 Agent',
          protocol: 'Query ↔ Status — 设备档案查询',
          fields: [
            { label: '匹配对象', value: 'IoT "Device ID" ↔ 维护 "资产台账"' },
            { label: '匹配策略', value: 'Device ID 精确匹配 (预设映射表)' },
            { label: '匹配结果', value: 'CNC-313 ↔ 资产 "CNC-313-海天精工" · 最近维修: 2026-04' },
            { label: '历史数据', value: '过去 12 个月维修 3 次: 主轴保养(2), 冷却液更换(1)' }
          ],
          aiRole: 'AI 查询设备全生命周期档案, 关联历史维修记录辅助故障判定', timing: '实时 (~200ms)'
        },
        action1: {
          title: 'Action 1: AI 故障分类',
          icon: '🧠', agent: 'Hub (AI 诊断引擎)',
          protocol: 'Query — 故障诊断请求',
          fields: [
            { label: '输入', value: 'Error 0xE42 · 温度 87°C · 运行时长 4,200h' },
            { label: '诊断模型', value: '设备故障知识图谱 + 历史案例相似度' },
            { label: '分类结果', value: '"主轴轴承可能损坏" · 置信度 89%' },
            { label: '严重等级', value: 'CRITICAL — 建议立即停机, 否则可能导致主轴报废' }
          ],
          aiRole: 'AI 基于故障知识库和历史案例进行诊断和严重等级判定', timing: '~600ms'
        },
        action2: {
          title: 'Action 2: ERP 创建工单',
          icon: '📋', agent: 'ERP Agent (维护模块)',
          protocol: 'Intent (下发) — erp.work_order.create + Status (回报)',
          fields: [
            { label: '目标系统', value: 'ERP EAM · Maintenance Module' },
            { label: '工单内容', value: '设备: CNC-313 · 故障: 主轴过温 (0xE42)' },
            { label: '优先级', value: 'Critical (基于 AI 严重等级自动设置)' },
            { label: '执行结果', value: 'WO-2026-0521 · 已创建 · 等待指派工程师' }
          ],
          aiRole: 'Agent 根据 AI 故障分类结果, 自动设置工单优先级和类别', timing: '~700ms'
        },
        condition: {
          title: 'Condition: 严重故障?',
          icon: '🔀', agent: 'Hub (路由引擎)',
          protocol: 'Status 判断 — 严重等级路由',
          fields: [
            { label: '判断逻辑', value: '工单 priority === "CRITICAL" OR "HIGH"' },
            { label: '当前等级', value: 'CRITICAL (AI 诊断)' },
            { label: '通过路径', value: '→ 紧急指派 + SMS 通知 (30min 响应)' },
            { label: '驳回路径', value: '→ 排入下一班次 (常规维修)' }
          ],
          aiRole: '基于 AI 分类结果的路由决策, Hub 执行确定性路由', timing: '实时 (~30ms)'
        },
        action3a: {
          title: 'Action 3A: 紧急派单+SMS',
          icon: '🚨', agent: '调度 Agent + 消息 Agent',
          protocol: 'Intent (下发) — dispatch.engineer.assign + message.sms.send',
          fields: [
            { label: '指派策略', value: '技能匹配 + 距离最近 + 当前空闲' },
            { label: '指派结果', value: '李工 (高级技师) · CNC 专长 · 距离 3km' },
            { label: 'SMS 通知', value: '"🚨 紧急工单 WO-2026-0521\n设备: CNC-313 主轴过温\n请 30min 内到达"' },
            { label: '预计到达', value: '08:00 AM (30min)' }
          ],
          aiRole: 'AI 综合技能/距离/排班推荐最佳工程师, 自动生成紧急通知', timing: '~500ms'
        },
        action3b: {
          title: 'Action 3B: 排入下一班次',
          icon: '📅', agent: '调度 Agent',
          protocol: 'Intent (下发) — dispatch.schedule.next_shift',
          fields: [
            { label: '排班策略', value: '下一个可用维修时段 + 技能匹配' },
            { label: '预计时间', value: '下一班次 (14:00-22:00)' },
            { label: '通知方式', value: '企业微信通知 + 系统标记' }
          ],
          aiRole: 'AI 基于工程师排班表和技能矩阵推荐合适的维修时段', timing: '~300ms'
        }
      },

      aiParseSteps: [
        { d: '识别触发器: IoT 设备告警事件...', t: 500 },
        { d: '解析意图 → 诊断 + 工单 + 派单...', t: 1000 },
        { d: '匹配 Agent: IoT · 维护 · ERP · 调度...', t: 1500 },
        { d: 'AI 故障诊断: 查询知识库 + 历史案例...', t: 2000 },
        { d: '生成工作流草稿 ✓', t: 2500 }
      ],

      workflowDetail: [
        { label: '触发器', value: 'IoT: Device.Error (device "CNC-313", code 0xE42)' },
        { label: 'Identity', value: 'AI 设备档案匹配: CNC-313 → 资产记录 (最近维修: 2026-04)' },
        { label: 'Action 1', value: 'AI 故障分类: "主轴轴承可能损坏" 置信度 89%, 严重故障' },
        { label: 'Action 2', value: 'ERP Agent: 创建维修工单 WO-2026-0521, 优先级 Critical' },
        { label: 'Condition', value: '严重故障? → 是 → 紧急派单 (30min 响应)' },
        { label: 'Action 3', value: '调度 Agent: 指派李工 + SMS 通知' },
        { label: 'AI 介入', value: '<span style="color:var(--green)">故障分类 ✓</span> · <span style="color:var(--green)">设备匹配 ✓</span> · <span style="color:var(--green)">工程师推荐 ✓</span>' }
      ],

      identityFields: [
        { src: 'IoT.DeviceID', dst: 'EAM.asset_code', conf: 99, status: 'ok' },
        { src: 'IoT.ErrorCode', dst: 'Maintenance.fault_code', conf: 96, status: 'ok' },
        { src: 'IoT.Temperature', dst: null, conf: 0, status: 'missing' }
      ],

      aiSuggestion: 'Temperature 数据可作为振动分析输入，建议在 EAM 添加温度监控字段以实现预测性维护。IoT.ErrorCode ↔ fault_code 映射准确，建议定期同步错误码表。',

      matchHistory: [
        { time: '2026-05-12 07:22', entity: 'CNC-313', method: 'Device ID 自动', conf: '100%', confClass: 'ok' },
        { time: '2026-05-10 14:10', entity: 'CNC-287', method: 'AI 模糊匹配', conf: '82%', confClass: 'warn' },
        { time: '2026-05-08 09:30', entity: '磨床-05', method: '人工匹配', conf: '95% → 已确认', confClass: 'warn' }
      ],

      execInfo: { id: '#521', status: '⏳ 进行中', statusColor: '#ef4444', time: '07:22:18', workflow: '设备异常→工单派发' },

      timeline: [
        { dot: 'green', title: '🔧 Trigger 触发', detail: 'IoT device "CNC-313" 上报 Error 0xE42 — 主轴过温 87°C', time: '07:22:18.001' },
        { dot: 'purple', title: '🏷️ Identity 解析', detail: '"CNC-313" ↔ 资产 "CNC-313-海天精工" · 最近维修: 2026-04', time: '07:22:18.023' },
        { dot: 'blue', title: '🧠 AI 故障分类', detail: '严重故障 (主轴轴承可能损坏) · 置信度 89% · 建议立即停机', time: '07:22:18.210' },
        { dot: 'blue', title: '📋 工单已创建', detail: 'WO-2026-0521 · 优先级: Critical · 指派: 李工 (高级技师)', time: '07:22:18.456' },
        { dot: 'gray', title: '🚨 紧急派单中', detail: 'SMS 已发送至李工 · 预计到达: 30min', time: '—' }
      ],

      eventLog: [
        { time: '07:22:18.001', tag: 'event', text: '[EVENT IN] iot.device.error {"device":"CNC-313","code":"0xE42","temp":87}' },
        { time: '07:22:18.023', tag: 'ai-event', text: '[AI:IDENTITY] lookup "CNC-313" → maintenance history: 3 records, last=2026-04' },
        { time: '07:22:18.210', tag: 'ai-event', text: '[AI:CLASSIFY] Error 0xE42 → "Spindle bearing failure" severity:CRITICAL (score:0.89)' },
        { time: '07:22:18.340', tag: 'event', text: '[EVENT OUT] erp.work_order.created {"ticket":"WO-2026-0521","priority":"CRITICAL"}' },
        { time: '07:22:18.456', tag: 'ok', text: '[EVENT OUT] dispatch.engineer.assigned {"engineer":"李工","eta":"30min"}' },
        { time: '07:22:18.521', tag: 'ai-event', text: '[AI:ROUTING] critical severity → emergency dispatch (SMS + immediate assignment)' },
        { time: '07:22:18.580', tag: 'ok', text: '[EVENT OUT] message.sms.sent {"to":"李工","ticket":"WO-2026-0521"}' }
      ],

      simSteps: [
        { tl: 0, ev: [0],    delay: 600 },
        { tl: 1, ev: [1],    delay: 700 },
        { tl: 2, ev: [2],    delay: 1000 },
        { tl: 3, ev: [3, 4], delay: 900 },
        { tl: 4, ev: [5, 6], delay: 800 }
      ],
      finalStatus: '🚨 派单完成 · 等待维修确认',
      finalStatusColor: '#ef4444'
    }
  };

  // ==================== Build DemoData ====================

  // Properties that get swapped on scenario switch
  const SCENARIO_KEYS = [
    'workflowNodes', 'nodeDetails', 'aiParseSteps', 'workflowDetail',
    'identityFields', 'aiSuggestion', 'matchHistory',
    'execInfo', 'timeline', 'eventLog',
    'simSteps', 'finalStatus', 'finalStatusColor',
    'nlPlaceholder', 'nlDefault'
  ];

  let currentKey = 'new-customer';

  // Public API
  const api = {
    // Global data (never changes)
    chain, kpis, analyticsKpis, workflowPerformance, aiCapabilities, archLayers, protocolMessages,

    // Scenario registry
    scenarios,
    get currentScenario() { return currentKey; },

    // Scenario-specific data — set during init, updated by switchScenario
    ...SCENARIO_KEYS.reduce((acc, k) => { acc[k] = scenarios[currentKey][k]; return acc; }, {}),

    // Switch scenario
    switchScenario(key) {
      if (!scenarios[key]) return false;
      currentKey = key;
      SCENARIO_KEYS.forEach(k => { this[k] = scenarios[key][k]; });
      return true;
    }
  };

  return api;
})();
