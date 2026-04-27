# TODO

> Tasks are ordered by dependency. Complete each epic before starting the next.
> `[ ]` = to do · `[x]` = done · `[-]` = skipped / out of scope

---

## Epic 1 — Project Setup

Goal: a working React + TypeScript + Vite app that compiles and serves.

- [x] Initialise git repository
- [x] Create `package.json` with ESM (`"type": "module"`)
- [x] Install React 19 + ReactDOM
- [x] Install Vite + `@vitejs/plugin-react`
- [x] Install TypeScript + `@types/react` + `@types/react-dom`
- [x] Create `vite.config.ts`
- [x] Create `tsconfig.json` + `tsconfig.node.json`
- [x] Create `index.html` entry point
- [x] Create `src/main.tsx` + `src/App.tsx` placeholders
- [x] Add `.gitignore` build and log entries
- [x] Verify `npm run dev` serves the page with no console errors

---

## Epic 2 — Testing Infrastructure

Goal: a test command that runs and passes before any real features exist.

- [x] Install Vitest + jsdom
- [x] Install `@testing-library/react` + `@testing-library/jest-dom` + `@testing-library/user-event`
- [x] Configure `test` block in `vite.config.ts` (environment: jsdom, globals: true)
- [x] Create `src/test/setup.ts` importing `@testing-library/jest-dom`
- [x] Add `"test"` script to `package.json`
- [x] Verify `npm test` runs and passes

---

## Epic 3 — Block Data Model

Goal: define the shape of editor state and the functions that operate on it — no UI yet.

- [ ] Create `src/editor/blockModel.ts`
  - [x] Define `BlockType` union: `'paragraph' | 'heading1' | 'heading2' | 'heading3' | 'bulletList' | 'orderedList' | 'todo' | 'codeBlock' | 'blockquote' | 'divider'`
  - [x] Define `Block` interface: `{ id, type, content, checked? }`
  - [x] Write `createBlock(type, content?)` factory — generates a unique `id` via `crypto.randomUUID()`
  - [ ] Write `splitBlock(block, offset)` — splits `content` at cursor offset, returns two blocks
  - [ ] Write `mergeBlocks(upper, lower)` — concatenates content, keeps `upper.id`
- [ ] Write unit tests for all model functions
  - [x] `createBlock` returns a block with correct type and a unique id
  - [ ] `splitBlock` splits content at the correct character position
  - [ ] `mergeBlocks` concatenates content and discards the lower block's id

---

## Epic 4 — Base Editor & Single Block

Goal: a single editable block renders and accepts keyboard input.

- [ ] Create `src/editor/editor.css` — base reset, block spacing, `contenteditable` outline removal
- [ ] Create `src/editor/Block.tsx`
  - [ ] Render a `contenteditable` div for text blocks
  - [ ] Render a static `<hr>` for `divider` blocks
  - [ ] Render a `<input type="checkbox">` + contenteditable for `todo` blocks
  - [ ] Accept `onContentChange(id, html)` prop — fires on `onInput`
  - [ ] Accept `onKeyDown(id, e)` prop — fires on `keydown`, used by Editor to intercept keys
  - [ ] `autoFocus` the block when `focused` prop is true (use `useEffect` + `ref.current.focus()`)
- [ ] Create `src/editor/Editor.tsx`
  - [ ] State: `blocks: Block[]`, initialised with one empty paragraph
  - [ ] State: `focusedId: string` — tracks which block has focus
  - [ ] Render a list of `<Block>` components
  - [ ] Handle `onContentChange` — update the matching block's `content` in state
- [ ] Mount `<Editor />` in `App.tsx`
- [ ] Write test: editor renders one block; typing updates its content

---

## Epic 5 — Keyboard Behaviour

Goal: Enter, Backspace, and arrow keys behave like a real block editor.

- [ ] Handle `Enter` in `Editor.tsx`
  - [ ] Call `splitBlock` at current cursor offset
  - [ ] Insert the new block after the current one in the array
  - [ ] Move focus to the new block
  - [ ] If current block is a `divider`, just insert a paragraph below (no split needed)
- [ ] Handle `Backspace` at position 0 in `Editor.tsx`
  - [ ] If the block is the first block, do nothing
  - [ ] Call `mergeBlocks` with the block above and the current block
  - [ ] Remove the current block from the array
  - [ ] Move focus to the end of the merged block
- [ ] Handle `ArrowUp` / `ArrowDown` at the first/last line of a block
  - [ ] Move focus to the block above or below
- [ ] Write tests
  - [ ] `Enter` mid-content splits the block and creates a new one below
  - [ ] `Backspace` at position 0 merges with the block above
  - [ ] `Backspace` in the first block does nothing

---

## Epic 6 — Markdown Shortcuts

Goal: typing Markdown-style prefixes and pressing Space transforms the block type automatically.

