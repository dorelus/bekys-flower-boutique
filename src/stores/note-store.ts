import { create } from 'zustand'
import type { NoteMode } from '@/types/note'

type NoteState = {
  mode: NoteMode
  typedText: string
  canvasDataUrl: string | null

  // Actions
  setMode: (mode: NoteMode) => void
  setTypedText: (text: string) => void
  setCanvasDataUrl: (url: string | null) => void
  clearNote: () => void

  // Computed
  hasNote: () => boolean
  getNoteForCart: () => { noteText?: string; noteImageUrl?: string }
}

export const useNoteStore = create<NoteState>((set, get) => ({
  mode: 'none',
  typedText: '',
  canvasDataUrl: null,

  setMode: (mode) => {
    set({ mode })
  },

  setTypedText: (text) => {
    set({ typedText: text })
  },

  setCanvasDataUrl: (url) => {
    set({ canvasDataUrl: url })
  },

  clearNote: () => {
    set({
      mode: 'none',
      typedText: '',
      canvasDataUrl: null,
    })
  },

  hasNote: () => {
    const { mode, typedText, canvasDataUrl } = get()
    if (mode === 'typed' && typedText.trim().length > 0) return true
    if (mode === 'handwritten' && canvasDataUrl) return true
    return false
  },

  getNoteForCart: () => {
    const { mode, typedText, canvasDataUrl } = get()
    const result: { noteText?: string; noteImageUrl?: string } = {}

    if (mode === 'typed' && typedText.trim().length > 0) {
      result.noteText = typedText.trim()
    } else if (mode === 'handwritten' && canvasDataUrl) {
      result.noteImageUrl = canvasDataUrl
    }

    return result
  },
}))
