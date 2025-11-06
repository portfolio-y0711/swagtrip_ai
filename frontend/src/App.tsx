import { useEffect } from 'react'
import { useTypingEffect } from './hooks/useTypingEffect'
import { useAppContext } from './hooks/useAppContext'
import { useAppActions } from './hooks/useAppActions'
import { RESERVATION_MENUS, PARTNER_MENUS, MENU_LEVELS, INITIAL_CUSTOMER_MENUS } from './utils/constants'
import CustomerMessages from './components/CustomerMessages'
import CustomerMenu from './components/CustomerMenu'
import NOLSystem from './components/NOLSystem'
import PartnerMessages from './components/PartnerMessages'
import PartnerMenu from './components/PartnerMenu'
import './App.css'

function App(): JSX.Element {
  const { state } = useAppContext()
  const actions = useAppActions()

  const { displayedMessages: displayedCustomerMessages, isTyping: isCustomerTyping } = useTypingEffect(
    state.customerMessages, 
    () => {
      // 고객 메시지 타이핑 완료 후 고객 메뉴 하이라이트
      actions.setHighlightPanel('customer-menu')
    }
  )

  const { displayedMessages: displayedNolMessages, isTyping: isNolTyping } = useTypingEffect(
    state.nolMessages,
    () => {
      if (displayedNolMessages.length + 1 === state.nolMessages.length) {
        setTimeout(() => {
          actions.setPartnerMessages([
            "고객 변경 요청이 접수되었습니다.",
            `예약번호: ${state.reservationNumber}`,
            `변경 내용: ${state.changeRequest}`,
            "위 변경 요청을 수락하시겠습니까?"
          ])
        }, 500)
      }
    }
  )

  const { displayedMessages: displayedPartnerMessages, isTyping: isPartnerTyping } = useTypingEffect(
    state.partnerMessages,
    () => {
      if (displayedPartnerMessages.length + 1 === state.partnerMessages.length) {
        setTimeout(() => {
          actions.setPartnerMenus(PARTNER_MENUS)
          actions.setHighlightPanel('partner-menu')
        }, 500)
      }
    }
  )

  // 타이핑 상태에 따른 하이라이트 제어 (하나의 패널만 하이라이트)
  useEffect(() => {
    if (isCustomerTyping) {
      actions.setHighlightPanel('customer-messages')
    } else if (isNolTyping) {
      actions.setHighlightPanel('nol-system')
    } else if (isPartnerTyping) {
      actions.setHighlightPanel('partner-messages')
    }
    // 타이핑이 끝나면 각 useTypingEffect의 onComplete에서 다음 패널을 하이라이트
  }, [isCustomerTyping, isNolTyping, isPartnerTyping, actions])

  const handleSubmitChange = (): void => {
    actions.setCustomerMessages([...state.customerMessages,
      `예약번호: ${state.reservationNumber}`,
      `변경 요청: ${state.changeRequest}`,
      "변경 요청이 접수되었습니다. 잠시만 기다려주세요."
    ])
    
    actions.setNolMessages([
      `예약번호 ${state.reservationNumber}로 협력사를 찾는 중...`,
      "예약 정보 조회 완료:",
      "협력사명: 제주 바다뷰 펜션",
      "방 종류: 오션뷰 더블룸",
      "예약날짜: 2024-11-05 ~ 2024-11-06",
      "고객명: 윤**"
    ])
  }

  const handleCustomerMenu = (menuNumber: number): void => {
    if (state.currentLevel === MENU_LEVELS.MAIN) {
      if (menuNumber === 1) {
        actions.setCustomerMessages([...state.customerMessages,
          "예약 문의를 선택하셨습니다.",
          "원하시는 예약 문의 유형을 선택해주세요.",
          "1. 변경 문의",
          "2. 취소 문의",
          "0. 상위 메뉴"
        ])
        actions.setCustomerMenus(RESERVATION_MENUS)
        actions.setCurrentLevel(MENU_LEVELS.RESERVATION)
        actions.setBreadcrumb(['메인 메뉴', '예약 문의'])
      } else {
        actions.addCustomerMessage("죄송합니다. 해당 메뉴는 아직 구현되지 않았습니다.")
      }
    } else if (state.currentLevel === MENU_LEVELS.RESERVATION) {
      if (menuNumber === 0) {
        actions.setCustomerMessages([...state.customerMessages,
          "상위 메뉴로 돌아갑니다.",
          "원하시는 서비스를 선택해주세요.",
          "1. 예약 문의",
          "2. 현장 문의", 
          "3. 기타 문의"
        ])
        actions.setCustomerMenus(INITIAL_CUSTOMER_MENUS)
        actions.setCurrentLevel(MENU_LEVELS.MAIN)
        actions.setBreadcrumb(['메인 메뉴'])
      } else if (menuNumber === 2) {
        actions.addCustomerMessage("취소 문의를 선택하셨습니다.")
        actions.setBreadcrumb(['메인 메뉴', '예약 문의', '취소 문의'])
      } else if (menuNumber === 1) {
        actions.setCustomerMessages([...state.customerMessages,
          "변경 문의를 선택하셨습니다.",
          "예약번호와 변경 요청 내역을 입력해주세요."
        ])
        actions.setBreadcrumb(['메인 메뉴', '예약 문의', '변경 문의'])
        actions.setCurrentLevel(MENU_LEVELS.CHANGE_INPUT)
      }
    }
  }

  return (
    <div className="ars-container">
      <CustomerMessages 
        messages={displayedCustomerMessages}
        isHighlighted={state.highlightPanel === 'customer-messages'}
      />

      <CustomerMenu 
        menus={state.customerMenus}
        breadcrumb={state.breadcrumb}
        currentLevel={state.currentLevel}
        reservationNumber={state.reservationNumber}
        changeRequest={state.changeRequest}
        onMenuClick={handleCustomerMenu}
        onReservationNumberChange={actions.setReservationNumber}
        onChangeRequestChange={actions.setChangeRequest}
        onSubmitChange={handleSubmitChange}
        isHighlighted={state.highlightPanel === 'customer-menu'}
      />

      <NOLSystem 
        messages={displayedNolMessages}
        isHighlighted={state.highlightPanel === 'nol-system'}
      />

      <PartnerMessages 
        messages={displayedPartnerMessages}
        isHighlighted={state.highlightPanel === 'partner-messages'}
      />

      <PartnerMenu 
        menus={state.partnerMenus}
        isHighlighted={state.highlightPanel === 'partner-menu'}
      />
    </div>
  )
}

export default App
