import { useRef, useEffect } from 'react'

interface CustomerMessagesProps {
  messages: string[]
  isHighlighted: boolean
}

const CustomerMessages: React.FC<CustomerMessagesProps> = ({ messages, isHighlighted }) => {
  const messagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>고객 안내 멘트</h3>
      <div className="message-list" ref={messagesRef}>
        {messages.map((msg, index) => (
          <div key={index} className={`message ${index === messages.length - 1 ? 'latest' : ''}`}>
            {msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CustomerMessages
