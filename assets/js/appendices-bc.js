/* Appendix B (from the Overleaf table) and Appendix C (sources for the scores in Fig. 13). */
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
      bCount: n => `${n} configurations`, cCount: n => `${n} settings`,
      system: 'System', type: 'Type', dimensions: 'Dim. d / D', head: 'Head / Neck',
      arms: 'Arms', torso: 'Torso', base: 'Base / Legs', hand: 'Gripper / Hand',
      other: 'Other', extra: 'Excluded from d', none: 'Not used', textOnly: 'Text only: no comparable length',
      benchmark: 'Benchmark', setting: 'Setting', agent: 'Agent-based', nonagent: 'Non-agent-based', source: 'Source',
      sourceLink: 'Original result',
      viewRobot: 'View robot map',
      loading: 'Loading appendix records…', error: 'Could not load appendix records. Please refresh the page.',
    },
    zh: {
      all: '全部', robot: '单机器人配置', unified: '统一动作空间', latent: '潜在动作空间',
      joint: '关节空间', task: '任务空间', mixed: '混合', latentRep: '潜在空间', otherRep: '其他字段',
      bCount: n => `${n} 种配置`, cCount: n => `${n} 项评测设置`,
      system: '系统', type: '类型', dimensions: '维度 d / D', head: '头 / 颈',
      arms: '手臂', torso: '躯干', base: '底盘 / 腿', hand: '夹爪 / 手',
      other: '其他', extra: '未计入 d', none: '未使用', textOnly: '仅文字：长度不可比',
      benchmark: '基准', setting: '评测设置', agent: '智能体', nonagent: '非智能体', source: '来源',
      sourceLink: '原始结果',
      viewRobot: '查看本体标注',
      loading: '正在加载附录数据…', error: '附录数据加载失败，请刷新页面。',
    },
  };
  const state = { b: [], c: null, bFilter: 'all', cFilter: 'all', lang: 'en' };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  function pill(key, label, active, count) {
    return `<button type="button" class="sel-btn${active ? ' active' : ''}" data-filter="${esc(key)}" aria-pressed="${active}">${esc(label)}${count == null ? '' : `<span class="cnt">${count}</span>`}</button>`;
  }

  // Value first, then a thin bar. Fields without a comparable length (fraction == null) stay text only.
  function bField(cells) {
    return `<span class="ab-field">${cells.map(c => `<span class="ab-val${c.fraction == null ? ' is-text' : ''}"><span>${esc(c.label).replace(/_(\w+)/, '<sub>$1</sub>')}</span>${c.fraction == null ? '' : `<i class="ab-bar is-${esc(c.rep)}" aria-hidden="true"><b style="width:${(c.fraction * 100).toFixed(1)}%"></b></i>`}</span>`).join('')}</span>`;
  }

  function renderB() {
    const d = copy[state.lang];
    document.getElementById('actionCatalogCount').textContent = d.bCount(state.b.length);
    const groups = ['robot', 'unified', 'latent'];
    const inGroup = g => state.b.filter(row => row.group === g);
    document.getElementById('actionCatalogFilters').innerHTML = pill('all', d.all, state.bFilter === 'all', state.b.length) + groups.map(g => pill(g, d[g], state.bFilter === g, inGroup(g).length)).join('');
    document.getElementById('actionCatalogLegend').innerHTML = [
      ['joint', d.joint], ['task', d.task], ['latent', d.latentRep],
    ].map(([key, label]) => `<span><i class="ab-bar is-${key}" aria-hidden="true"><b style="width:62%"></b></i>${esc(label)}</span>`).join('') + `<span class="ab-leg-note">${esc(d.textOnly)}</span>`;
    const fields = ['head', 'arms', 'torso', 'base', 'hand', 'other', 'extra'];
    const sources = r => (r.sources || [{ label: r.system, url: r.sourceUrl, citeId: r.citeIds[0] }])
      .map(s => `<a class="ref-link appendix-cite" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-cite="${esc(s.citeId)}">${esc(s.label)}</a>`).join(' / ');
    const cells = r => fields.map(f => {
      const spans = Object.values(r.spans || {});
      if (spans.some(parts => parts.slice(1).includes(f))) return '';
      const parts = r.spans?.[f] || [f];
      const label = parts.map(part => d[part]).join(' + ');
      return r.fields[f]?.length
        ? `<td${parts.length > 1 ? ` colspan="${parts.length}"` : ''} data-label="${esc(label)}" class="is-${f}${parts.length > 1 ? ' is-shared' : ''}${r.fields[f].length > 1 ? ' is-pair' : ''}">${bField(r.fields[f])}</td>`
        : `<td class="is-none"><span class="ab-none" role="img" aria-label="${esc(d.none)}"></span></td>`;
    }).join('');
    const row = r => `<tr>
      <th scope="row">${sources(r)}${['BSP', 'Ψ₀', 'RT-1', 'Mobile ALOHA', 'MobileRUA'].includes(r.system) ? `<button type="button" class="appendix-robot-link" data-embodiment="${esc(r.system)}">${esc(d.viewRobot)} ↑</button>` : ''}</th>
      <td class="ab-dim">${(([used, full]) => {
        const text = `<strong>${esc(used)}</strong>${full ? `<span> / ${esc(full)}</span>` : ''}`;
        return r.dimensionUrl ? `<a class="appendix-source-link" href="${esc(r.dimensionUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(d.sourceLink)}: ${esc(r.system)}">${text}</a>` : text;
      })(r.dimensions.split('/'))}</td>
      ${cells(r)}
    </tr>`;
    const body = groups.filter(g => state.bFilter === 'all' || state.bFilter === g).map(g => {
      const rows = inGroup(g);
      const types = [...new Set(rows.map(r => r.type))];
      return types.map(t => {
        const own = rows.filter(r => r.type === t);
        const name = types.length > 1 ? `<span class="ab-prefix">${esc(d[g])} ·</span> ${esc(d[t])}` : esc(d[g]);
        return `<tbody><tr class="ab-group"><th colspan="9" scope="rowgroup">${name}<span class="ab-count">${own.length}</span></th></tr>${own.map(row).join('')}</tbody>`;
      }).join('');
    }).join('');
    roots.b.innerHTML = `<table class="appendix-b-table" aria-describedby="actionCatalogCaption">
      <colgroup>${['system', 'dim', ...fields].map(k => `<col class="ab-c-${k}">`).join('')}</colgroup>
      <thead><tr><th scope="col">${esc(d.system)}</th><th scope="col" class="ab-dim">${esc(d.dimensions)}</th>${fields.map(f => `<th scope="col">${esc(d[f])}</th>`).join('')}</tr></thead>
      ${body}
    </table>`;
  }

  const score = (val, isScore) => `${val.toFixed(1)}${isScore ? '' : '%'}`;

  function cResult(val, isScore, info, top) {
    if (val == null) return '<span class="appendix-empty">—</span>';
    return `<span class="appendix-result"><a class="appendix-score${top ? ' is-best' : ''}" href="${esc(info.url)}" target="_blank" rel="noopener noreferrer">${score(val, isScore)}</a><span>${esc(info.by)}</span></span>`;
  }

  function cSources(info, name) {
    const seen = new Map();
    [info.agent, info.nonag].filter(Boolean).forEach(e => seen.set(e.url, e.src));
    return [...seen].map(([url, src]) => `<a class="appendix-source-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(copy[state.lang].sourceLink)}: ${esc(name)}, ${esc(src)}">${esc(src)}</a>`).join('');
  }

  // Rows, order and scores come from the Fig. 13 data, so the table cannot drift from the figure.
  function renderC() {
    const d = copy[state.lang];
    const groups = [...window.MM_FIG13_AXES].sort((a, b) => a.code.localeCompare(b.code));
    const total = groups.reduce((n, g) => n + g.rows.length, 0);
    const key = g => g.code.replace(/[()]/g, '');
    const title = g => (state.lang === 'zh' ? g.zh : g.en);
    document.getElementById('benchmarkSourcesCount').textContent = d.cCount(total);
    document.getElementById('benchmarkSourcesFilters').innerHTML = pill('all', d.all, state.cFilter === 'all', total) + groups.map(g => pill(key(g), `${g.code} ${title(g)}`, state.cFilter === key(g), g.rows.length)).join('');
    roots.c.innerHTML = groups.filter(g => state.cFilter === 'all' || state.cFilter === key(g)).map(g => `<section class="appendix-group" id="benchmark-source-${esc(key(g))}">
        <div class="appendix-group-head"><h3><span class="appendix-group-code">${esc(g.code)}</span> ${esc(title(g))}</h3><span class="dataset-count">${esc(d.cCount(g.rows.length))}</span></div>
        <div class="appendix-table-scroll" role="region" tabindex="0" aria-label="${esc(title(g))}">
          <table class="appendix-c-table" aria-describedby="benchmarkSourcesCaption"><thead><tr>
            ${['benchmark', 'setting', 'agent', 'nonagent', 'source'].map(k => `<th>${esc(d[k])}</th>`).join('')}
          </tr></thead><tbody>${g.rows.map(row => {
            const info = state.c[row.name];
            return `<tr>
              <td data-label="${esc(d.benchmark)}"><a class="ref-link appendix-cite" href="${esc((info.agent || info.nonag).url)}" target="_blank" rel="noopener noreferrer" data-cite="${esc(row.citeId)}">${esc(row.name)}</a></td>
              <td data-label="${esc(d.setting)}">${esc(state.lang === 'zh' ? info.zh : info.en)}</td>
              <td data-label="${esc(d.agent)}"${row.agent == null ? ' class="is-none"' : ''}>${cResult(row.agent, row.isScore, info.agent, row.agent === g.bestAgent)}</td>
              <td data-label="${esc(d.nonagent)}"${row.nonag == null ? ' class="is-none"' : ''}>${cResult(row.nonag, row.isScore, info.nonag, row.nonag === g.bestNonAgent)}</td>
              <td data-label="${esc(d.source)}"><span class="appendix-sources">${cSources(info, row.name)}</span></td>
            </tr>`;
          }).join('')}</tbody></table>
        </div>
      </section>`).join('');
  }

  function render() { if (state.b.length && state.c) { renderB(); renderC(); } }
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
  Object.values(roots).forEach(root => root.addEventListener('click', event => {
    const link = event.target.closest('a[data-cite]');
    if (!link) return;
    if (typeof PAPERS_BY_ID !== 'undefined' && PAPERS_BY_ID[link.dataset.cite] && typeof window.openPaperModal === 'function') {
      event.preventDefault();
      window.openPaperModal(link.dataset.cite);
    }
  }));
  window.addEventListener('mm:langchange', event => {
    state.lang = event.detail.lang === 'zh' ? 'zh' : 'en';
    render();
  });

  (() => {
    const current = window.MM_I18N_GET?.();
    state.lang = current?.lang === 'zh' ? 'zh' : 'en';
    const data = window.MM_APPENDIX_BC_DATA;
    if (!Array.isArray(data?.b) || !data?.c || !window.MM_FIG13_AXES) {
      roots.b.textContent = roots.c.textContent = copy[state.lang].error;
      return;
    }
    state.b = data.b; state.c = data.c;
    render();
  })();
})();
