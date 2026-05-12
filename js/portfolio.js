/**
 * FlowOS Portfolio — Rendering Engine
 * Reads from DemoData, renders all pages.
 */

// ===== Utilities =====
const escapeHtml = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');

// Animation cleanup registry
const _anim = { timers: [], rAFs: [] };
_anim.cancelAll = function() {
  this.timers.forEach(t => { clearInterval(t); clearTimeout(t); });
  this.rAFs.forEach(cancelAnimationFrame);
  this.timers = [];
  this.rAFs = [];
};
_anim.register = function(type, id) {
  if (type === 'timer') this.timers.push(id);
  else if (type === 'rAF') this.rAFs.push(id);
  return id;
};

// ===== Navigation =====
function initNavigation() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
      // Cancel running animations before switching page
      _anim.cancelAll();
      document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      item.classList.add('active');
      const page = document.getElementById('page-' + item.dataset.page);
      if (page) page.classList.add('active');
      document.getElementById('topbar-title').textContent = item.textContent.trim();
      // Trigger page-specific animations when navigating to a page
      if (item.dataset.page === 'protocol' && window.restartProtoAnim) {
        setTimeout(window.restartProtoAnim, 100);
      }
    });
  });
}

// ===== Architecture Comparison SVG =====
let _cmpState = false; // false=trad, true=flowos
const _systems = [
  { label: 'CRM', emoji: '👥', color: '#3b82f6' },
  { label: 'ERP', emoji: '📊', color: '#10b981' },
  { label: 'OA', emoji: '✍️', color: '#f59e0b' },
  { label: 'WMS', emoji: '📦', color: '#8b5cf6' },
  { label: '消息', emoji: '💬', color: '#ef4444' },
  { label: 'IoT', emoji: '🔧', color: '#ec4899' }
];

function renderComparison() {
  const N = _systems.length, CX = 350, CY = 190, R = 115;
  const step = (2 * Math.PI) / N;
  const pos = _systems.map((s, i) => {
    const a = step * i - Math.PI / 2;
    return { ...s, x: CX + R * Math.cos(a), y: CY + R * Math.sin(a) };
  });

  // Node markup
  const nodeSVG = (p) => `
    <g class="cmp-node">
      <circle cx="${p.x}" cy="${p.y}" r="26" fill="#fff" stroke="${p.color}" stroke-width="2"/>
      <text x="${p.x}" y="${p.y + 1}" text-anchor="middle" font-size="16">${p.emoji}</text>
      <text x="${p.x}" y="${p.y + 38}" text-anchor="middle" font-size="10" font-weight="600" style="fill:var(--text)">${p.label}</text>
    </g>`;

  // Traditional edges (complete graph K6)
  const tradEdges = [];
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++)
      tradEdges.push(`<line x1="${pos[i].x}" y1="${pos[i].y}" x2="${pos[j].x}" y2="${pos[j].y}" class="ce-trad"/>`);

  // FlowOS edges (star to center)
  const flowEdges = pos.map(p =>
    `<line x1="${p.x}" y1="${p.y}" x2="${CX}" y2="${CY}" class="ce-flow"/>`
  ).join('');

  // Hub
  const hubSVG = `
    <g id="cmpHub">
      <circle cx="${CX}" cy="${CY}" r="12" fill="none" stroke="#6c5ce7" stroke-width="1.5" opacity=".3" class="cmp-pulse"/>
      <circle cx="${CX}" cy="${CY}" r="30" fill="#6c5ce7"/>
      <text x="${CX}" y="${CY + 1}" text-anchor="middle" fill="#fff" font-size="18">🤖</text>
      <text x="${CX}" y="${CY + 46}" text-anchor="middle" font-size="10" font-weight="600" fill="#6c5ce7">Hub Agent</text>
    </g>`;

  // Chaos badges (traditional view: ×5 on each node)
  const tradBadges = pos.map(p =>
    `<text x="${p.x + 22}" y="${p.y - 30}" text-anchor="middle" font-size="9" fill="#ef4444" font-weight="500" class="ce-trad-badge">×${N - 1}</text>`
  ).join('');

  document.getElementById('cmpSvg').innerHTML = `
    <g id="ceTrad">${tradEdges.join('')}</g>
    <g id="ceFlow" style="display:none">${flowEdges}${hubSVG}</g>
    <g id="ceBadges">${tradBadges}</g>
    <g id="ceNodes">${pos.map(nodeSVG).join('')}</g>`;

  _cmpState = false;
  setupCmpToggle();
}

