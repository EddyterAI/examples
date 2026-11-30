# Tutorial 5: Save and load content

Code from the Eddyter video tutorial "Save and Load Rich Text Editor Content in React and Next.js" ([YouTube](https://youtu.be/MWRMvjmotro)). It builds on [Tutorial 1](../01-nextjs-quickstart).

A small posts app: edit a post in Eddyter, save its HTML to "your database", load it back into the editor, and show it on a public page.

## Run it

```bash
npm install
cp .env.example .env.local   # paste your Eddyter API key
npm run dev
```

Open http://localhost:3000, click **Edit** on a post, change it and click **Save**. Then open **View page** to see the saved content.

## How it works

1. **`onChange`** (`app/posts/[id]/edit/page.tsx`): the editor calls it with the whole document as one HTML string. The page keeps it in state.
2. **Save**: the Save button sends that HTML to `PUT /api/posts/[id]` (`app/api/posts/[id]/route.ts`), which writes it to the post's `content` field (`lib/db.ts`).
3. **Load**: the edit page fetches the post first, then renders the editor with `initialContent={post.content}`. The editor reads `initialContent` once, when it mounts, so render it after the data arrives, and give it `key={post.id}` so switching posts loads the right content.
4. **Show it**: the public page renders the saved HTML with `ContentPreview` inside `EditorProvider` (`app/posts/[id]/PostBody.tsx`). You can also render the editor itself with `mode="preview"`.

`lib/db.ts` stores posts in `data/posts.json` so the example runs with no setup. Replace it with your own database: any text column works.

## Good habits

- **Debounce saves.** If you autosave, wait for a short pause in typing instead of saving on every keystroke.
- **Keep email HTML separate.** If you use Email mode, `onChange` also passes `meta.mode`. Email HTML is for sending and is not loaded back as `initialContent`.
- **Sanitize public HTML.** If other people write the content you show publicly, sanitize it before rendering, as you would any user HTML.
