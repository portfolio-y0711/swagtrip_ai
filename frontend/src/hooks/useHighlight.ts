import { useState } from 'react'
import { HighlightReturn } from '../types'

export const useHighlight = (initialPanel: string = ''): HighlightReturn => {
  const [highlightPanel, setHighlightPanel] = useState<string>(initialPanel)

  const highlight = (panelName: string): void => {
    setHighlightPanel(panelName)
  }

  const clearHighlight = (): void => {
    setHighlightPanel('')
  }

  return { highlightPanel, highlight, clearHighlight }
}
