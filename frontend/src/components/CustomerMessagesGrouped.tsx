import { useRef, useEffect, useState } from 'react'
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
  border: 2px solid ${props => props.isHighlighted ? '#007bff' : '#e1e5e9'};
  box-shadow: ${props => props.isHighlighted 
    ? '0 0 20px rgba(0, 123, 255, 0.3)' 
    : '0 2px 8px rgba(0, 0, 0, 0.1)'};
  transition: all 0.3s ease;
  overflow: hidden;
`

const Header = styled.div<{ isHighlighted: boolean }>`
  background: ${props => props.isHighlighted 
    ? 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)' 
    : 'linear-gradient(135deg, #6c757d 0%, #495057 100%)'};
  color: white;
  padding: 12px 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '💬';
    font-size: 18px;
  }
`

const MessageList = styled.div`
  max-height: 400px;
  overflow-y: auto;
  padding: 16px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
`

interface CustomerMessagesGroupedProps {
  messages: string[]
  isHighlighted: boolean
}

const CustomerMessagesGrouped: React.FC<CustomerMessagesGroupedProps> = ({ 
  messages, 
  isHighlighted 
}) => {
  const messagesRef = useRef<HTMLDivElement>(null)
  const { emit } = useEventBus()
  const [messageGroups, setMessageGroups] = useState<MessageGroup[]>([])
  const [currentTypingGroup, setCurrentTypingGroup] = useState<string>()
  const [currentTypingIndex, setCurrentTypingIndex] = useState<number>()

  const { displayedMessages, isTyping } = useTypingEffect(
    messages,
    () => {
      // 타이핑 완료 후 고객 메뉴 하이라이트
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-menu' })
      setCurrentTypingGroup(undefined)
      setCurrentTypingIndex(undefined)
    }
  )

  // 메시지가 변경될 때마다 그룹 재생성
  useEffect(() => {
    const groups = MessageGrouper.groupMessages(displayedMessages)
    setMessageGroups(groups)

    // 현재 타이핑 중인 메시지의 그룹과 인덱스 찾기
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
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-messages' })
    }
  }, [isTyping, emit])

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [displayedMessages])

  return (
    <Container isHighlighted={isHighlighted}>
      <Header isHighlighted={isHighlighted}>
        고객 안내 멘트
        {isTyping && (
          <span style={{ fontSize: '12px', opacity: 0.8 }}>
            (입력 중...)
          </span>
        )}
      </Header>
      
      <MessageList ref={messagesRef}>
        {messageGroups.length > 0 ? (
          <GroupedMessages
            groups={messageGroups}
            currentTypingGroup={currentTypingGroup}
            currentTypingIndex={currentTypingIndex}
          />
        ) : (
          <div style={{ 
            textAlign: 'center', 
            color: '#6c757d', 
            padding: '40px 20px',
            fontStyle: 'italic'
          }}>
            메시지를 기다리는 중...
          </div>
        )}
      </MessageList>
    </Container>
  )
}

export default CustomerMessagesGrouped
