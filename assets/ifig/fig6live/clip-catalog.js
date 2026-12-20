// Optional local asset index. The figure can render all 13 stills before
// this single-use worker has discovered or validated any of the clips.
const directory = new URL('./clips/', self.location.href);
function asset(raw, extension) {
  if (typeof raw !== 'string' || !extension.test(raw)) return null;
  // The publisher can emit either a filename or a site-relative asset path.
  const url = new URL(raw.split('/').at(-1), directory);
  return url.href.startsWith(directory.href) ? url.href : null;
}

function normalize(record) {
  if (!record?.source || typeof record.source !== 'string') return null;
  const src = asset(record.src, /\.(mp4|webm)$/i);
  if (!src || !/^https?:\/\//i.test(record.pageUrl)) return null;
  const poster = asset(record.poster, /\.(jpe?g|webp|png)$/i);
  const match = record.match;
  if (match !== 'exact' && !(match === 'topic' && poster)) return null;
  const bytes = Number(record.bytes || record.sizeBytes);
  if (bytes > 350 * 1024) return null;
  return { row:record.row, tileIndex:Number(record.tileIndex), src, poster, match,
    source:record.source, pageUrl:record.pageUrl, bytes:bytes > 0 ? bytes : 0 };
}

async function read() {
  // Support the index alongside the videos and the module-level variant.
  for (const base of [directory, self.location.href]) {
    try {
      const response = await fetch(new URL('clips.json', base), {mode:'same-origin'});
      if (!response.ok) continue;
      const data = await response.json();
      const list = Array.isArray(data) ? data : data?.clips;
      if (Array.isArray(list)) return list.map(normalize).filter(Boolean);
    } catch { /* No manifest is a supported still-only installation. */ }
  }
  return [];
}

read().then(clips => {
  self.postMessage(clips);
  self.close();
});