- [ ] In `Block.tsx`, intercept `Space` keydown
  - [ ] Read the text content of the block before the space
  - [ ] Match against patterns:
    - [ ] `#` → `heading1`
    - [ ] `##` → `heading2`
    - [ ] `###` → `heading3`
    - [ ] `-` or `*` → `bulletList`
    - [ ] `1.` → `orderedList`
    - [ ] `>` → `blockquote`
    - [ ] ` ``` ` → `codeBlock`
    - [ ] `---` → `divider`
  - [ ] If a pattern matches: call `onTypeChange(id, newType)`, clear the trigger text, prevent the space from being inserted
- [ ] Add `onTypeChange(id, type)` handler in `Editor.tsx` — updates the block's type in state
- [ ] Write tests for each shortcut pattern

---

## Epic 7 — Floating Format Toolbar

Goal: selecting text reveals a toolbar to apply inline formatting via `document.execCommand`.

- [ ] Create `src/hooks/useFormatToolbar.ts`
  - [ ] Listen to `selectionchange` on `document`
  - [ ] Return `{ visible, position, activeFormats }` — `position` is the bounding rect of the selection, `activeFormats` is derived from `document.queryCommandState`
- [ ] Create `src/components/FormatToolbar/FormatToolbar.tsx`
  - [ ] Render as a fixed-position overlay using `position` from the hook
  - [ ] Buttons: Bold (`execCommand('bold')`), Italic, Underline, Strikethrough, Inline Code
  - [ ] Inline Code applies a `<code>` tag via `surroundContents` on the current `Range`
  - [ ] Each button shows an active state when `activeFormats` includes it
- [ ] Create `src/components/FormatToolbar/FormatToolbar.css` — dark pill shape, fade-in transition
- [ ] Mount `<FormatToolbar />` in `Editor.tsx`
- [ ] Write test: select text, toolbar becomes visible; click Bold, selection is wrapped in `<strong>`
- [ ] Verify toolbar hides when selection collapses

---

## Epic 8 — Slash Command Menu

Goal: typing `/` opens a command picker; selecting a command converts the current block.

- [ ] Create `src/components/SlashMenu/slashCommands.ts`
  - [ ] Define shape: `{ title, description, keywords: string[], type: BlockType }`
  - [ ] Add all 10 commands (Text, H1–H3, Bullet, Numbered, To-do, Code, Quote, Divider)
- [ ] Create `src/hooks/useSlashCommand.ts`
  - [ ] On each `onInput` event, check if block content starts with `/`
  - [ ] Extract the query string (text after `/`)
  - [ ] Filter `slashCommands` by title and keywords
  - [ ] Return `{ open, query, items, selectedIndex, select, close }`
- [ ] Create `src/components/SlashMenu/SlashMenu.tsx`
  - [ ] Render filtered command items in a floating list
  - [ ] Highlight `selectedIndex`
  - [ ] Forward `ArrowUp` / `ArrowDown` to change `selectedIndex`
  - [ ] `Enter` calls `select(item)` — updates block type, clears the `/query` text, closes menu
  - [ ] `Escape` calls `close()` without transforming the block
- [ ] Create `src/components/SlashMenu/SlashMenu.css` — white card, shadow, keyboard-highlight row
- [ ] Wire `useSlashCommand` into `Block.tsx`, pass `open` and `items` to `<SlashMenu />`
- [ ] Write tests
  - [ ] Type `/` → menu opens
  - [ ] Type `/hea` → only heading commands shown
  - [ ] Press `Enter` → block type changes, `/hea` text is removed
  - [ ] Press `Escape` → menu closes, block is unchanged

---

## Epic 9 — Block Type Styles

Goal: every block type is visually distinct and matches Notion's aesthetic.

- [ ] Add CSS in `editor.css` for each block type:
  - [ ] `heading1` — 2rem, bold
  - [ ] `heading2` — 1.5rem, semi-bold
  - [ ] `heading3` — 1.25rem, semi-bold
  - [ ] `blockquote` — left border, muted text colour
  - [ ] `bulletList` — list-style disc, padding-left
  - [ ] `orderedList` — list-style decimal, padding-left
  - [ ] `todo` — flex row, checkbox + content, strikethrough when checked
  - [ ] `codeBlock` — dark background, monospace font, no spell-check
  - [ ] `divider` — thin horizontal line, no focus outline
- [ ] Add placeholder text for empty blocks (`::before` with `attr(data-placeholder)`)
- [ ] Verify each block type renders correctly in the browser

---

## Epic 10 — Page Shell & Polish

Goal: the app looks and feels like Notion, not a raw `contenteditable` demo.

- [ ] Add page title `<input>` above the editor — large font, no border, no outline
- [ ] Update `document.title` when the page title changes
- [ ] Add Inter font via Google Fonts `<link>` in `index.html`
- [ ] Constrain editor width to `max-width: 48rem`, centered, generous padding
- [ ] Responsive — reduce padding on screens narrower than 640px
- [ ] Prevent `contenteditable` spell-check on `codeBlock` blocks (`spellCheck={false}`)
- [ ] Audit and remove all `console.log` calls
- [ ] Final manual walkthrough: all block types, all keyboard shortcuts, toolbar, slash menu

---

## Backlog (post-MVP)

- [ ] Persist content to `localStorage` so it survives page refresh
- [ ] Export content as Markdown
- [ ] Undo / redo stack (store snapshots of block array)
- [ ] Drag-and-drop block reordering
- [ ] Nested blocks / indentation
- [ ] Image block (paste or file upload)
- [ ] Link formatting — detect URLs, wrap in `<a>`, show edit popover