function setupCmpToggle() {
  const track = document.getElementById('cmpTrack');
  const update = (isFlow) => {
    _cmpState = isFlow;
    track.classList.toggle('on', isFlow);
    document.getElementById('ceTrad').style.display = isFlow ? 'none' : '';
    document.getElementById('ceFlow').style.display = isFlow ? '' : 'none';
    document.getElementById('ceBadges').style.display = isFlow ? 'none' : '';
    document.getElementById('cmpLblT').classList.toggle('active', !isFlow);
    document.getElementById('cmpLblF').classList.toggle('active', isFlow);

    const conn = document.getElementById('cmpConnVal');
    const connDesc = document.getElementById('cmpConnDesc');
    const cost = document.getElementById('cmpCostVal');
    const costDesc = document.getElementById('cmpCostDesc');
    const cards = document.querySelectorAll('#cmpStats .kpi-card');
    if (isFlow) {
      conn.textContent = '6';
      connDesc.textContent = '每系统一条协议连接到 Hub';
      cost.textContent = 'O(N)';
      costDesc.textContent = '增减系统 = 只需接/断一条协议';
      cards.forEach(c => { c.classList.remove('bad'); c.classList.add('good'); });
    } else {
      conn.textContent = '15';
      connDesc.textContent = '每对新系统需手动集成';
      cost.textContent = 'N×(N-1)/2';
      costDesc.textContent = '增减一个系统 = 维护 N-1 条线';
      cards.forEach(c => { c.classList.remove('good'); c.classList.add('bad'); });
    }
  };

  track.onclick = () => update(!_cmpState);
  document.getElementById('cmpLblT').onclick = () => { if (_cmpState) update(false); };
  document.getElementById('cmpLblF').onclick = () => { if (!_cmpState) update(true); };
}

// ===== Home Page =====
function renderHome() {
  renderComparison();
  const D = DemoData;
  // Chain cards
  document.getElementById('chainRow').innerHTML = D.chain.map(c => `
    <div class="chain-card">
      <div class="num" style="background:${c.color}">${c.num}</div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
  `).join('');

  // KPIs
  document.getElementById('homeKpis').innerHTML = D.kpis.map(k => `
    <div class="kpi-card">
      <div class="label">${k.label}</div>
      <div class="value">${k.value}</div>
      <div class="label">${k.sub}</div>
    </div>
  `).join('');
}

// ===== Workflow Page =====
function renderWorkflow() {
  const nlInput = document.getElementById('nlInput');
  const status = document.getElementById('aiStatus');
  const detail = document.getElementById('aiDetail');
  const canvas = document.getElementById('workflowCanvas');
  const wfDetail = document.getElementById('workflowDetail');

  window.generateWorkflow = function() {
    if (!nlInput.value.trim()) { nlInput.focus(); return; }

    // Cancel any previous generation
    _anim.cancelAll();

    status.style.display = 'flex';
    canvas.style.display = 'flex';
    canvas.innerHTML = '<div style="color:var(--text-dim);font-size:.8em">准备生成...</div>';
    wfDetail.style.display = 'none';

    const steps = DemoData.aiParseSteps;
    const nodes = DemoData.workflowNodes;
    let stepIdx = 0;

    // Phase 1: AI parsing progress
    const stepTimer = _anim.register('timer', setInterval(() => {
      if (stepIdx < steps.length) {
        detail.textContent = steps[stepIdx].d;
        stepIdx++;
      } else {
        clearInterval(stepTimer);
        // Remove from registry
        _anim.timers = _anim.timers.filter(t => t !== stepTimer);
        status.style.display = 'none';

        // Phase 2: Stagger-reveal workflow nodes
        canvas.innerHTML = buildWorkflowCanvas();
        const children = canvas.querySelectorAll(':scope > *');
        children.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(10px)'; el.style.transition = 'opacity .35s ease, transform .35s ease'; });

        let idx = 0;
        const revealTimer = _anim.register('timer', setInterval(() => {
          if (idx < children.length) {
            children[idx].style.opacity = '1';
            children[idx].style.transform = 'translateY(0)';
            idx++;
          } else {
            clearInterval(revealTimer);
            _anim.timers = _anim.timers.filter(t => t !== revealTimer);
            // Phase 3: Show detail panel
            wfDetail.style.display = 'block';
            wfDetail.style.opacity = '0';
            wfDetail.style.transition = 'opacity .4s ease';
            _anim.register('timer', setTimeout(() => { wfDetail.style.opacity = '1'; }, 30));
            wfDetail.innerHTML = buildWorkflowDetail(nlInput.value);
          }
        }, 110));
      }
    }, 500));
  };

  nlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); window.generateWorkflow(); }
  });
}

