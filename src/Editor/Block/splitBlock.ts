import { Block, BlockContent } from "./Block.types";
import { createBlock } from "./createBlock";

export function splitBlock(block: Block, offset: number): {firstBlock: Block, secondBlock: Block} {
  if (block.type === 'todo') return splitTodoBlock(block, offset)
  if (block.type === 'heading') return splitHeadingBlock(block, offset)
  if (block.type === 'divider') return splitDividerBlock(block)
  return defaultSplit(block, offset)
}

function updateInitialBlock(block: Block, text: string): Block {
  return {
    ...block,
    content: {
      ...block.content,
      text
    }
  }
}

function defaultSplit(block: Block, offset: number): {firstBlock: Block, secondBlock: Block} {
  const [firstChunk, secondChunk] = splitText(offset, block.content.text)
  const secondBlockContent = buildNewContent(block.content, { text: secondChunk })
  const firstBlock = updateInitialBlock(block, firstChunk)
  const secondBlock = createBlock(block.type, secondBlockContent)
  return { firstBlock, secondBlock }
}

function splitTodoBlock(block: Block, offset: number): {firstBlock: Block, secondBlock: Block} {
  const [firstChunk, secondChunk] = splitText(offset, block.content.text)
  const firstTodoBlock = updateInitialBlock(block, firstChunk)
  const secondBlockOverwriteContent = { text: secondChunk, checked: false}
  const secondTodoBlockContent = buildNewContent(block.content, secondBlockOverwriteContent)
  const secondTodoBlock = createBlock(block.type, secondTodoBlockContent)
  return { firstBlock: firstTodoBlock, secondBlock: secondTodoBlock}
}

function splitHeadingBlock(block: Block, offset: number): {firstBlock: Block, secondBlock: Block} {
  const [firstChunk, secondChunk] = splitText(offset, block.content.text)
  const secondBlockContent: BlockContent = { text: secondChunk }
  const secondBlock = createBlock('paragraph', secondBlockContent)
  const firstBlock = updateInitialBlock(block, firstChunk)
  return { firstBlock, secondBlock }
}

function splitDividerBlock(block: Block): {firstBlock: Block, secondBlock: Block} {
  const paragraph = createBlock('paragraph')
  return { firstBlock: block, secondBlock: paragraph}
}

function buildNewContent(actualContent: BlockContent, overWriteContent: BlockContent): BlockContent {
  return {
    ...actualContent,
    ...overWriteContent
  }
}

function splitText(offset: number, text?: string): [string, string] {
  if (!text) return ['', '']
  const firstChunk = text.substring(0, offset) || ''
  const secondChunk = text.substring(offset) || ''

  return [firstChunk, secondChunk]
}
