import { listPosts } from '../lib/db';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const posts = await listPosts();
  return (
    <main style={{ maxWidth: 900, margin: '40px auto' }}>
      <h1>Posts</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.id}>
            {p.title} · <a href={`/posts/${p.id}`}>View</a> · <a href={`/posts/${p.id}/edit`}>Edit</a>
          </li>
        ))}
      </ul>
    </main>
  );
}
