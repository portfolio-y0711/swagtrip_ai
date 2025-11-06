import { useState, useEffect } from 'react'
import { Menu, MenuLevel } from './types'
import { useTypingEffect } from './hooks/useTypingEffect'
import { useHighlight } from './hooks/useHighlight'
import { INITIAL_CUSTOMER_MESSAGES, INITIAL_CUSTOMER_MENUS, RESERVATION_MENUS, PARTNER_MENUS, MENU_LEVELS } from './utils/constants'
import CustomerMessages from './components/CustomerMessages'
import CustomerMenu from './components/CustomerMenu'
import NOLSystem from './components/NOLSystem'
import PartnerMessages from './components/PartnerMessages'
import PartnerMenu from './components/PartnerMenu'
import './App.css'

function App(): JSX.Element {
  const [customerMessages, setCustomerMessages] = useState<string[]>(INITIAL_CUSTOMER_MESSAGES)
  const [customerMenus, setCustomerMenus] = useState<Menu[]>(INITIAL_CUSTOMER_MENUS)
  const [partnerMessages, setPartnerMessages] = useState<string[]>([])
  const [partnerMenus, setPartnerMenus] = useState<Menu[]>([])
  const [nolMessages, setNolMessages] = useState<string[]>([])
  const [currentLevel, setCurrentLevel] = useState<MenuLevel>(MENU_LEVELS.MAIN)
  const [breadcrumb, setBreadcrumb] = useState<string[]>(['메인 메뉴'])
  const [reservationNumber, setReservationNumber] = useState<string>('15771577')
  const [changeRequest, setChangeRequest] = useState<string>('오늘 밤 제주도 펜션 예약했는데 비행기가 지연되어 체크인 시간을 밤 10시로 변경할 수 있나요')

  const { highlightPanel, highlight } = useHighlight('customer-menu')
  
  const { displayedMessages: displayedCustomerMessages, isTyping: isCustomerTyping } = useTypingEffect(
    customerMessages, 
    () => highlight('customer-menu')
  )

  const { displayedMessages: displayedNolMessages, isTyping: isNolTyping } = useTypingEffect(
    nolMessages,
    () => {
      if (displayedNolMessages.length + 1 === nolMessages.length) {
        setTimeout(() => {
          setPartnerMessages([
            "고객 변경 요청이 접수되었습니다.",
            `예약번호: ${reservationNumber}`,
            `변경 내용: ${changeRequest}`,
            "위 변경 요청을 수락하시겠습니까?"
          ])
        }, 500)
      }
    }
  )

  const { displayedMessages: displayedPartnerMessages, isTyping: isPartnerTyping } = useTypingEffect(
    partnerMessages,
    () => {
      if (displayedPartnerMessages.length + 1 === partnerMessages.length) {
        setTimeout(() => {
          setPartnerMenus(PARTNER_MENUS)
          highlight('partner-menu')
        }, 500)
      }
    }
  )

  useEffect(() => {
    if (isCustomerTyping) highlight('customer-messages')
  }, [isCustomerTyping, highlight])

  useEffect(() => {
    if (isNolTyping) highlight('nol-system')
  }, [isNolTyping, highlight])

  useEffect(() => {
    if (isPartnerTyping) highlight('partner-messages')
  }, [isPartnerTyping, highlight])

  const handleSubmitChange = (): void => {
    setCustomerMessages(prev => [...prev, 
      `예약번호: ${reservationNumber}`,
      `변경 요청: ${changeRequest}`,
      "변경 요청이 접수되었습니다. 잠시만 기다려주세요."
    ])
    
    setNolMessages([
      `예약번호 ${reservationNumber}로 협력사를 찾는 중...`,
      "예약 정보 조회 완료:",
      "협력사명: 제주 바다뷰 펜션",
      "방 종류: 오션뷰 더블룸",
      "예약날짜: 2024-11-05 ~ 2024-11-06",
      "고객명: 윤**"
    ])
  }

  const handleCustomerMenu = (menuNumber: number): void => {
    if (currentLevel === MENU_LEVELS.MAIN) {
      if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "예약 문의를 선택하셨습니다.",
          "원하시는 예약 문의 유형을 선택해주세요.",
          "1. 변경 문의",
          "2. 취소 문의",
          "0. 상위 메뉴"
        ])
        setCustomerMenus(RESERVATION_MENUS)
        setCurrentLevel(MENU_LEVELS.RESERVATION)
        setBreadcrumb(['메인 메뉴', '예약 문의'])
      } else {
        setCustomerMessages(prev => [...prev, "죄송합니다. 해당 메뉴는 아직 구현되지 않았습니다."])
      }
    } else if (currentLevel === MENU_LEVELS.RESERVATION) {
      if (menuNumber === 0) {
        setCustomerMessages(prev => [...prev, 
          "상위 메뉴로 돌아갑니다.",
          "원하시는 서비스를 선택해주세요.",
          "1. 예약 문의",
          "2. 현장 문의", 
          "3. 기타 문의"
        ])
        setCustomerMenus(INITIAL_CUSTOMER_MENUS)
        setCurrentLevel(MENU_LEVELS.MAIN)
        setBreadcrumb(['메인 메뉴'])
      } else if (menuNumber === 2) {
        setCustomerMessages(prev => [...prev, "취소 문의를 선택하셨습니다."])
        setBreadcrumb(['메인 메뉴', '예약 문의', '취소 문의'])
      } else if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "변경 문의를 선택하셨습니다.",
          "예약번호와 변경 요청 내역을 입력해주세요."
        ])
        setBreadcrumb(['메인 메뉴', '예약 문의', '변경 문의'])
        setCurrentLevel(MENU_LEVELS.CHANGE_INPUT)
      }
    }
  }

  return (
    <div className="ars-container">
      <CustomerMessages 
        messages={displayedCustomerMessages}
        isHighlighted={highlightPanel === 'customer-messages'}
      />

      <CustomerMenu 
        menus={customerMenus}
        breadcrumb={breadcrumb}
        currentLevel={currentLevel}
        reservationNumber={reservationNumber}
        changeRequest={changeRequest}
        onMenuClick={handleCustomerMenu}
        onReservationNumberChange={setReservationNumber}
        onChangeRequestChange={setChangeRequest}
        onSubmitChange={handleSubmitChange}
        isHighlighted={highlightPanel === 'customer-menu'}
      />

      <NOLSystem 
        messages={displayedNolMessages}
        isHighlighted={highlightPanel === 'nol-system'}
      />

      <PartnerMessages 
        messages={displayedPartnerMessages}
        isHighlighted={highlightPanel === 'partner-messages'}
      />

      <PartnerMenu 
        menus={partnerMenus}
        isHighlighted={highlightPanel === 'partner-menu'}
      />
    </div>
  )
}

export default App
