import { notFound } from 'next/navigation';
import { getPost } from '../../../lib/db';
import PostBody from './PostBody';

export const dynamic = 'force-dynamic';

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await getPost((await params).id);
  if (!post) notFound();
  return (
    <main style={{ maxWidth: 900, margin: '40px auto' }}>
      <p><a href="/">← All posts</a> · <a href={`/posts/${post.id}/edit`}>Edit</a></p>
      <PostBody html={post.content} />
    </main>
  );
}