function buildWorkflowCanvas() {
  const N = DemoData.workflowNodes.reduce((acc, n) => { acc[n.id] = n; return acc; }, {});
  const wf = (d) => `<div class="wf-node ${d.type}" data-node-id="${d.id}" onclick="showNodeDetail('${d.id}')"><strong>${d.label}</strong><br>${d.name}<br><span style="font-size:.88em;opacity:.7">${d.desc}</span></div>`;
  const arrow = '<span class="wf-arrow">→</span>';
  const branchYes = `<div class="wf-branch"><div class="wf-arrow" style="color:var(--green)">✓ 是</div>${wf(N.action3a)}</div>`;
  const branchNo = `<div class="wf-branch"><div class="wf-arrow" style="color:var(--red)">✗ 否</div>${wf(N.action3b)}</div>`;

  return [
    wf(N.trigger), arrow, wf(N.identity), arrow, wf(N.action1), arrow,
    wf(N.action2), arrow, wf(N.condition),
    `<div style="display:flex;flex-direction:column;gap:4px;align-items:center;margin-left:4px">${branchYes}${branchNo}</div>`
  ].join('');
}

// ===== Node Detail Modal =====
function showNodeDetail(nodeId) {
  const data = DemoData.nodeDetails[nodeId];
  if (!data) return;
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = '<button class="modal-close" onclick="closeNodeDetail()">&times;</button>';
  const fields = data.fields.map(f =>
    `<tr><td style="font-weight:500;white-space:nowrap;padding:8px 12px;border-bottom:1px solid var(--border)">${f.label}</td><td style="padding:8px 12px;border-bottom:1px solid var(--border)">${f.value}</td></tr>`
  ).join('');

  document.getElementById('modalTitle').innerHTML = `${data.icon} ${data.title}`;
  document.getElementById('modalBody').innerHTML = `
    <table style="width:100%;font-size:.85em"><tbody>
      <tr><td style="font-weight:500;white-space:nowrap;padding:8px 12px;border-bottom:1px solid var(--border)">执行 Agent</td><td style="padding:8px 12px;border-bottom:1px solid var(--border)">${data.agent}</td></tr>
      <tr><td style="font-weight:500;white-space:nowrap;padding:8px 12px;border-bottom:1px solid var(--border)">协议消息</td><td style="padding:8px 12px;border-bottom:1px solid var(--border)">${data.protocol}</td></tr>
      ${fields}
      <tr><td style="font-weight:500;white-space:nowrap;padding:8px 12px;border-bottom:1px solid var(--border);background:var(--purple-bg)">🤖 AI 角色</td><td style="padding:8px 12px;border-bottom:1px solid var(--border);background:var(--purple-bg)">${data.aiRole}</td></tr>
      <tr><td style="font-weight:500;white-space:nowrap;padding:8px 12px;">⏱ 耗时估计</td><td style="padding:8px 12px;">${data.timing}</td></tr>
    </tbody></table>
  `;
  overlay.classList.add('show');
}

function closeNodeDetail() {
  document.getElementById('modalOverlay').classList.remove('show');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'modalOverlay') closeNodeDetail();
});
// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNodeDetail();
});

function buildWorkflowDetail(inputText) {
  const rows = DemoData.workflowDetail.map(d =>
    `<tr><td><strong>${d.label}</strong></td><td>${d.value}</td></tr>`
  ).join('');
  return `<table><tr><td><strong>来源</strong></td><td>${inputText}</td></tr>${rows}</table>`;
}

