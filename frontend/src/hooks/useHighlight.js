import { useState } from 'react'

export const useHighlight = (initialPanel = '') => {
  const [highlightPanel, setHighlightPanel] = useState(initialPanel)

  const highlight = (panelName) => {
    setHighlightPanel(panelName)
  }

  const clearHighlight = () => {
    setHighlightPanel('')
  }

  return { highlightPanel, highlight, clearHighlight }
}
