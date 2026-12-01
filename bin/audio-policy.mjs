// Keep diary audio self-hosted, opt-in and accompanied by a dated caption.
// Mirrors video-policy.mjs: a sound is evidence when it is the point of the
// entry (a fan, a coil whine, a mix), so it gets the same rules as a clip.
export function audioProblems(body, date, assets) {
  const problems = [];
  const opens = [...body.matchAll(/<audio\b/gi)];
  const clips = [...body.matchAll(/<audio\b([^>]*)>([\s\S]*?)<\/audio>/gi)];
  if (opens.length !== clips.length) problems.push('audio tag must be closed');
  const localAsset = (url, extensions) => {
    const prefix = `/assets/${date}/`;
    if (!url || !url.startsWith(prefix)) return false;
    const name = url.slice(prefix.length);
    return /^[a-z0-9][a-z0-9._-]*$/i.test(name) && extensions.test(name) && assets.has(name);
  };
  for (const clip of clips) {
    const attrs = clip[1];
    const sources = [...clip[2].matchAll(/<source\b([^>]*)>/gi)];
    if (!/\bcontrols(?:\s|>|$)/i.test(attrs) || /\bautoplay\b/i.test(attrs)) problems.push('audio must have controls and no autoplay');
    if (/\bsrc\s*=/i.test(attrs)) problems.push('audio must use a source element, not a src attribute');
    if (!/\bpreload="(?:none|metadata)"/i.test(attrs)) problems.push('audio must use preload="none" or preload="metadata"');
    if (sources.length !== 1 || [...(sources[0]?.[1] || '').matchAll(/\bsrc\s*=/gi)].length !== 1 || !localAsset(sources[0]?.[1].match(/\bsrc="([^"]+)"/i)?.[1], /\.(?:mp3|ogg|oga|opus|m4a|wav)$/i)) problems.push('audio needs one same-day MP3, OGG, Opus, M4A or WAV source');
    const after = body.slice(clip.index + clip[0].length);
    const caption = after.match(/^\s*\n\s*(\*[^*\n]+\*)/);
    if (!caption || caption[1].slice(1, -1).trim().split(/\s+/).length < 4 || !/\b(?:19|20)\d{2}\b/.test(caption[1])) problems.push('audio needs an italic caption with the capture year immediately after it');
  }
  return problems;
}
