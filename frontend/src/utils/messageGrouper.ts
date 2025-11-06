import { MessageGroup } from '../types/messageGroup'

export class MessageGrouper {
  static groupMessages(messages: string[]): MessageGroup[] {
    if (messages.length === 0) return []
    
    const groups: MessageGroup[] = []
    let currentMessages: string[] = []
    let currentType: MessageGroup['type'] = 'greeting'
    
    messages.forEach((message, index) => {
      const messageType = this.detectGroupType(message)
      
      // 새로운 그룹 시작 또는 첫 메시지
      if (index === 0 || messageType !== currentType || currentMessages.length >= 5) {
        // 이전 그룹 저장
        if (currentMessages.length > 0) {
          groups.push({
            id: `group-${groups.length + 1}`,
            type: currentType,
            messages: [...currentMessages],
            timestamp: Date.now(),
            isComplete: true
          })
        }
        
        // 새 그룹 시작
        currentMessages = [message]
        currentType = messageType
      } else {
        // 현재 그룹에 메시지 추가
        currentMessages.push(message)
      }
    })
    
    // 마지막 그룹 저장
    if (currentMessages.length > 0) {
      groups.push({
        id: `group-${groups.length + 1}`,
        type: currentType,
        messages: [...currentMessages],
        timestamp: Date.now(),
        isComplete: true
      })
    }
    
    return groups
  }

  private static detectGroupType(message: string): MessageGroup['type'] {
    if (message.includes('안녕하세요') || message.includes('고객센터입니다')) {
      return 'greeting'
    }
    
    if (message.includes('선택해주세요') || message.includes('1.') || message.includes('2.')) {
      return 'menu-options'
    }
    
    if (message.includes('접수되었습니다') || message.includes('잠시만 기다려주세요')) {
      return 'confirmation'
    }
    
    if (message.includes('찾는 중') || message.includes('조회 완료') || message.includes('협력사명')) {
      return 'processing'
    }
    
    if (message.includes('변경 요청') || message.includes('수락하시겠습니까')) {
      return 'request'
    }
    
    return 'greeting'
  }
}
