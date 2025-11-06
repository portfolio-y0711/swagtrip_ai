import { useEffect, useState } from 'react'
import { useTypingEffect } from '../hooks/useTypingEffect'
import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'
import { MessageGrouper } from '../utils/messageGrouper'
import { MessageGroup } from '../types/messageGroup'
import GroupedMessages from './GroupedMessages'
import styled from 'styled-components'

const Container = styled.div<{ isHighlighted: boolean }>`
  border-radius: 12px;
  background: #ffffff;
  border: 2px solid ${props => props.isHighlighted ? '#fd7e14' : '#e1e5e9'};
  box-shadow: ${props => props.isHighlighted 
    ? '0 0 20px rgba(253, 126, 20, 0.3)' 
    : '0 2px 8px rgba(0, 0, 0, 0.1)'};
  transition: all 0.3s ease;
  overflow: hidden;
`

const Header = styled.div<{ isHighlighted: boolean }>`
  background: ${props => props.isHighlighted 
    ? 'linear-gradient(135deg, #fd7e14 0%, #e55353 100%)' 
    : 'linear-gradient(135deg, #6c757d 0%, #495057 100%)'};
  color: white;
  padding: 12px 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '🏢';
    font-size: 18px;
  }
`

const MessageList = styled.div`
  max-height: 300px;
  overflow-y: auto;
  padding: 16px;
`

const PlaceholderContainer = styled.div`
  text-align: center;
  color: #6c757d;
  padding: 40px 20px;
  font-style: italic;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`

const PulsingDot = styled.div`
  width: 8px;
  height: 8px;
  background: #fd7e14;
  border-radius: 50%;
  animation: pulse 1.5s infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.2); }
  }
`

interface PartnerMessagesGroupedProps {
  messages: string[]
  isHighlighted: boolean
}

const PartnerMessagesGrouped: React.FC<PartnerMessagesGroupedProps> = ({ 
  messages, 
  isHighlighted 
}) => {
  const { emit } = useEventBus()
  const [messageGroups, setMessageGroups] = useState<MessageGroup[]>([])
  const [currentTypingGroup, setCurrentTypingGroup] = useState<string>()
  const [currentTypingIndex, setCurrentTypingIndex] = useState<number>()

  const { displayedMessages, isTyping } = useTypingEffect(
    messages,
    () => {
      // 협력사 메시지 완료 후 응답 메뉴 표시
      if (displayedMessages.length === messages.length && messages.length > 0) {
        emit(EventType.PARTNER_RESPONSE_REQUIRED, undefined)
      }
      setCurrentTypingGroup(undefined)
      setCurrentTypingIndex(undefined)
    }
  )

  // 메시지 그룹화
  useEffect(() => {
    const groups = MessageGrouper.groupMessages(displayedMessages)
    setMessageGroups(groups)

    // 현재 타이핑 중인 메시지 추적
    if (isTyping && displayedMessages.length > 0) {
      const lastMessageIndex = displayedMessages.length - 1
      let messageCount = 0
      
      for (const group of groups) {
        if (messageCount + group.messages.length > lastMessageIndex) {
          setCurrentTypingGroup(group.id)
          setCurrentTypingIndex(lastMessageIndex - messageCount)
          break
        }
        messageCount += group.messages.length
      }
    }
  }, [displayedMessages, isTyping])

  // 타이핑 중일 때 자신을 하이라이트
  useEffect(() => {
    if (isTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'partner-messages' })
    }
  }, [isTyping, emit])

  return (
    <Container isHighlighted={isHighlighted}>
      <Header isHighlighted={isHighlighted}>
        협력사 안내 멘트
        {isTyping && (
          <span style={{ fontSize: '12px', opacity: 0.8 }}>
            (응답 중...)
          </span>
        )}
      </Header>
      
      <MessageList>
        {messageGroups.length > 0 ? (
          <GroupedMessages
            groups={messageGroups}
            currentTypingGroup={currentTypingGroup}
            currentTypingIndex={currentTypingIndex}
          />
        ) : (
          <PlaceholderContainer>
            {messages.length === 0 ? (
              <>
                <PulsingDot />
                <div>협력사 응답 대기 중...</div>
              </>
            ) : (
              <div>메시지를 전송하는 중...</div>
            )}
          </PlaceholderContainer>
        )}
      </MessageList>
    </Container>
  )
}

export default PartnerMessagesGrouped
