import { BlockType } from "./Block.types"
import { createBlock } from "./createBlock"
import { splitBlock } from "./splitBlock"

const EMPTY_STRING = ''

describe('splitBlock', () => {
  it.each<BlockType>(['paragraph', 'todo', 'codeBlock', 'bulletList', 'orderedList', 'blockQuote'])('should split a content by it offset in two blocks with same characteristic for %s', (blockType: BlockType) => {
    const textContent = 'Random Text example'
    const blockOffset = 10
    const blockOutput = createBlock(blockType, { text: textContent })
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(blockType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(blockType)
    expect(output.firstBlock.content.text).toEqual(textContent.substring(0, blockOffset))
    expect(output.secondBlock.content.text).toEqual(textContent.substring(blockOffset))
  })

  it('should split normally a paragraph when offset is 0', () => {
    const blockType: BlockType = 'paragraph'
    const textContent = 'Random Paragraph'
    const blockOffset = 0
    const blockOutput = createBlock(blockType, { text: textContent })
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(blockType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(blockType)
    expect(output.firstBlock.content.text).toEqual(textContent.substring(0, blockOffset))
    expect(output.secondBlock.content.text).toEqual(textContent.substring(blockOffset))
  })

  it('should split normally a paragraph when offset is the length of text', () => {
    const blockType: BlockType = 'paragraph'
    const textContent = 'Random Paragraph'
    const blockOffset = textContent.length
    const blockOutput = createBlock(blockType, { text: textContent })
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(blockType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(blockType)
    expect(output.firstBlock.content.text).toEqual(textContent.substring(0, blockOffset))
    expect(output.secondBlock.content.text).toEqual(textContent.substring(blockOffset))
  })

  it('should split normally a paragraph when offset is bigger than text', () => {
    const blockType: BlockType = 'paragraph'
    const textContent = ''
    const blockOffset = 10
    const blockOutput = createBlock(blockType, { text: textContent })
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(blockType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(blockType)
    expect(output.firstBlock.content.text).toEqual(textContent.substring(0, blockOffset))
    expect(output.secondBlock.content.text).toEqual(textContent.substring(blockOffset))
  })

  it('should create a paragraph block when splitting a heading block', () => {
    const expectedType = 'paragraph'
    const textContent = 'Random title'
    const endOfLineOffset = textContent.length
    const initialType = 'heading'
    const blockOutput = createBlock(initialType, { text: textContent })
    const output = splitBlock(blockOutput, endOfLineOffset)

    expect(output.firstBlock.type).toEqual(initialType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(expectedType)
    expect(output.secondBlock.content.text).toEqual(EMPTY_STRING)
    expect(output.secondBlock.content.headingLevel).toBeUndefined()
  })


  it('should create a todo block with checked false when splitting a todo block with checked true', () => {
    const blockType = 'todo'
    const textContent = 'Random Todo'
    const blockOffset = 5
    const blockOutput = createBlock(blockType, { text: textContent, checked: true })
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(blockType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(blockType)
    expect(output.firstBlock.content.checked).toBe(true)
    expect(output.secondBlock.content.checked).toBe(false)
  })

  it('should create a paragraph block when splitting a divider', () => {
    const expectedType = 'paragraph'
    const initialType = 'divider'
    const blockOffset = 0
    const blockOutput = createBlock(initialType)
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(initialType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(expectedType)
    expect(output.secondBlock.content.text).toEqual(EMPTY_STRING)
  })

  it('should create a code block with same language', () => {
    const initialType = 'codeBlock'
    const textContent = 'Random coding in typescript'
    const codeBlockContent = { language: 'Typescript', text: textContent }
    const blockOffset = 10
    const blockOutput = createBlock(initialType, codeBlockContent)
    const output = splitBlock(blockOutput, blockOffset)

    expect(output.firstBlock.type).toEqual(initialType)
    expect(output.firstBlock.id).toEqual(blockOutput.id)
    expect(output.secondBlock.type).toEqual(initialType)
    expect(output.secondBlock.content.language).toEqual(codeBlockContent.language)
    expect(output.firstBlock.content.text).toEqual(textContent.substring(0, blockOffset))
    expect(output.secondBlock.content.text).toEqual(textContent.substring(blockOffset))
  })
})
