import { useEffect, useCallback } from 'react'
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

  const handleCustomerMenuSelection = useCallback((menuNumber: number, level: string) => {
    if (level === MENU_LEVELS.MAIN) {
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
    } else if (level === MENU_LEVELS.RESERVATION) {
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
  }, [state.customerMessages, actions])

  const handleCustomerInputSubmission = useCallback((reservationNumber: string, changeRequest: string) => {
    actions.setCustomerMessages([...state.customerMessages,
      `예약번호: ${reservationNumber}`,
      `변경 요청: ${changeRequest}`,
      "변경 요청이 접수되었습니다. 잠시만 기다려주세요."
    ])
  }, [state.customerMessages, actions])

  // Global event listeners for state management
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
      }),

      eventBus.on(EventType.CUSTOMER_MENU_SELECTED, ({ menuNumber, level }) => {
        handleCustomerMenuSelection(menuNumber, level)
      }),

      eventBus.on(EventType.CUSTOMER_INPUT_SUBMITTED, ({ reservationNumber, changeRequest }) => {
        handleCustomerInputSubmission(reservationNumber, changeRequest)
      }),

      eventBus.on(EventType.PARTNER_DECISION_MADE, ({ decision }) => {
        console.log(`Partner decision: ${decision}`)
        // Handle partner decision logic here
      })
    ]

    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe())
    }
  }, [actions, state.changeRequest, handleCustomerMenuSelection, handleCustomerInputSubmission])

  return (
    <div className="ars-container">
      <CustomerMessages 
        messages={state.customerMessages}
        isHighlighted={state.highlightPanel === 'customer-messages'}
      />

      <CustomerMenu 
        menus={state.customerMenus}
        breadcrumb={state.breadcrumb}
        currentLevel={state.currentLevel}
        reservationNumber={state.reservationNumber}
        changeRequest={state.changeRequest}
        onReservationNumberChange={actions.setReservationNumber}
        onChangeRequestChange={actions.setChangeRequest}
        isHighlighted={state.highlightPanel === 'customer-menu'}
      />

      <NOLSystem 
        messages={state.nolMessages}
        isHighlighted={state.highlightPanel === 'nol-system'}
      />

      <PartnerMessages 
        messages={state.partnerMessages}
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
