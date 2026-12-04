# Checking the LibreBooks database

The repository contains Supabase callers but no deployed schema snapshot. Use the database catalog to check what already exists before adding indexes or changing policies. The JavaScript client uses a public key, so the database must enforce access even for requests sent outside the app.

## Before rollout

- Verify that anonymous callers can read public books and categories. Restrict writes on both tables to the intended administrators. The app's admin ID list controls its routes. It cannot restrict direct calls to Supabase.
- Verify that users can read, insert and delete only their own favorite rows. Test this with two ordinary staging accounts. For inserts, check the new row's owner as well as the role.
- Inspect uniqueness for book slugs, Gutenberg IDs and favorite pairs. Check existing rows for duplicates before planning a constraint change.
- Confirm the category singleton row exists and its ID is 1.

These catalog queries are read-only. They show configuration, not proof that every role behaves correctly.

```sql
select tablename, indexname, indexdef
from pg_indexes
where schemaname = 'public' and tablename in ('book', 'category', 'favorite')
order by tablename, indexname;

select c.relname, c.relrowsecurity
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('book', 'category', 'favorite');

select tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public' and tablename in ('book', 'category', 'favorite');

select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and table_name in ('book', 'category', 'favorite');
```

## Measuring catalog reads

Use representative staging data. Compare shared buffers and elapsed time for the first page, a deep page, a shelf, and a common search. Run plans with the same role and filters as the app. Include the exact count in the measurement because the pagination UI shows a total.

```sql
explain (analyze, buffers)
select id, slug, title, author, cover_url, download_count
from public.book
order by download_count desc nulls last, id asc
limit 12;

explain (analyze, buffers)
select count(*) from public.book
where bookshelves && array['Adventure', 'Category: Adventure']::text[];
```

If the first query sorts many rows, evaluate a B-tree on the two ordering columns with matching directions and null order. If a selective shelf scans most of the table, evaluate a GIN index on the shelf array. For substring title and author searches, measure the actual filter with `pg_trgm` indexes in staging. Short and very common terms can still match much of the catalog. Each extra index adds import and storage cost.

For favorites, check the owner filter first. A unique index on `(user_id, book_id)` can enforce uniqueness and support the ID list. Measure the newest-first list separately before adding an index on `(user_id, created_at desc, book_id)`.

A local embedded PostgreSQL check on 25,000 synthetic rows used the ordering index for the popular IDs, the shelf index for a selective count, and two trigram indexes for a selective title-or-author search. Those were planner checks. The deployed schema, data distribution and policies can produce different plans.

Numbered pages still use offsets and exact totals. Deep pages and common-term searches can remain expensive even when the browser cache is warm. Switching to a cursor and fetching one extra row would remove the exact-count requirement, but it would also change the numbered-page navigation.
