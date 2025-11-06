import { useRef, useEffect } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'

interface CustomerMessagesProps {
  messages: string[]
  isHighlighted: boolean
}

const CustomerMessages: React.FC<CustomerMessagesProps> = ({ messages, isHighlighted }) => {
  const messagesRef = useRef<HTMLDivElement>(null)
  const { emit } = useEventBus()

  const { displayedMessages, isTyping } = useTypingEffect(
    messages,
    () => {
      // 타이핑 완료 후 고객 메뉴 하이라이트
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-menu' })
    }
  )

  // 타이핑 중일 때 자신을 하이라이트
  useEffect(() => {
    if (isTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-messages' })
    }
  }, [isTyping, emit])

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [displayedMessages])

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>고객 안내 멘트</h3>
      <div className="message-list" ref={messagesRef}>
        {displayedMessages.map((msg, index) => (
          <div key={index} className={`message ${index === displayedMessages.length - 1 ? 'latest' : ''}`}>
            {msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CustomerMessages
