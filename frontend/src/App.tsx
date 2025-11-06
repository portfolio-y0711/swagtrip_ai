import { useEffect } from 'react'
import { useTypingEffect } from './hooks/useTypingEffect'
import { useEventBus } from './hooks/useEventBus'
import { useAppContext } from './hooks/useAppContext'
import { useAppActions } from './hooks/useAppActions'
import { EventType } from './events/eventTypes'
import { eventBus } from './events/eventEmitter'
import './services/businessLogic' // Initialize business logic service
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
  const { emit } = useEventBus()

  // Event listeners for UI updates
  useEffect(() => {
    const unsubscribers = [
      eventBus.on(EventType.HIGHLIGHT_PANEL, ({ panelName }) => {
        actions.setHighlightPanel(panelName)
      }),

      eventBus.on(EventType.NOL_PROCESSING_START, ({ reservationNumber }) => {
        actions.setNolMessages([
          `예약번호 ${reservationNumber}로 협력사를 찾는 중...`,
          "예약 정보 조회 완료:",
          "협력사명: 제주 바다뷰 펜션",
          "방 종류: 오션뷰 더블룸",
          "예약날짜: 2024-11-05 ~ 2024-11-06",
          "고객명: 윤**"
        ])
      }),

      eventBus.on(EventType.PARTNER_REQUEST_RECEIVED, ({ reservationNumber }) => {
        actions.setPartnerMessages([
          "고객 변경 요청이 접수되었습니다.",
          `예약번호: ${reservationNumber}`,
          `변경 내용: ${state.changeRequest}`,
          "위 변경 요청을 수락하시겠습니까?"
        ])
      }),

      eventBus.on(EventType.PARTNER_RESPONSE_REQUIRED, () => {
        actions.setPartnerMenus(PARTNER_MENUS)
        emit(EventType.HIGHLIGHT_PANEL, { panelName: 'partner-menu' })
      })
    ]

    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe())
    }
  }, [actions, emit, state.changeRequest])

  const { displayedMessages: displayedCustomerMessages, isTyping: isCustomerTyping } = useTypingEffect(
    state.customerMessages, 
    () => {
      emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: displayedCustomerMessages.length })
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-menu' })
    }
  )

  const { displayedMessages: displayedNolMessages, isTyping: isNolTyping } = useTypingEffect(
    state.nolMessages,
    () => {
      if (displayedNolMessages.length === state.nolMessages.length) {
        emit(EventType.NOL_PROCESSING_COMPLETE, { partnerInfo: {} })
      }
    }
  )

  const { displayedMessages: displayedPartnerMessages, isTyping: isPartnerTyping } = useTypingEffect(
    state.partnerMessages,
    () => {
      if (displayedPartnerMessages.length === state.partnerMessages.length) {
        emit(EventType.PARTNER_RESPONSE_REQUIRED, undefined)
      }
    }
  )

  // Typing state management
  useEffect(() => {
    if (isCustomerTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'customer-messages' })
    } else if (isNolTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'nol-system' })
    } else if (isPartnerTyping) {
      emit(EventType.HIGHLIGHT_PANEL, { panelName: 'partner-messages' })
    }
  }, [isCustomerTyping, isNolTyping, isPartnerTyping, emit])

  const handleSubmitChange = (): void => {
    actions.setCustomerMessages([...state.customerMessages,
      `예약번호: ${state.reservationNumber}`,
      `변경 요청: ${state.changeRequest}`,
      "변경 요청이 접수되었습니다. 잠시만 기다려주세요."
    ])
    
    emit(EventType.CUSTOMER_INPUT_SUBMITTED, {
      reservationNumber: state.reservationNumber,
      changeRequest: state.changeRequest
    })
  }

  const handleCustomerMenu = (menuNumber: number): void => {
    emit(EventType.CUSTOMER_MENU_SELECTED, {
      menuNumber,
      level: state.currentLevel
    })

    // Handle UI state changes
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
