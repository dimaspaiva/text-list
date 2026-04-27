import { createBlock } from "./Block.model"

describe('Block Model', () => {
  describe('create block', () => {
    describe('Paragraph', () => {
      const testingType = 'paragraph'
      const text= 'Random paragraph'

      it('should create a basic paragraph block', () => {
        const output = createBlock(testingType, { text })

        expect(output.id).toEqual(expect.any(String))
        expect(output.content.text).toEqual(text)
        expect(output.type).toBe(testingType)
      })

      it('should create a block without content', () => {
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toEqual('')
      })
    })

    describe('Heading', () => {
      const testingType = 'heading'
      const text = 'Random Title'

      it('should create a heading block, without heading level', () => {
        const output = createBlock(testingType, { text })

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toEqual(text)
        expect(output.content.headingLevel).toBe(1)
      })

      it.each([1, 2, 3])('should create a heading block, with explicit heading level %s', (headingLevel: number) => {
        const output = createBlock(testingType, { text, headingLevel })

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toEqual(text)
        expect(output.content.headingLevel).toBe(headingLevel)
      })

      it('should create a heading block, without text and heading level', () => {
        const expectedEmptyText = ''
        const expectedDefaultHeader = 1
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toEqual(expectedEmptyText)
        expect(output.content.headingLevel).toBe(expectedDefaultHeader)
      })
    })

    describe('Todo', () => {
      const testingType = 'todo'
      it('should create a Todo block, with checked as false (default)', () => {
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.content.checked).toBe(false)
        expect(output.content.text).toEqual('')
      })

      it('should create a Todo block, with checked true when provided', () => {
        const text = 'Random todo'
        const checked = true
        const output = createBlock(testingType, { text, checked } )

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.checked).toBe(true)
        expect(output.content.text).toEqual(text)
      })
    })

    describe('CodeBlock', () => {
      const testingType = 'codeBlock'

      it('should create a code block, without language', () => {
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toBe('')
        expect(output.content.language).toBeUndefined()
      })

      it('should create a code block, with a provided language', () => {
        const language = 'Typescript'
        const text = 'Random Typescript code'
        const output = createBlock(testingType, { text, language })

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toEqual(text)
        expect(output.content.language).toEqual(language)
      })
    })

    describe('others blocks', () => {
      it('should create a bullet list block', () => {
        const testingType = 'bulletList'
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toBe('')
      })

      it('should create a ordered list block', () => {
        const testingType = 'orderedList'
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toBe('')
      })

      it('should create a divider block', () => {
        const testingType = 'divider'
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toBeUndefined()
      })

      it('should create a quote block', () => {
        const testingType = 'blockQuote'
        const output = createBlock(testingType)

        expect(output.id).toEqual(expect.any(String))
        expect(output.type).toEqual(testingType)
        expect(output.content.text).toBe('')
      })

      it('should create blocks with different ids', () => {
        const testingType = 'paragraph'
        const firstOutput = createBlock(testingType )
        const secondOutput = createBlock(testingType )

        expect(firstOutput.id).not.toEqual(secondOutput.id)
      })
    })
  })
})