// ===== Scenario Switcher =====
function setupScenarioSwitcher() {
  const select = document.getElementById('scenarioSelect');
  const keys = Object.keys(DemoData.scenarios);
  select.innerHTML = keys.map(k =>
    `<option value="${k}" ${k === DemoData.currentScenario ? 'selected' : ''}>${DemoData.scenarios[k].name}</option>`
  ).join('');

  select.addEventListener('change', function() {
    DemoData.switchScenario(this.value);
    // Kill any running simulator before re-rendering
    if (simTimer) { clearInterval(simTimer); simTimer = null; }
    refreshWorkflowScenario();
    renderIdentity();
    renderMonitor();
  });
}

function refreshWorkflowScenario() {
  document.getElementById('nlInput').value = DemoData.nlDefault;
  document.getElementById('nlInput').placeholder = DemoData.nlPlaceholder;
  document.getElementById('workflowCanvas').style.display = 'none';
  document.getElementById('workflowDetail').style.display = 'none';
  document.getElementById('aiStatus').style.display = 'none';
}

// ===== Entity Identity Page =====
function renderIdentity() {
  const D = DemoData;
  const confColor = (f) => f.conf >= 95 ? 'var(--green)' : f.conf >= 70 ? 'var(--amber)' : f.conf > 0 ? 'var(--red)' : 'var(--text-dim)';
  const confLabel = (f) => f.conf === 0 ? '—' : f.conf + '%';

  document.getElementById('identityRows').innerHTML = D.identityFields.map(f => `
    <div class="field-row">
      <div class="conf-bar" style="width:${f.conf === 0 ? 16 : Math.round(f.conf * 0.4)}px;background:${confColor(f)}"></div>
      <span style="font-size:.72em;width:50px;text-align:right;flex-shrink:0;color:${confColor(f)}">${confLabel(f)}</span>
      <span class="field-src">${f.src}</span>
      <span class="field-arrow">→</span>
      <span class="field-dst${f.dst === null ? ' missing' : ''}">${f.dst || '未找到匹配'}</span>
      <span style="width:100px;text-align:right;font-size:.85em;color:${confColor(f)}">
        ${f.status === 'ok' ? '✓ 自动' : f.status === 'warn' ? '⚠ 建议审核' : '✗ 无对应字段'}
      </span>
    </div>
  `).join('');

  document.getElementById('aiSuggestionText').textContent = D.aiSuggestion;

  document.getElementById('matchHistoryBody').innerHTML = D.matchHistory.map(m => `
    <tr>
      <td>${m.time}</td>
      <td>${m.entity}</td>
      <td>${m.method}</td>
      <td style="color:var(--${m.confClass})">${m.conf}</td>
    </tr>
  `).join('');
}

// ===== Execution Monitor Page =====
function renderMonitor() {
  const D = DemoData;
  const info = D.execInfo;
  document.getElementById('execInfo').innerHTML = `
    <div class="exec-card"><div class="label">运行编号</div><div class="value">${info.id}</div></div>
    <div class="exec-card"><div class="label">状态</div><div class="value" style="color:${info.statusColor}">${info.status}</div></div>
    <div class="exec-card"><div class="label">触发时间</div><div class="value">${info.time}</div></div>
    <div class="exec-card"><div class="label">工作流</div><div class="value">${info.workflow}</div></div>
  `;

  resetMonitor();
}

function resetMonitor() {
  document.getElementById('execTimeline').innerHTML = '';
  document.getElementById('eventLogContent').innerHTML = '';
}

let simTimer = null;

