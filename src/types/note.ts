export type NoteMode = 'none' | 'typed' | 'handwritten'

export type NoteData = {
  mode: NoteMode
  typedText: string
  canvasDataUrl: string | null
}
