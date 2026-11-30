// "Your database". A JSON file keeps this example runnable with no setup.
// In a real app, replace these two functions with your own database calls
// (Postgres, MySQL, MongoDB, a CMS...). The editor only needs one text column.
import { promises as fs } from 'fs';
import path from 'path';

export type Post = { id: string; title: string; content: string };

const FILE = path.join(process.cwd(), 'data', 'posts.json');

export async function listPosts(): Promise<Post[]> {
  return JSON.parse(await fs.readFile(FILE, 'utf8'));
}

export async function getPost(id: string): Promise<Post | null> {
  return (await listPosts()).find((p) => p.id === id) ?? null;
}

export async function updatePost(id: string, content: string): Promise<Post | null> {
  const posts = await listPosts();
  const post = posts.find((p) => p.id === id);
  if (!post) return null;
  post.content = content;
  await fs.writeFile(FILE, JSON.stringify(posts, null, 2));
  return post;
}
