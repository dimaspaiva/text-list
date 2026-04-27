import { Block, BlockContent, BlockType, ContentFactory } from "./Block.types";

export function createBlock(type: BlockType, content?: BlockContent): Block {
  const id = crypto.randomUUID();
  const blockContent = contentFactoryByType[type](content)

  return {
    id,
    type,
    content: blockContent,
  }
}

const contentFactoryByType: ContentFactory = {
  blockQuote: createDefaultBlockContent,
  bulletList: createDefaultBlockContent,
  codeBlock: createDefaultBlockContent,
  divider: createDividerBlockContent,
  heading: createHeadingBlockContent,
  orderedList: createDefaultBlockContent,
  paragraph: createDefaultBlockContent,
  todo: createTodoBlockContent
}

function createDividerBlockContent() { return {} }

function createDefaultBlockContent(content?: BlockContent): BlockContent {
  if (!content) return { text: '' }
  return content
}

function createHeadingBlockContent(content?: BlockContent): BlockContent {
  const headingLevel = content?.headingLevel || 1
  const text = content?.text || ''

  return {
    headingLevel,
    text,
  }
}

function createTodoBlockContent(content?: BlockContent): BlockContent {
  const checked = !!content?.checked
  const text = content?.text || ''

  return {
    text,
    checked
  }
}
