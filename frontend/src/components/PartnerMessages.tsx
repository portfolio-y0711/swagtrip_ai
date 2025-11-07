import { useEffect } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'

interface PartnerMessagesProps {
  messages: string[]
  isHighlighted: boolean
}

const PartnerMessages: React.FC<PartnerMessagesProps> = ({ messages, isHighlighted }) => {
  const { emit } = useEventBus()

  const { displayedMessages, isTyping } = useTypingEffect(
    messages,
    () => {
      // 모든 메시지가 완료되었을 때만 메뉴 표시
      console.log('Typing completed. Displayed:', displayedMessages.length + 1, 'Total:', messages.length)
      if (displayedMessages.length + 1 === messages.length && messages.length > 0) {
        console.log('All partner messages completed, triggering menu display')
        setTimeout(() => {
          emit(EventType.PARTNER_RESPONSE_REQUIRED, undefined)
        }, 500)
      }
    }
  )

  // 타이핑 중일 때 자신을 하이라이트
  useEffect(() => {
    if (isTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'partner-messages' })
    }
  }, [isTyping, emit])

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>협력사 안내 멘트</h3>
      <div className="message-list">
        {displayedMessages.map((msg, index) => (
          <div key={index} className="message">
            {msg}
            {isTyping && index === displayedMessages.length - 1 && (
              <span className="typing-indicator">...</span>
            )}
          </div>
        ))}
        {messages.length === 0 && (
          <div className="message placeholder">협력사 응답 대기 중...</div>
        )}
      </div>
    </div>
  )
}

export default PartnerMessages
