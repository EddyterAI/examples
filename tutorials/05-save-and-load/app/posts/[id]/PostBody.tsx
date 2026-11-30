'use client';
import { EditorProvider, ContentPreview } from 'eddyter';

// Shows saved editor HTML to readers, with the editor's styling.
// If authors other than you write this content, sanitize it before rendering.
export default function PostBody({ html }: { html: string }) {
  return (
    <EditorProvider>
      <ContentPreview content={html} />
    </EditorProvider>
  );
}
