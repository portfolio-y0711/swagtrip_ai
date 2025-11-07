import { useEffect, useState } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'
import { eventBus } from '../events/eventEmitter'

interface NOLSystemProps {
  messages: string[]
  isHighlighted: boolean
}

const NOLSystem: React.FC<NOLSystemProps> = ({ messages, isHighlighted }) => {
  const { emit } = useEventBus()
  const [apiSummary, setApiSummary] = useState<string>('')

  const { displayedMessages, isTyping } = useTypingEffect(
    messages,
    () => {
      // NOL 처리 완료 후 협력사 요청 시작
      if (displayedMessages.length === messages.length && messages.length > 0) {
        emit(EventType.NOL_PROCESSING_COMPLETE, { partnerInfo: {} })
      }
    }
  )

  // API 응답 수신 처리
  useEffect(() => {
    const unsubscribeApiSummary = eventBus.on(EventType.NOL_SUMMARY_RECEIVED, ({ summary }: { summary: string }) => {
      setApiSummary(summary)
    })
    
    const unsubscribeNolStart = eventBus.on(EventType.NOL_PROCESSING_START, () => {
      setApiSummary('')
    })
    
    return () => {
      unsubscribeApiSummary()
      unsubscribeNolStart()
    }
  }, [])

  // 타이핑 중일 때 자신을 하이라이트
  useEffect(() => {
    if (isTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'nol-system' })
    }
  }, [isTyping, emit])

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>NOL 시스템</h3>
      <div className="message-list">
        {displayedMessages.map((msg, index) => (
          <div key={index} className="message">
            {msg}
            {isTyping && index === displayedMessages.length - 1 && (
              <span className="typing-indicator">...</span>
            )}
          </div>
        ))}
        {apiSummary && (
          <div className="message api-summary">
            <strong>AI 시스템 요약 처리 결과:</strong>
            <div style={{ marginTop: '8px', whiteSpace: 'pre-line' }}>
              {apiSummary}
            </div>
          </div>
        )}
        {messages.length === 0 && !apiSummary && (
          <div className="message placeholder">NOL 시스템 대기 중...</div>
        )}
      </div>
    </div>
  )
}

export default NOLSystem
