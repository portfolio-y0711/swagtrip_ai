import { useState } from 'react'
import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'
import { Menu } from '../types'

interface PartnerMenuProps {
  menus: Menu[]
  isHighlighted: boolean
}

const PartnerMenu: React.FC<PartnerMenuProps> = ({ menus, isHighlighted }) => {
  const { emit } = useEventBus()
  const [processing, setProcessing] = useState(false)
  const [decision, setDecision] = useState<'accept' | 'reject' | null>(null)

  const handleDecision = (menuNumber: number) => {
    if (processing) return

    setProcessing(true)
    const decisionType = menuNumber === 1 ? 'accept' : 'reject'
    setDecision(decisionType)

    // 결정 이벤트 발생
    emit(EventType.PARTNER_DECISION_MADE, { decision: decisionType })

    // 처리 완료 시뮬레이션
    setTimeout(() => {
      setProcessing(false)
      // 결과 메시지 표시 후 초기화
      setTimeout(() => {
        setDecision(null)
      }, 2000)
    }, 1500)
  }

  if (decision) {
    return (
      <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
        <h3>협력사 메뉴</h3>
        <div className="decision-result">
          {processing ? (
            <div className="processing">
              <span className="spinner">⏳</span>
              처리 중...
            </div>
          ) : (
            <div className={`result ${decision}`}>
              {decision === 'accept' ? '✅ 요청이 승인되었습니다.' : '❌ 요청이 거부되었습니다.'}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>협력사 메뉴</h3>
      <div className="menu-list">
        {menus.length > 0 ? (
          menus.map((menu) => (
            <button 
              key={menu.number} 
              className={`menu-button ${menu.disabled || processing ? 'disabled' : ''}`}
              onClick={() => handleDecision(menu.number)}
              disabled={menu.disabled || processing}
            >
              {menu.number}. {menu.text}
            </button>
          ))
        ) : (
          <div className="message placeholder">협력사 메뉴 대기 중...</div>
        )}
      </div>
    </div>
  )
}

export default PartnerMenu
