import { defineMonacoSetup } from '@slidev/types'

export default defineMonacoSetup(() => {
  return {
    editorOptions: {
      padding: { top: 0, bottom: 0 },
      glyphMargin: false,
      folding: false,
      lineDecorationsWidth: 0,
      lineNumbers: 'off'
    }
  }
})
