export const BOOK_PAGE_SIZE = 100;

export async function* readBookPages<T>(
  readPage: (start: number, end: number) => Promise<{rows: T[]; count?: number | null}>,
  pageSize = BOOK_PAGE_SIZE
) {
  let start = 0;
  let total: number | null = null;

  while (total === null || start < total) {
    const {rows, count} = await readPage(start, start + pageSize - 1);
    if (rows.length === 0) return;

    yield rows;
    start += rows.length;
    total = count ?? total;
  }
}