function simulateExecution() {
  const D = DemoData;
  const steps = D.simSteps;
  const timelineEl = document.getElementById('execTimeline');
  const eventLogEl = document.getElementById('eventLogContent');
  const execHeader = document.getElementById('execInfo');

  // Clear any running simulation
  if (simTimer) { clearInterval(simTimer); simTimer = null; }

  // Reset display
  timelineEl.innerHTML = '';
  eventLogEl.innerHTML = '';

  // Reset exec info to initial state
  const info = D.execInfo;
  execHeader.innerHTML = `
    <div class="exec-card"><div class="label">运行编号</div><div class="value">${info.id}</div></div>
    <div class="exec-card"><div class="label">状态</div><div class="value" style="color:#f59e0b">⏳ 运行中</div></div>
    <div class="exec-card"><div class="label">触发时间</div><div class="value">${info.time}</div></div>
    <div class="exec-card"><div class="label">工作流</div><div class="value">${info.workflow}</div></div>
  `;

  let step = 0;

  function nextStep() {
    if (step >= steps.length) {
      // Final: per-scenario final status
      execHeader.innerHTML = `
        <div class="exec-card"><div class="label">运行编号</div><div class="value">${info.id}</div></div>
        <div class="exec-card"><div class="label">状态</div><div class="value" style="color:${D.finalStatusColor}">${D.finalStatus}</div></div>
        <div class="exec-card"><div class="label">触发时间</div><div class="value">${info.time}</div></div>
        <div class="exec-card"><div class="label">工作流</div><div class="value">${info.workflow}</div></div>
      `;
      simTimer = null;
      return;
    }

    const s = steps[step];
    // Add timeline entry
    const tl = D.timeline[s.tl];
    timelineEl.innerHTML += `
      <li style="animation:fadeIn .3s">
        <span class="dot ${tl.dot}"></span>
        <div class="content">
          <div class="title"${tl.muted ? ' style="color:var(--text-muted)"' : ''}>${tl.title}</div>
          <div class="detail">${tl.detail}</div>
          <div class="time">${tl.time}</div>
        </div>
      </li>`;

    // Add event log entries
    const tagClass = { event: 'event', 'ai-event': 'ai-event', ok: 'ok', warn: 'warn' };
    s.ev.forEach(i => {
      const e = D.eventLog[i];
      eventLogEl.innerHTML +=
        `<div style="animation:fadeIn .3s"><span class="time">${e.time}</span> <span class="${tagClass[e.tag] || 'event'}">${e.tag.toUpperCase()}</span> ${e.text}</div>`;
    });

    // Auto-scroll event log
    eventLogEl.scrollTop = eventLogEl.scrollHeight;

    step++;
    simTimer = setTimeout(nextStep, s.delay);
  }

  nextStep();
}

// ===== Analytics Page =====
function renderAnalytics() {
  const D = DemoData;
  document.getElementById('analyticsKpis').innerHTML = D.analyticsKpis.map(k => `
    <div class="kpi-card">
      <div class="label">${k.label}</div>
      <div class="value">${k.value}</div>
      <div class="change ${k.up ? 'up' : 'down'}">${k.change}</div>
    </div>
  `).join('');

  document.getElementById('workflowTableBody').innerHTML = D.workflowPerformance.map(w => `
    <tr>
      <td>${w.name}</td>
      <td>${w.count}</td>
      <td style="color:var(--${w.rateClass})">${w.rate}</td>
      <td>${w.ai}</td>
      <td>${w.time}</td>
    </tr>
  `).join('');

  document.getElementById('aiCapGrid').innerHTML = D.aiCapabilities.map(a => `
    <div class="ai-card" style="background:${a.bg}">
      <div class="icon">${a.icon}</div>
      <strong>${a.title}</strong><br><span style="color:var(--text-muted);font-size:.9em">${a.desc}</span>
    </div>
  `).join('');
}

