import { useState, useEffect } from 'react'

export const useTypingEffect = (messages, onComplete) => {
  const [displayedMessages, setDisplayedMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)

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
