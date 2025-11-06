export interface Menu {
  number: number
  text: string
  disabled: boolean
}

export type MenuLevel = 'main' | 'reservation' | 'change-input'

export interface TypingEffectReturn {
  displayedMessages: string[]
  isTyping: boolean
  setDisplayedMessages: React.Dispatch<React.SetStateAction<string[]>>
}

export interface HighlightReturn {
  highlightPanel: string
  highlight: (panelName: string) => void
  clearHighlight: () => void
}
