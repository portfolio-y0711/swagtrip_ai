import React from 'react'
import { MessageGroup } from '../types/messageGroup'
import {
  MessageGroupContainer,
  GroupHeader,
  GroupContent,
  MessageItem,
  MessageText,
  GroupMeta,
  TypeBadge,
  MessageCount
} from './styled/MessageGroupStyles'

interface GroupedMessagesProps {
  groups: MessageGroup[]
  currentTypingGroup?: string
  currentTypingIndex?: number
}

const GroupedMessages: React.FC<GroupedMessagesProps> = ({
  groups,
  currentTypingGroup,
  currentTypingIndex
}) => {
  const getGroupTitle = (type: MessageGroup['type']): string => {
    const titles = {
      greeting: '인사말',
      'menu-options': '메뉴 옵션',
      confirmation: '접수 확인',
      processing: '처리 중',
      request: '요청 사항',
      result: '처리 결과'
    }
    return titles[type] || '메시지'
  }

  return (
    <div>
      {groups.map((group) => (
        <MessageGroupContainer
          key={group.id}
          type={group.type}
          isComplete={group.isComplete}
        >
          <GroupHeader type={group.type}>
            {getGroupTitle(group.type)}
          </GroupHeader>
          
          <GroupContent>
            {group.messages.map((message, index) => {
              const isLast = index === group.messages.length - 1
              const isCurrentlyTyping = 
                currentTypingGroup === group.id && 
                currentTypingIndex === index

              return (
                <MessageItem
                  key={`${group.id}-${index}`}
                  isLast={isLast}
                  isTyping={isCurrentlyTyping}
                >
                  <MessageText>{message}</MessageText>
                </MessageItem>
              )
            })}
          </GroupContent>

          <GroupMeta>
            <div>
              <TypeBadge type={group.type}>
                {group.type}
              </TypeBadge>
            </div>
            <MessageCount>
              {group.messages.length}개 메시지
            </MessageCount>
          </GroupMeta>
        </MessageGroupContainer>
      ))}
    </div>
  )
}

export default GroupedMessages
