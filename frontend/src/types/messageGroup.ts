export interface MessageGroup {
  id: string
  type: 'greeting' | 'menu-options' | 'confirmation' | 'processing' | 'result' | 'request'
  messages: string[]
  timestamp: number
  isComplete: boolean
}

export interface GroupedMessage {
  content: string
  index: number
  isLast: boolean
}

export const MESSAGE_GROUP_PATTERNS = {
  greeting: {
    keywords: ['안녕하세요', '고객센터입니다'],
    maxMessages: 2
  },
  menuOptions: {
    keywords: ['선택해주세요', '1.', '2.', '3.'],
    maxMessages: 5
  },
  confirmation: {
    keywords: ['접수되었습니다', '잠시만 기다려주세요'],
    maxMessages: 3
  },
  processing: {
    keywords: ['찾는 중', '조회 완료', '협력사명'],
    maxMessages: 6
  },
  request: {
    keywords: ['변경 요청', '수락하시겠습니까'],
    maxMessages: 4
  }
} as const
