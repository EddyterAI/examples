import { getPost, updatePost } from '../../../../lib/db';

type Ctx = { params: Promise<{ id: string }> };

// Load: returns the saved HTML for one post.
export async function GET(_req: Request, { params }: Ctx) {
  const post = await getPost((await params).id);
  return post ? Response.json(post) : Response.json({ error: 'Not found' }, { status: 404 });
}

// Save: writes the editor's HTML to the post's content column.
export async function PUT(req: Request, { params }: Ctx) {
  const { content } = await req.json();
  if (typeof content !== 'string') return Response.json({ error: 'content must be a string' }, { status: 400 });
  const post = await updatePost((await params).id, content);
  return post ? Response.json({ ok: true }) : Response.json({ error: 'Not found' }, { status: 404 });
}
