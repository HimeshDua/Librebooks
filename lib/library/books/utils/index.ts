export function bookDescriptionMetaData(description: string) {
  const text = description.trim().replace(/\s+/g, ' ');
  const limit = 160;
  if (text.length <= limit) return text;

  const prefix = text.slice(0, limit);
  const lastSpace = prefix.lastIndexOf(' ');
  return prefix.slice(0, lastSpace > 0 ? lastSpace : limit - 1) + '…';
}
