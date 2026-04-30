import { Block } from "./Block.types";

export function mergeBlock(firstBlock: Block, secondBlock: Block): Block {
  if (firstBlock.type === 'divider') return mergeWithDividerBlock(firstBlock, secondBlock)
  const firstBlockContent = firstBlock.content
  const mergedText = mergeTexts(firstBlockContent.text, secondBlock.content.text)
  const mergedBlock: Block = {
    ...firstBlock,
    content: {
      ...firstBlockContent,
      text: mergedText
    }
  }

  return mergedBlock
}

function mergeWithDividerBlock(dividerBlock: Block, secondBlock: Block): Block {
  return {
    id: dividerBlock.id,
    type: secondBlock.type,
    content: secondBlock.content
  }
}

function mergeTexts(firstText?: string, secondText?: string): string {
  if (!firstText && !secondText) return ''
  if (firstText && !secondText) return firstText
  if (secondText && !firstText) return secondText
  return `${firstText}${secondText}`
}