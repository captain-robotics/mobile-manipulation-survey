/* Appendix B and C catalogs, transcribed from the current Overleaf tables. */
(() => {
  const roots = {
    b: document.getElementById('actionCatalogBody'),
    c: document.getElementById('benchmarkSourcesBody'),
  };
  if (!roots.b || !roots.c) return;

  const copy = {
    en: {
      all: 'All', robot: 'Robot-specific', unified: 'Unified', latent: 'Latent',
      joint: 'Joint', task: 'Task', mixed: 'Mixed', latentRep: 'Latent', otherRep: 'Other fields',
      bCount: n => `${n} configurations`, cCount: n => `${n} results`,
      system: 'System', type: 'Type', dimensions: 'Dim. d / D', head: 'Head / Neck',
      arms: 'Arms', torso: 'Torso', base: 'Base / Legs', hand: 'Gripper / Hand',
      other: 'Other', extra: 'Excluded from d',
      rank: 'Rank', method: 'Method / Team', family: 'Family', group: 'Group',
      score: 'SR (%)', interface: 'Control interface', source: 'Source',
      agent: 'Agent-based', nonagent: 'Non-agent-based',
      results: 'results', sourceLink: 'Original result',
      familyLabels: { agent: 'Agent', hybrid: 'Hybrid system', wam: 'WAM', vla: 'VLA', policy: 'Other learned policy' },
      titles: ['Long-Horizon Planning', 'Active Perception', 'Memory', 'Fine Manipulation', 'Whole-Body Coordination', 'Human–Robot Interaction', 'Generalization'],
      loading: 'Loading appendix records…', error: 'Could not load appendix records. Please refresh the page.',
    },
    zh: {
      all: '全部', robot: '单机器人配置', unified: '统一动作空间', latent: '潜在动作空间',
      joint: '关节空间', task: '任务空间', mixed: '混合', latentRep: '潜在空间', otherRep: '其他字段',
      bCount: n => `${n} 种配置`, cCount: n => `${n} 项结果`,
      system: '系统', type: '类型', dimensions: '维度 d / D', head: '头 / 颈',
      arms: '手臂', torso: '躯干', base: '底盘 / 腿', hand: '夹爪 / 手',
      other: '其他', extra: '未计入 d',
      rank: '排名', method: '方法 / 团队', family: '方法类别', group: '系统分组',
      score: '成功率 (%)', interface: '控制接口', source: '来源',
      agent: '智能体', nonagent: '非智能体',
      results: '项结果', sourceLink: '原始结果',
      familyLabels: { agent: '智能体', hybrid: '混合系统', wam: 'WAM', vla: 'VLA', policy: '其他学习策略' },
      titles: ['长程规划', '主动感知', '记忆', '精细操作', '全身协同', '人机交互', '泛化能力'],
      settings: [
        '100 项任务', '30 个组合场景 × 3 次测试，无 BEV 地图', '9 项任务 × 50 个留出随机种子',
        'S01–S04，每项任务 20 次测试，无触觉反馈', '任务 71–85，每项任务 20 种配置',
        '10 名仿真协作伙伴，3 个训练随机种子', '9 个排名系统，26 项任务（19 项移动、7 项桌面）× 5 次测试',
      ],
      metrics: ['完整任务成功率', '任务成功率（代理指标）', '平均任务成功率', '平均任务成功率', '平均任务成功率', '团队成功率', '混合任务成功率'],
      interfaces: {
        'Robot action vectors or action chunks': '机器人动作向量或动作块',
        'Discrete skills': '离散技能',
        '13-D actions at 20 Hz': '20 Hz、13 维动作',
        'SONIC and Wuji hand actions': 'SONIC 与 Wuji 手部动作',
        'SONIC tokens and hand-closure commands': 'SONIC token 与闭手指令',
        'Oracle skills': '理想技能',
        'Policy actions': '策略动作',
        'EEF and base waypoints': '末端执行器与底盘路点',
      },
      loading: '正在加载附录数据…', error: '附录数据加载失败，请刷新页面。',
    },
  };
  const state = { b: [], c: [], bFilter: 'all', cFilter: 'all', lang: 'en' };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  function pill(key, label, active, count) {
    return `<button type="button" class="sel-btn${active ? ' active' : ''}" data-filter="${esc(key)}" aria-pressed="${active}">${esc(label)}${count == null ? '' : `<span class="cnt">${count}</span>`}</button>`;
  }

  function bField(cells, field) {
    if (!cells?.length) return '<span class="appendix-empty">—</span>';
    return cells.map(cell => `<span class="appendix-action-chip is-${esc(cell.rep)}" title="${esc(cell.label)}" style="--bar-fill:${Math.round((cell.fraction ?? 1) * 100)}%;--parts:${cells.length}"><span>${esc(cell.label)}</span></span>`).join('');
  }

  function renderB() {
    const d = copy[state.lang];
    document.getElementById('actionCatalogCount').textContent = d.bCount(state.b.length);
    const groups = ['robot', 'unified', 'latent'];
    const filters = document.getElementById('actionCatalogFilters');
    filters.innerHTML = pill('all', d.all, state.bFilter === 'all', state.b.length) + groups.map(g => pill(g, d[g], state.bFilter === g, state.b.filter(row => row.group === g).length)).join('');
    document.getElementById('actionCatalogLegend').innerHTML = [
      ['joint', d.joint], ['task', d.task], ['latent', d.latentRep], ['other', d.otherRep],
    ].map(([key, label]) => `<span><i class="is-${key}" aria-hidden="true"></i>${esc(label)}</span>`).join('');
    const fields = ['head', 'arms', 'torso', 'base', 'hand', 'other', 'extra'];
    roots.b.innerHTML = groups.filter(g => state.bFilter === 'all' || state.bFilter === g).map(g => {
      const rows = state.b.filter(row => row.group === g);
      return `<section class="appendix-group" aria-label="${esc(d[g])}">
        <div class="appendix-group-head"><h3>${esc(d[g])}</h3><span class="dataset-count">${d.bCount(rows.length)}</span></div>
        <div class="appendix-table-scroll" role="region" tabindex="0" aria-label="${esc(d[g])}">
          <table class="appendix-b-table" aria-describedby="actionCatalogCaption">
            <thead><tr><th>${esc(d.type)}</th><th>${esc(d.system)}</th><th>${esc(d.dimensions)}</th>${fields.map(f => `<th>${esc(d[f])}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(row => `<tr>
              <td data-label="${esc(d.type)}"><span class="appendix-type is-${esc(row.type)}">${esc(d[row.type])}</span></td>
              <td data-label="${esc(d.system)}"><a class="ref-link appendix-cite" href="${esc(row.sourceUrl)}" target="_blank" rel="noopener noreferrer" data-cite="${esc(row.citeIds[0])}">${esc(row.system)}</a></td>
              <td data-label="${esc(d.dimensions)}" class="appendix-dim">${row.dimensionUrl ? `<a class="appendix-source-link" href="${esc(row.dimensionUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(d.sourceLink)}: ${esc(row.system)}">${esc(row.dimensions)}</a>` : esc(row.dimensions)}</td>
              ${fields.map(f => `<td data-label="${esc(d[f])}">${bField(row.fields[f], f)}</td>`).join('')}
            </tr>`).join('')}</tbody>
          </table>
        </div>
      </section>`;
    }).join('');
  }

  function sourceName(url, groupCode) {
    if (url.includes('voyager')) return 'Voyager';
    if (url.includes('huggingface.co/spaces')) return 'Leaderboard';
    if (url.includes('RoboCasa-Mem')) return 'Project page';
    if (url.includes('humanoiddojo')) return 'Leaderboard';
    if (groupCode === 'b') return 'Tab. 4';
    if (groupCode === 'c' || groupCode === 'e' || groupCode === 'f') return 'Tab. 3';
    if (groupCode === 'g') return 'Tab. B.4';
    return 'Source';
  }

  function renderC() {
    const d = copy[state.lang];
    const groups = state.c;
    document.getElementById('benchmarkSourcesCount').textContent = d.cCount(groups.reduce((n, g) => n + g.entries.length, 0));
    document.getElementById('benchmarkSourcesFilters').innerHTML = pill('all', d.all, state.cFilter === 'all', 35) + groups.map((g, i) => pill(g.code, `${g.code.toUpperCase()} · ${d.titles[i]}`, state.cFilter === g.code, g.entries.length)).join('');
    roots.c.innerHTML = groups.filter(g => state.cFilter === 'all' || state.cFilter === g.code).map(g => {
      const title = d.titles[groups.indexOf(g)];
      const best = {};
      g.entries.forEach(e => { const key = e.agentGroup; best[key] = Math.max(best[key] ?? -Infinity, Number(e.sr)); });
      return `<section class="appendix-group" id="benchmark-source-${esc(g.code)}">
        <div class="appendix-group-head"><h3><span class="appendix-group-code">(${esc(g.code)})</span> ${esc(title)}</h3><span class="dataset-count">5 ${esc(d.results)}</span></div>
        <p class="appendix-group-meta"><strong>${esc(g.benchmark)}</strong><span>·</span>${esc(state.lang === 'zh' ? d.settings[groups.indexOf(g)] : g.setting)}<span>·</span>${esc(state.lang === 'zh' ? d.metrics[groups.indexOf(g)] : g.metric)}</p>
        <div class="appendix-table-scroll" role="region" tabindex="0" aria-label="${esc(title)}">
          <table class="appendix-c-table" aria-describedby="benchmarkSourcesCaption"><thead><tr>
            ${['rank','method','family','group','score','interface','source'].map(k => `<th>${esc(d[k])}</th>`).join('')}
          </tr></thead><tbody>${g.entries.map(e => {
            const isBest = Number(e.sr) === best[e.agentGroup];
            const iface = e.interface || g.interface;
            return `<tr>
              <td data-label="${esc(d.rank)}" class="appendix-dim">${esc(e.rank)}</td>
              <td data-label="${esc(d.method)}">${esc(e.name)}</td>
              <td data-label="${esc(d.family)}"><span class="appendix-family-dot is-${esc(e.familyKey)}"></span>${esc(d.familyLabels[e.familyKey])}</td>
              <td data-label="${esc(d.group)}">${esc(e.agentGroup === 'Agent-based' ? d.agent : d.nonagent)}</td>
              <td data-label="${esc(d.score)}" class="appendix-dim"><a class="appendix-score${isBest ? ' is-best' : ''}" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(e.sr)}</a></td>
              <td data-label="${esc(d.interface)}">${esc(state.lang === 'zh' ? d.interfaces[iface] || iface : iface)}</td>
              <td data-label="${esc(d.source)}"><a class="appendix-source-link" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(d.sourceLink)}: ${esc(e.name)}">${esc(sourceName(e.url, g.code))} ↗</a></td>
            </tr>`;
          }).join('')}</tbody></table>
        </div>
      </section>`;
    }).join('');
  }

  function render() { if (state.b.length && state.c.length) { renderB(); renderC(); } }
  document.getElementById('actionCatalogFilters').addEventListener('click', event => {
    const btn = event.target.closest('button[data-filter]');
    if (!btn) return;
    state.bFilter = btn.dataset.filter;
    renderB();
  });
  document.getElementById('benchmarkSourcesFilters').addEventListener('click', event => {
    const btn = event.target.closest('button[data-filter]');
    if (!btn) return;
    state.cFilter = btn.dataset.filter;
    renderC();
  });
  roots.b.addEventListener('click', event => {
    const link = event.target.closest('a[data-cite]');
    if (!link) return;
    if (typeof PAPERS_BY_ID !== 'undefined' && PAPERS_BY_ID[link.dataset.cite] && typeof window.openPaperModal === 'function') {
      event.preventDefault();
      window.openPaperModal(link.dataset.cite);
    }
  });
  window.addEventListener('mm:langchange', event => {
    state.lang = event.detail.lang === 'zh' ? 'zh' : 'en';
    render();
  });

  (() => {
    const current = window.MM_I18N_GET?.();
    state.lang = current?.lang === 'zh' ? 'zh' : 'en';
    const data = window.MM_APPENDIX_BC_DATA;
    if (!Array.isArray(data?.b) || !Array.isArray(data?.c)) {
      roots.b.textContent = roots.c.textContent = copy[state.lang].error;
      return;
    }
    state.b = data.b; state.c = data.c;
    render();
  })();
})();