// ===== Architecture Page =====
function renderArchitecture() {
  const A = DemoData.archLayers;
  document.getElementById('archPrimitive').innerHTML = `
    <div class="arch-layer primitive"><div class="label">${A.primitive.label}</div>
    <div style="display:flex;gap:8px;justify-content:center;margin-top:6px">
      ${A.primitive.items.map(i => '<span style="padding:4px 14px;background:var(--surface);border-radius:4px;font-size:.8em">'+i+'</span>').join('')}
    </div></div>`;

  document.getElementById('archProtocol').innerHTML = `
    <div class="arch-layer protocol"><div class="label">${A.protocol.label}</div>
    <div style="display:flex;gap:6px;justify-content:center;margin-top:6px;flex-wrap:wrap">
      ${A.protocol.items.map(i => '<span style="padding:3px 10px;background:var(--surface);border-radius:4px;font-size:.75em">'+i+'</span>').join('')}
    </div></div>`;

  document.getElementById('archRuntime').innerHTML = `
    <div class="arch-layer runtime"><div class="label">${A.runtime.label}</div>
    <div class="agent-grid">
      <div class="agent-card hub"><div class="name">${A.runtime.hub.name}</div><div class="desc">${A.runtime.hub.desc}</div>
      <div style="font-size:.7em;color:rgba(255,255,255,.6);margin-top:2px">${A.runtime.hub.sub}</div></div>
      ${A.runtime.agents.map(a => '<div class="agent-card sub"><div class="name">'+a.name+'</div><div class="desc">'+a.desc+'</div></div>').join('')}
    </div></div>`;

  document.getElementById('archCross').innerHTML = `
    <div class="arch-layer cross"><div class="label">${A.cross.label}</div>
    <div style="display:flex;gap:12px;justify-content:center;font-size:.8em;flex-wrap:wrap">
      ${A.cross.items.map(i => '<span>'+i+'</span>').join('')}
    </div></div>`;
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  // Check DemoData loaded
  if (typeof DemoData === 'undefined') {
    document.body.innerHTML = '<div style="padding:40px;text-align:center"><h2>Error: DemoData not loaded</h2><p>Make sure data/demo-data.js is included before this file.</p></div>';
    return;
  }
  initNavigation();
  setupScenarioSwitcher();
  renderHome();
  renderWorkflow();
  renderIdentity();
  renderMonitor();
  renderAnalytics();
  renderArchitecture();
  renderProtocol();
});

// ===== CTA: Contact Me =====
window.contactMe = function() {
  const overlay = document.getElementById('modalOverlay');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  title.textContent = '📧 联系设计者';
  body.innerHTML = `
    <div style="text-align:center;padding:8px 0">
      <div style="font-size:1em;color:var(--text-muted);margin-bottom:16px">
        对这个架构方案感兴趣？欢迎交流探讨
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;align-items:center">
        <a href="mailto:daniel@example.com" style="display:inline-flex;align-items:center;gap:6px;padding:10px 24px;background:var(--accent);color:#fff;border-radius:8px;text-decoration:none;font-size:.85em">
          📧 daniel@example.com
        </a>
        <a href="https://github.com/danielzheng" target="_blank" style="display:inline-flex;align-items:center;gap:6px;padding:10px 24px;border:1px solid var(--border);border-radius:8px;text-decoration:none;font-size:.85em;color:var(--text-muted)">
          🐙 github.com/danielzheng
        </a>
      </div>
      <div style="margin-top:16px;font-size:.78em;color:var(--text-dim)">
        FlowOS · AI-Native Enterprise Coordination Platform
      </div>
    </div>`;
  overlay.classList.add('show');
};

// ===== Protocol Playground =====
let _protoAnimId = null;

