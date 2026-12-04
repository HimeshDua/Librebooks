function quoteFilterValue(value: string) {
  return `"${value.replace(/["\\]/g, '\\$&')}"`;
}

export function serializeShelfFilter(category: string) {
  const shelves = [category, `Category: ${category}`].map(quoteFilterValue);
  return `{${shelves.join(',')}}`;
}

export function serializeSearchFilter(query: string) {
  // PostgreSQL treats everything after the director as literal text.
  const literalPattern = quoteFilterValue(`***=${query}`);
  return `title.imatch.${literalPattern},author.imatch.${literalPattern}`;
}
