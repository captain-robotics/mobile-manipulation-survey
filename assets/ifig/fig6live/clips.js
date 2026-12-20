// The crop remains mounted below every optional video. Only the selected
// row owns decoders, and opening the detail dialog releases the row first.
export function acquisitionClips(sources, onChange) {
  const catalogue = new Map();
  const playing = new Map();
  const failed = new Set();
  const maxBytes = 1200 * 1024;
  let requested = false, loader, rows, language, current, panel, probe, probeTimer;
  let serial = 0;

  function discover() {
    if (requested || !window.Worker) return;
    requested = true;
    try {
      loader = new Worker(new URL('./clip-catalog.js', import.meta.url));
    } catch {
      return; // Restrictive worker policies must not affect the still figure.
    }
    loader.onmessage = ({data}) => {
      for (const entry of data) {
        const key = String(entry.row).toLowerCase();
        const row = sources.findIndex((s,i) => [String(i), s.id, s.source.toLowerCase(),
          s.title[0].toLowerCase(), s.short[0].toLowerCase()].includes(key));
        let index = entry.tileIndex;
        // The revised raster reorders the three sensorized devices. Prefer
        // an unambiguous device name over a legacy position when available.
        if (row === 1) {
          const name = entry.src.split('/').at(-1);
          if (/wearable-(camera|vision)/i.test(name)) index = 0;
          if (/handheld-(gripper|tool)/i.test(name)) index = 1;
          if (/hand-interface|tactile-glove/i.test(name)) index = 2;
        }
        if (sources[row]?.examples[index]) catalogue.set(row + '/' + index, entry);
      }
      decorate();
      onChange();
    };
  }

  function lookup(i,j) {
    const clip = catalogue.get(i + '/' + j);
    return clip && !failed.has(clip.src) ? clip : null;
  }

  function tileLabel(clip) {
    const prefix = clip.match === 'topic'
      ? (language === 'zh' ? '同主题视频：' : 'Topic clip: ')
      : (language === 'zh' ? '视频（论文原图）：' : 'Clip (paper photo): ');
    return prefix + clip.source + ' ↗';
  }

  function addPoster(button, clip) {
    // The SVG sizes the tile and stays visible until the replacement loads.
    const poster = new Image();
    poster.className = 'clip-poster';
    poster.alt = '';
    poster.hidden = true;
    poster.onload = () => { poster.hidden = false; };
    poster.onerror = () => {
      if (!button.isConnected) return;
      stopPreview(button);
      if (panel?.clip === clip) panel.fallback();
      else fail(clip);
    };
    button.querySelector('.crop').after(poster);
    poster.src = clip.poster;
  }

  function decorate() {
    rows?.forEach(({photos}, i) => photos.forEach((button,j) => {
      const clip = lookup(i,j);
      if (!clip) {
        button.querySelector('.clip-badge')?.remove();
        button.querySelector('.clip-poster')?.remove();
        button.removeAttribute('title');
        button.removeAttribute('aria-label');
        return;
      }
      button.title = tileLabel(clip);
      button.setAttribute('aria-label', button.title);
      if (clip.match === 'topic' && !button.querySelector('.clip-poster')) addPoster(button,clip);
      if (!button.querySelector('.clip-badge')) {
        const badge = document.createElement('span');
        badge.className = 'clip-badge';
        badge.setAttribute('aria-hidden','true');
        badge.textContent = '▶';
        button.querySelector('.clip').append(badge);
      }
    }));
  }

  function videoTag(clip, controls) {
    const video = document.createElement('video');
    video.muted = video.defaultMuted = true;
    video.loop = video.playsInline = true;
    video.controls = controls;
    video.preload = 'none';
    if (controls && clip.poster) video.poster = clip.poster;
    return video;
  }

  function release(video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
  }

  function stopPreview(button) {
    const state = playing.get(button);
    if (!state) return;
    playing.delete(button);
    clearTimeout(state.timeout);
    const slot = button.querySelector('.clip');
    slot.classList.remove('playing');
    slot.style.removeProperty('--played');
    release(state.video);
  }

  function stopRow() {
    serial++;
    clearTimeout(probeTimer);
    probe?.abort();
    for (const button of playing.keys()) stopPreview(button);
    current = null;
  }

  function fail(clip) {
    failed.add(clip.src);
    decorate();
  }

  function preview(button,clip,deadline) {
    const slot = button.querySelector('.clip');
    const video = videoTag(clip,false);
    const state = {video};
    const valid = () => playing.get(button) === state;
    const fallback = () => {
      if (!valid()) return;
      stopPreview(button);
      fail(clip);
    };
    playing.set(button,state);
    state.timeout = setTimeout(fallback,Math.max(0,deadline-performance.now()));
    video.onerror = fallback;
    video.onplaying = () => {
      if (!valid()) return;
      clearTimeout(state.timeout);
      slot.classList.add('playing');
    };
    video.ontimeupdate = () => {
      if (valid() && video.duration) slot.style.setProperty('--played',video.currentTime/video.duration);
    };
    slot.append(video);
    video.src = clip.src;
    video.play().catch(fallback);
  }

  async function startRow(i) {
    const list = [];
    rows[i].photos.forEach((button,j) => {
      const clip = lookup(i,j);
      if (clip) list.push({button,clip});
    });
    // Three clips at the publishing limit always fit. For four clips, read
    // missing lengths only for this row, then admit clips within its budget.
    const request = serial;
    const deadline = performance.now() + 1200;
    if (list.length > 3) {
      probe = new AbortController();
      const {signal} = probe;
      probeTimer = setTimeout(() => probe.abort(), 1000);
      await Promise.all(list.map(async ({clip}) => {
        if (clip.bytes) return;
        try {
          const r = await fetch(clip.src,{method:'HEAD',signal});
          if (r.ok) clip.bytes = Number(r.headers.get('content-length'));
        } catch { /* Reserve the full clip limit if this server omits HEAD. */ }
      }));
    }
    if (request !== serial) return;
    clearTimeout(probeTimer);
    let remaining = maxBytes;
    for (const {button,clip} of list) {
      const bytes = clip.bytes || 350 * 1024;
      if (bytes > remaining || bytes > 350 * 1024) continue;
      remaining -= bytes;
      const poster = button.querySelector('.clip-poster');
      if (poster?.hidden) {
        poster.addEventListener('load', () => {
          if (request === serial) preview(button,clip,performance.now() + 1200);
        }, {once:true});
      } else preview(button,clip,deadline);
    }
  }

  function closeDetail() {
    if (!panel) return;
    clearTimeout(panel.timeout);
    const {video} = panel;
    panel = null;
    release(video);
  }

  function openDetail(i, j, slot, attribution, autoplay) {
    closeDetail();
    const clip = lookup(i,j);
    attribution.hidden = !clip;
    if (!clip) return;
    const topic = clip.match === 'topic', zh = language === 'zh';
    const pill = attribution.querySelector('.clip-match');
    pill.dataset.match = clip.match;
    pill.textContent = topic
      ? (zh ? '同主题官方示例' : 'Representative topic clip')
      : (zh ? '论文原图来源' : 'Paper figure source');
    attribution.querySelector('.clip-note').hidden = !topic;
    const link = attribution.querySelector('.clip-credit');
    link.href = clip.pageUrl;
    link.textContent = (zh ? '视频来源：' : 'Clip: ') + clip.source + ' ↗';
    const video = videoTag(clip,true);
    const state = panel = {video, clip, fallback};
    function fallback() {
      if (panel !== state) return;
      closeDetail();
      slot.classList.remove('with-clip');
      attribution.hidden = true;
      fail(clip);
    }
    video.onerror = fallback;
    video.onplay = () => {
      clearTimeout(state.timeout);
      state.timeout = setTimeout(fallback,1200);
    };
    video.onplaying = video.onpause = () => clearTimeout(state.timeout);
    video.src = clip.src;
    slot.classList.add('with-clip');
    slot.append(video);
    if (autoplay) video.play().catch(() => { /* Native controls remain available. */ });
  }

  function update(i, allowed, inView, modalOpen) {
    if (inView) discover();
    if (!allowed || !inView) panel?.video.pause();
    const next = allowed && inView && !modalOpen && i >= 0 && catalogue.size ? i : null;
    if (current === next) return;
    stopRow();
    if (next !== null) {
      current = next;
      startRow(next);
    }
  }

  function bind(nextRows, lang) {
    stopRow();
    closeDetail();
    rows = nextRows;
    language = lang;
    decorate();
  }

  function destroy() {
    stopRow();
    closeDetail();
    loader?.terminate();
  }
  return { bind, update, closeDetail, openDetail, destroy };
}
