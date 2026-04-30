import { BlockType } from "./Block.types"
import { createBlock } from "./createBlock"
import { mergeBlock } from "./mergeBlock"

const BLOCK_TYPES: BlockType[] = ['blockQuote', 'bulletList', 'codeBlock', 'heading', 'orderedList', 'todo', 'paragraph']

describe('mergeBlock', () => {
  it.each<BlockType>(BLOCK_TYPES)('should merge different block types and keep the first type %s', (firstBlockType) => {
    const firstText = 'Random text'
    const firstBlock = createBlock(firstBlockType, { text: firstText })

    for (const secondBlockType of BLOCK_TYPES) {
      const secondText = 'More Random Text'
      const secondBlock = createBlock(secondBlockType, { text: secondText })
      const output = mergeBlock(firstBlock, secondBlock)

      expect(output.id).toEqual(firstBlock.id)
      expect(output.type).toEqual(firstBlock.type)
      expect(output.content.text).toEqual(`${firstText}${secondText}`)
    }
  })

  it.each<BlockType>(BLOCK_TYPES)('should remove divider type when it is the first and second is %s', (blockType) => {
    const dividerBlock = createBlock('divider')
    const blockText = 'RadomText'
    const secondBlock = createBlock(blockType, { text: blockText })
    const output = mergeBlock(dividerBlock, secondBlock)

    expect(output.id).toEqual(dividerBlock.id)
    expect(output.type).toEqual(blockType)
    expect(output.content.text).toEqual(blockText)
  })

  it('should merge correctly when second block is a divider', () => {
    const firstBlockType = 'paragraph'
    const firstBlockText = 'Random text'
    const firstBlock = createBlock(firstBlockType, { text: firstBlockText})
    const dividerBlock = createBlock('divider')
    const output = mergeBlock(firstBlock, dividerBlock)

    expect(output.id).toEqual(firstBlock.id)
    expect(output.type).toEqual(firstBlock.type)
    expect(output.content.text).toEqual(firstBlockText)
  })

  it('should merge correctly when first block text is empty', () => {
    const firstBlockType = 'paragraph'
    const firstBlockText = 'Random text'
    const firstBlock = createBlock(firstBlockType, { text: firstBlockText})
    const dividerBlock = createBlock('paragraph')
    const output = mergeBlock(firstBlock, dividerBlock)
  
    expect(output.id).toEqual(firstBlock.id)
    expect(output.type).toEqual(firstBlock.type)
    expect(output.content.text).toEqual(firstBlockText)
  })

  it('should merge correctly when second block text is empty', () => {
    const blocksType = 'paragraph'
    const firstBlock = createBlock(blocksType)
    const secondBlockText = 'Random text'
    const dividerBlock = createBlock(blocksType, { text: secondBlockText})
    const output = mergeBlock(firstBlock, dividerBlock)

    expect(output.id).toEqual(firstBlock.id)
    expect(output.type).toEqual(firstBlock.type)
    expect(output.content.text).toEqual(secondBlockText)
  })
})