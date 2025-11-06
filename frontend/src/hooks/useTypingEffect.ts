import { useState, useEffect } from 'react'
import { TypingEffectReturn } from '../types'

export const useTypingEffect = (
  messages: string[], 
  onComplete?: () => void
): TypingEffectReturn => {
  const [displayedMessages, setDisplayedMessages] = useState<string[]>([])
  const [isTyping, setIsTyping] = useState<boolean>(false)

  useEffect(() => {
    if (messages.length > displayedMessages.length && !isTyping) {
      setIsTyping(true)
      const newMessage = messages[displayedMessages.length]
      const words = newMessage.split(' ')
      let currentText = ''
      
      words.forEach((word, index) => {
        setTimeout(() => {
          currentText += (index > 0 ? ' ' : '') + word
          setDisplayedMessages(prev => {
            const newMessages = [...prev]
            newMessages[displayedMessages.length] = currentText
            return newMessages
          })
          
          if (index === words.length - 1) {
            setTimeout(() => {
              setIsTyping(false)
              if (onComplete) onComplete()
            }, 100)
          }
        }, index * 150)
      })
    }
  }, [messages, displayedMessages, isTyping, onComplete])

  return { displayedMessages, isTyping, setDisplayedMessages }
}
