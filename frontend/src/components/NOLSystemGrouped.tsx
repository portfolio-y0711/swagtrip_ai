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
  border: 2px solid ${props => props.isHighlighted ? '#28a745' : '#e1e5e9'};
  box-shadow: ${props => props.isHighlighted 
    ? '0 0 20px rgba(40, 167, 69, 0.3)' 
    : '0 2px 8px rgba(0, 0, 0, 0.1)'};
  transition: all 0.3s ease;
  overflow: hidden;
`

const Header = styled.div<{ isHighlighted: boolean }>`
  background: ${props => props.isHighlighted 
    ? 'linear-gradient(135deg, #28a745 0%, #20c997 100%)' 
    : 'linear-gradient(135deg, #6c757d 0%, #495057 100%)'};
  color: white;
  padding: 12px 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '⚙️';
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

const LoadingSpinner = styled.div`
  width: 24px;
  height: 24px;
  border: 3px solid #e1e5e9;
  border-top: 3px solid #28a745;
  border-radius: 50%;
  animation: spin 1s linear infinite;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`

interface NOLSystemGroupedProps {
  messages: string[]
  isHighlighted: boolean
}

const NOLSystemGrouped: React.FC<NOLSystemGroupedProps> = ({ 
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
      // NOL 처리 완료 후 협력사 요청 시작
      if (displayedMessages.length === messages.length && messages.length > 0) {
        emit(EventType.NOL_PROCESSING_COMPLETE, { partnerInfo: {} })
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
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'nol-system' })
    }
  }, [isTyping, emit])

  return (
    <Container isHighlighted={isHighlighted}>
      <Header isHighlighted={isHighlighted}>
        NOL 시스템
        {isTyping && (
          <span style={{ fontSize: '12px', opacity: 0.8 }}>
            (처리 중...)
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
                <LoadingSpinner />
                <div>NOL 시스템 대기 중...</div>
              </>
            ) : (
              <div>메시지를 처리하는 중...</div>
            )}
          </PlaceholderContainer>
        )}
      </MessageList>
    </Container>
  )
}

export default NOLSystemGrouped
