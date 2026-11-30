'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { EditorProvider, ConfigurableEditorWithAuth } from 'eddyter';

type Post = { id: string; title: string; content: string };

export default function EditPost() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [content, setContent] = useState('');   // always the latest HTML
  const [status, setStatus] = useState('');

  // Load first: fetch the saved HTML before the editor mounts.
  useEffect(() => {
    setPost(null);
    fetch(`/api/posts/${id}`).then((r) => r.json()).then((p: Post) => {
      setPost(p);
      setContent(p.content);
    });
  }, [id]);

  const save = async () => {
    setStatus('Saving…');
    const res = await fetch(`/api/posts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    setStatus(res.ok ? 'Saved' : 'Save failed');
  };

  // initialContent is read once, when the editor mounts,
  // so render the editor only after the data has arrived.
  if (!post) return <p style={{ margin: 40 }}>Loading…</p>;

  return (
    <main style={{ maxWidth: 900, margin: '40px auto' }}>
      <p><a href="/">← All posts</a> · <a href={`/posts/${post.id}`}>View page</a></p>
      <h1>Edit: {post.title}</h1>
      <EditorProvider>
        <ConfigurableEditorWithAuth
          key={post.id}                     // a new post remounts the editor
          apiKey={process.env.NEXT_PUBLIC_EDITOR_API_KEY!}
          initialContent={post.content}     // load the saved HTML
          onChange={(html) => setContent(html)}
        />
      </EditorProvider>
      <p>
        <button onClick={save}>Save</button> <span>{status}</span>
      </p>
    </main>
  );
}
