# Text Editor

A block-based text editor inspired by Notion, built from scratch with React and TypeScript — no editor libraries.

## Goal

Build a deep understanding of how block editors work by implementing all editing primitives by hand: block state management, `contenteditable` input handling, cursor control, inline formatting via the Selection API, and slash command parsing. No Tiptap, ProseMirror, Slate, or Lexical.

## Features

- **Block-based editing** — content is a list of blocks; each block is an independent `contenteditable` element
- **Block types** — paragraph, headings (H1–H3), bullet list, numbered list, to-do (checkbox), code block, blockquote, divider
- **Slash commands** — type `/` to open a block picker and convert the current block
- **Markdown shortcuts** — type `# ` for H1, `- ` for bullet list, `> ` for blockquote, etc.
- **Rich text formatting** — bold, italic, underline, strikethrough, inline code via a floating toolbar on selection
- **Keyboard navigation** — `Enter` splits a block, `Backspace` at the start merges with the block above, `Tab` / `Shift+Tab` indent lists

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| UI framework | React 19 | Component model, hooks for block state |
| Language | TypeScript | Typed block model, safer DOM manipulation |
| Build tool | Vite | Fast dev server, ESM-first |
| Styling | Plain CSS | Full control, no framework overhead |
| Testing | Vitest + Testing Library | Fast, Vite-native test runner |
| Editor engine | **None** | Built from scratch using `contenteditable` + Selection API |

## Core Concepts

### Block model

The editor state is an array of blocks. Each block has an `id`, a `type`, and its `content` as an HTML string (preserving inline marks like `<strong>`, `<em>`).

```ts
interface Block {
  id: string
  type: BlockType
  content: string
  checked?: boolean   // only for 'todo' blocks
}
```

### Input handling

Each block renders as a `contenteditable` div. Keyboard events are intercepted to implement editor behaviour:

- `Enter` — split the current block at the cursor, create a new paragraph below
- `Backspace` at position 0 — merge current block content into the block above and remove the current block
- `/` at position 0 — open the slash command menu
- Markdown shortcuts — detected on `Space` keydown, transform the block type if the text matches a pattern

### Inline formatting

Implemented using `document.execCommand` (for `bold`, `italic`, `underline`) and the Selection API for everything else. The floating toolbar reads the current selection to show active states.

## Project Structure

```
src/
├── editor/
│   ├── Editor.tsx           # Block array state, add/remove/update/split/merge
│   ├── Block.tsx            # Individual contenteditable block
│   ├── editor.css           # Block-level and inline formatting styles
│   └── blockModel.ts        # Block type definitions and factory functions
│
├── components/
│   ├── FormatToolbar/       # Floating toolbar shown on text selection
│   └── SlashMenu/           # Slash command dropdown + command list
│
└── hooks/
    ├── useSlashCommand.ts   # Detects "/" trigger, filters commands, handles selection
    └── useFormatToolbar.ts  # Tracks selection state, computes toolbar position
```

## Getting Started

```bash
npm install
npm run dev
```

```bash
npm test
```
