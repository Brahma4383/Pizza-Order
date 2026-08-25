const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };

// pizza names end up inside <title>, so they need escaping
export function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ENTITIES[character]);
}
