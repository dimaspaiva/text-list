export type BlockType = 'paragraph' | 'heading' | 'bulletList' | 'orderedList' | 'todo' | 'codeBlock' | 'blockQuote' | 'divider'

export interface BlockContent {
  text?: string
  headingLevel?: number
  checked?: boolean
  language?: string
}

export interface Block {
  id: string
  type: BlockType
  content: BlockContent
}

export type ContentFactory = Record<
  BlockType,
  (content?: BlockContent) => BlockContent
>
