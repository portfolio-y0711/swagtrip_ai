import { EventType } from '../events/eventTypes'
import { eventBus } from '../events/eventEmitter'
import { ApiService } from './apiService'
import { MENU_LEVELS } from '../utils/constants'

export class BusinessLogicService {
  constructor() {
    this.setupEventListeners()
  }

  private setupEventListeners() {
    // Customer menu selection logic
    eventBus.on(EventType.CUSTOMER_MENU_SELECTED, ({ menuNumber, level }) => {
      if (level === MENU_LEVELS.MAIN) {
        this.handleMainMenuSelection(menuNumber)
      } else if (level === MENU_LEVELS.RESERVATION) {
        this.handleReservationMenuSelection(menuNumber)
      }
    })

    // Customer input submission logic
    eventBus.on(EventType.CUSTOMER_INPUT_SUBMITTED, ({ reservationNumber, changeRequest }) => {
      this.handleChangeRequestSubmission(reservationNumber, changeRequest)
    })

    // NOL processing logic
    eventBus.on(EventType.NOL_PROCESSING_START, ({ reservationNumber }) => {
      this.processNOLRequest(reservationNumber)
    })

    // NOL processing complete - trigger API call
    eventBus.on(EventType.NOL_PROCESSING_COMPLETE, () => {
      this.triggerAPICall()
    })

    // API message generation
    eventBus.on(EventType.API_GENERATE_MESSAGE, async ({ ask, partnerName, reservationNo }) => {
      const message = await ApiService.generatePartnerMessage({ ask, partnerName, reservationNo })
      // NOL 시스템에 먼저 표시
      eventBus.emit(EventType.NOL_SUMMARY_RECEIVED, { summary: message })
      // 잠시 후 협력사 메시지로 전달
      setTimeout(() => {
        eventBus.emit(EventType.PARTNER_REQUEST_RECEIVED, { 
          request: message, 
          reservationNumber: this.currentRequest?.reservationNumber || '' 
        })
        // 협력사 메시지 설정 후 메뉴 활성화
        setTimeout(() => {
          eventBus.emit(EventType.PARTNER_RESPONSE_REQUIRED, undefined)
        }, 100)
      }, 2000)
    })
  }

  private handleMainMenuSelection(menuNumber: number) {
    if (menuNumber === 1) {
      eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 5 })
    } else {
      eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 1 })
    }
  }

  private handleReservationMenuSelection(menuNumber: number) {
    if (menuNumber === 0) {
      // Return to main menu
      eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 3 })
    } else if (menuNumber === 1) {
      // Change request
      eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 2 })
    } else if (menuNumber === 2) {
      // Cancel request
      eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 1 })
    }
  }

  private handleChangeRequestSubmission(reservationNumber: string, changeRequest: string) {
    // Store request data for later API call
    this.currentRequest = { reservationNumber, changeRequest }
    
    // Start NOL processing
    setTimeout(() => {
      eventBus.emit(EventType.NOL_PROCESSING_START, { reservationNumber })
    }, 500)
  }

  private processNOLRequest(reservationNumber: string) {
    console.log(`Processing NOL request for ${reservationNumber}`)
    
    // Simulate NOL processing
    setTimeout(() => {
      eventBus.emit(EventType.NOL_PROCESSING_COMPLETE, { partnerInfo: {} })
    }, 2000)
  }

  private triggerAPICall() {
    if (this.currentRequest) {
      // Call backend API with stored request data
      eventBus.emit(EventType.API_GENERATE_MESSAGE, {
        ask: this.currentRequest.changeRequest,
        partnerName: "제주 바다뷰 펜션", // 하드코딩된 파트너명 (추후 동적으로 변경 가능)
        reservationNo: this.currentRequest.reservationNumber
      })
    }
  }

  private currentRequest: { reservationNumber: string; changeRequest: string } | null = null
}

export const businessLogic = new BusinessLogicService()
