import {z} from 'zod';
import {type FavoriteBook, favoriteUserIdSchema} from './schemas.ts';

const requestSchema = z.object({
  expectedUserId: favoriteUserIdSchema,
  view: z.enum(['ids', 'books']),
});

type FavoriteReadSession = {
  userId: string;
  read: (view: z.infer<typeof requestSchema>['view'], signal: AbortSignal) =>
    Promise<number[] | FavoriteBook[]>;
};

const headers = {'Cache-Control': 'private, no-store'};

export async function readFavoritesResponse(
  request: Request,
  openSession: () => Promise<FavoriteReadSession | null>
) {
  const input = requestSchema.safeParse({
    expectedUserId: request.headers.get('X-Expected-User-Id'),
    view: new URL(request.url).searchParams.get('view'),
  });
  if (!input.success) {
    return Response.json({error: 'Invalid favorites request.'}, {status: 400, headers});
  }

  try {
    request.signal.throwIfAborted();
    const session = await openSession();
    if (!session) {
      return Response.json({error: 'Sign in to view account favorites.'}, {status: 401, headers});
    }
    if (session.userId !== input.data.expectedUserId) {
      return Response.json({error: 'Your session has changed.'}, {status: 409, headers});
    }

    request.signal.throwIfAborted();
    const data = await session.read(input.data.view, request.signal);
    return Response.json({data}, {headers});
  } catch (error) {
    if (request.signal.aborted) {
      return Response.json({error: 'Favorites request canceled.'}, {status: 408, headers});
    }
    console.error('[GET /api/favorites]', error);
    return Response.json({error: 'Could not load your favorites.'}, {status: 500, headers});
  }
}