function renderProtocol() {
  const msgs = DemoData.protocolMessages;
  if (!msgs || !msgs.length) return;

  let _activeId = 'event';

  // ---- Render SVG Diagram ----
  const W = 700, H = 260;
  const CX_L = 180, CX_R = 520, CY = 130;

  function diagramHTML(id) {
    const m = msgs.find(x => x.id === id) || msgs[0];
    const isHubToAgent = m.dir.includes('hub →');
    const isBidi = m.dir.includes('↔');
    const isEvent = m.id === 'event' || m.id === 'status';
    const fromX = isHubToAgent ? CX_L : CX_R;
    const fromY = CY - (isBidi ? 40 : 0);
    const toX = isHubToAgent ? CX_R : CX_L;
    const toY = CY - (isBidi ? 40 : 0);
    // Arrow path (curved)
    const cpY = isBidi ? CY - 60 : CY - (isEvent ? 30 : 20);
    const pathD = isBidi
      ? `M${CX_L},${CY-40} Q${(CX_L+CX_R)/2},${cpY} ${CX_R},${CY-40}
         M${CX_R},${CY+40} Q${(CX_L+CX_R)/2},${CY+60} ${CX_L},${CY+40}`
      : `M${fromX},${fromY} Q${(fromX+toX)/2},${cpY} ${toX},${toY}`;
    const animDir = isBidi
      ? `${m.icon} Hub ↔ Agent ${m.icon}`
      : `${m.icon}  ${isHubToAgent ? 'Hub → Agent' : 'Agent → Hub'}  ${m.icon}`;

    return `
      <defs>
        <marker id="arr-${m.id}" markerWidth="8" markerHeight="8" refX="8" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="${m.color}"/>
        </marker>
      </defs>
      <!-- Background -->
      <rect x="10" y="10" width="${W-20}" height="${H-20}" rx="12" fill="#f8fafb" stroke="#e3e8ef" stroke-width="1"/>
      <!-- Hub -->
      <circle cx="${CX_L}" cy="${CY}" r="42" fill="${m.color}" opacity="0.12"/>
      <circle cx="${CX_L}" cy="${CY}" r="32" fill="${m.color}"/>
      <text x="${CX_L}" y="${CY+2}" text-anchor="middle" fill="#fff" font-size="20">🤖</text>
      <text x="${CX_L}" y="${CY+46}" text-anchor="middle" fill="${m.color}" font-size="11" font-weight="600">Hub Agent</text>
      <text x="${CX_L}" y="${CY+58}" text-anchor="middle" fill="#7c8294" font-size="9">协调者</text>
      <!-- Agent -->
      <circle cx="${CX_R}" cy="${CY}" r="42" fill="${m.color}" opacity="0.08"/>
      <circle cx="${CX_R}" cy="${CY}" r="32" fill="#fff" stroke="${m.color}" stroke-width="2"/>
      <text x="${CX_R}" y="${CY+2}" text-anchor="middle" font-size="20">🤖</text>
      <text x="${CX_R}" y="${CY+46}" text-anchor="middle" fill="${m.color}" font-size="11" font-weight="600">Sub-Agent</text>
      <text x="${CX_R}" y="${CY+58}" text-anchor="middle" fill="#7c8294" font-size="9">${m.id === 'capability' ? '新加入网格' : 'CRM / ERP / OA 等'}</text>
      <!-- Arrow Path -->
      ${isBidi ? `
        <path d="M${CX_L},${CY-40} Q${(CX_L+CX_R)/2},${CY-60} ${CX_R},${CY-40}" fill="none" stroke="${m.color}" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arr-${m.id})"/>
        <path d="M${CX_R},${CY+40} Q${(CX_L+CX_R)/2},${CY+60} ${CX_L},${CY+40}" fill="none" stroke="${m.color}" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arr-${m.id})"/>
      ` : `
        <path d="${pathD}" fill="none" stroke="${m.color}" stroke-width="2.5" marker-end="url(#arr-${m.id})"/>
      `}
      <!-- Direction label -->
      <rect x="${(CX_L+CX_R)/2-60}" y="${CY-72}" width="120" height="22" rx="11" fill="${m.color}" opacity="0.15"/>
      <text x="${(CX_L+CX_R)/2}" y="${CY-57}" text-anchor="middle" fill="${m.color}" font-size="11" font-weight="600">${animDir}</text>
      <!-- Message type label on center -->
      <rect x="${(CX_L+CX_R)/2-70}" y="${CY-12}" width="140" height="24" rx="12" fill="${m.color}" opacity="0.9"/>
      <text x="${(CX_L+CX_R)/2}" y="${CY+4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="600">${m.icon} ${m.name}</text>
    `;
  }

  const svg = document.getElementById('protoSvg');

  // ---- Render Tabs ----
  const tabsEl = document.getElementById('protoTabs');
  tabsEl.innerHTML = msgs.map((m, i) => `
    <div class="proto-tab ${i === 0 ? 'active' : ''}" data-id="${m.id}" style="${i === 0 ? 'background:'+m.color+';color:#fff;border-color:'+m.color : ''}"
         onclick="switchProtoTab('${m.id}')">
      <span class="tab-icon">${m.icon}</span>
      ${m.name.split('（')[0]}
    </div>
  `).join('');

  // ---- Initial render ----
  _activeId = msgs[0].id;
  svg.innerHTML = diagramHTML(_activeId);
  renderProtoDetail(_activeId);

  // Expose switch function globally
  window.switchProtoTab = function(id) {
    if (_protoAnimId) { cancelAnimationFrame(_protoAnimId); _protoAnimId = null; }
    _activeId = id;

    // Update tabs
    document.querySelectorAll('.proto-tab').forEach(t => {
      const isActive = t.dataset.id === id;
      t.classList.toggle('active', isActive);
      const m = msgs.find(x => x.id === id);
      t.style.background = isActive ? m.color : '';
      t.style.color = isActive ? '#fff' : '';
      t.style.borderColor = isActive ? m.color : '';
    });

    // Update diagram with animation
    svg.innerHTML = diagramHTML(id);
    renderProtoDetail(id);

    // Animate dot
    animateProtoDot(id);
  };

  // Animate
  animateProtoDot(_activeId);
}

