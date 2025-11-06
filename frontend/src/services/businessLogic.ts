import { EventType } from '../events/eventTypes'
import { eventBus } from '../events/eventEmitter'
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
    eventBus.on(EventType.CUSTOMER_INPUT_SUBMITTED, ({ reservationNumber }) => {
      this.handleChangeRequestSubmission(reservationNumber)
    })

    // NOL processing logic
    eventBus.on(EventType.NOL_PROCESSING_START, ({ reservationNumber }) => {
      this.processNOLRequest(reservationNumber)
    })

    // Partner request handling
    eventBus.on(EventType.NOL_PROCESSING_COMPLETE, () => {
      this.sendPartnerRequest()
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

  private handleChangeRequestSubmission(reservationNumber: string) {
    // Add customer messages
    eventBus.emit(EventType.CUSTOMER_MESSAGE_COMPLETE, { messageCount: 3 })
    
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

  private sendPartnerRequest() {
    setTimeout(() => {
      eventBus.emit(EventType.PARTNER_REQUEST_RECEIVED, { 
        request: "고객 변경 요청이 접수되었습니다.",
        reservationNumber: "15771577"
      })
      
      setTimeout(() => {
        eventBus.emit(EventType.PARTNER_RESPONSE_REQUIRED, undefined)
      }, 1000)
    }, 500)
  }
}

export const businessLogic = new BusinessLogicService()
