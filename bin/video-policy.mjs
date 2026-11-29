// Keep diary video self-hosted, opt-in and accompanied by a dated caption.
export function videoProblems(body, date, assets) {
  const problems = [];
  const opens = [...body.matchAll(/<video\b/gi)];
  const videos = [...body.matchAll(/<video\b([^>]*)>([\s\S]*?)<\/video>/gi)];
  if (opens.length !== videos.length) problems.push('video tag must be closed');
  const localAsset = (url, extensions) => {
    const prefix = `/assets/${date}/`;
    if (!url || !url.startsWith(prefix)) return false;
    const name = url.slice(prefix.length);
    return /^[a-z0-9][a-z0-9._-]*$/i.test(name) && extensions.test(name) && assets.has(name);
  };
  for (const video of videos) {
    const attrs = video[1];
    const poster = attrs.match(/\bposter="([^"]+)"/i)?.[1];
    const sources = [...video[2].matchAll(/<source\b([^>]*)>/gi)];
    if (!/\bcontrols(?:\s|>|$)/i.test(attrs) || /\bautoplay\b/i.test(attrs)) problems.push('video must have controls and no autoplay');
    if (/\bsrc\s*=/i.test(attrs) || [...attrs.matchAll(/\bposter\s*=/gi)].length !== 1) problems.push('video must use a single poster and a source element');
    if (!/\bpreload="none"/i.test(attrs)) problems.push('video must use preload="none"');
    if (!localAsset(poster, /\.(?:png|jpe?g|webp)$/i)) problems.push('video needs a same-day still poster');
    if (sources.length !== 1 || [...(sources[0]?.[1] || '').matchAll(/\bsrc\s*=/gi)].length !== 1 || !localAsset(sources[0]?.[1].match(/\bsrc="([^"]+)"/i)?.[1], /\.(?:mp4|webm)$/i)) problems.push('video needs one same-day MP4 or WebM source');
    const after = body.slice(video.index + video[0].length);
    const caption = after.match(/^\s*\n\s*(\*[^*\n]+\*)/);
    if (!caption || caption[1].slice(1, -1).trim().split(/\s+/).length < 4 || !/\b(?:19|20)\d{2}\b/.test(caption[1])) problems.push('video needs an italic caption with the capture year immediately after it');
  }
  return problems;
}