function renderProtoDetail(id) {
  const msgs = DemoData.protocolMessages;
  const m = msgs.find(x => x.id === id) || msgs[0];
  const el = document.getElementById('protoDetail');
  el.className = 'proto-detail show';
  el.innerHTML = `
    <h3>${m.icon} ${m.name}</h3>
    <div class="dir-badge" style="background:${m.bg};color:${m.color};border:1px solid ${m.border}">${m.dir}</div>
    <p>${m.detail}</p>
    <div style="font-size:.78em;font-weight:600;color:var(--text-muted);margin-bottom:6px">📦 消息载荷 (JSON)</div>
    <div class="proto-payload" id="protoPayload">${formatJSON(m.payload)}</div>
    <div class="proto-scenario" style="border-left-color:${m.color}">
      <strong>💡 实际场景：</strong>${m.scenario}
    </div>
  `;
}

function formatJSON(obj) {
  const json = JSON.stringify(obj, null, 2);
  // Simple syntax highlighting
  return json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"([^"]+)":/g, '<span class="key">"$1"</span>:')
    .replace(/: "([^"]+)"/g, ': <span class="str">"$1"</span>')
    .replace(/: (\d+\.?\d*)/g, ': <span class="num">$1</span>')
    .replace(/: (true|false|null)/g, ': <span class="$1">$1</span>');
}

function animateProtoDot(id) {
  const msgs = DemoData.protocolMessages;
  const m = msgs.find(x => x.id === id) || msgs[0];
  const svg = document.getElementById('protoSvg');
  const W = 700, H = 260;
  const CX_L = 180, CX_R = 520, CY = 130;

  // Remove old dot if exists
  let oldDot = document.getElementById('protoDot');
  if (oldDot) oldDot.parentNode.removeChild(oldDot);

  // Create animated dot
  const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  dot.setAttribute('r', '6');
  dot.setAttribute('fill', m.color);
  dot.setAttribute('stroke', '#fff');
  dot.setAttribute('stroke-width', '2');
  dot.setAttribute('id', 'protoDot');
  svg.appendChild(dot);

  const isBidi = m.dir.includes('↔');
  const isRev = m.dir === 'agent → hub';
  const startX = isRev || isBidi ? CX_R : CX_L;
  const endX = isRev || isBidi ? CX_L : CX_R;
  const startY = CY - (isBidi ? 40 : 0);
  const endY = CY - (isBidi ? 40 : 0);
  const midY = CY - (isBidi ? 60 : 40);

  let progress = 0;
  const duration = 1500;
  let startTime = null;

  function step(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    progress = Math.min(elapsed / duration, 1);
    // Ease in-out
    const ease = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    const x = startX + (endX - startX) * ease;
    const y = startY + (midY - startY) * Math.sin(ease * Math.PI);
    dot.setAttribute('cx', x);
    dot.setAttribute('cy', y);

    if (progress < 1) {
      _protoAnimId = requestAnimationFrame(step);
    } else {
      // Fade out dot
      setTimeout(() => { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 300);
    }
  }

  _protoAnimId = requestAnimationFrame(step);
}


// Restart protocol animation when navigating to the page
window.restartProtoAnim = function() {
  const id = document.querySelector('.proto-tab.active');
  if (id && window.switchProtoTab) {
    window.switchProtoTab(id.dataset.id);
  }
};

// ===== Responsive: Sidebar Toggle =====
window.toggleSidebar = function() {
  const sidebar = document.querySelector('.sidebar');
  const mask = document.getElementById('sidebarMask');
  sidebar.classList.toggle('open');
  mask.classList.toggle('show');
};
