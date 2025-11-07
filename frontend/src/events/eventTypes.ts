export enum EventType {
  // Customer events
  CUSTOMER_MESSAGE_COMPLETE = 'customer_message_complete',
  CUSTOMER_MENU_SELECTED = 'customer_menu_selected',
  CUSTOMER_INPUT_SUBMITTED = 'customer_input_submitted',
  
  // NOL System events
  NOL_PROCESSING_START = 'nol_processing_start',
  NOL_PROCESSING_COMPLETE = 'nol_processing_complete',
  NOL_SUMMARY_RECEIVED = 'nol_summary_received',
  
  // Partner events
  PARTNER_REQUEST_RECEIVED = 'partner_request_received',
  PARTNER_RESPONSE_REQUIRED = 'partner_response_required',
  PARTNER_DECISION_MADE = 'partner_decision_made',
  
  // API events
  API_GENERATE_MESSAGE = 'api_generate_message',
  API_MESSAGE_GENERATED = 'api_message_generated',
  
  // UI events
  HIGHLIGHT_PANEL = 'highlight_panel',
  TYPING_START = 'typing_start',
  TYPING_COMPLETE = 'typing_complete'
}

interface PartnerInfo {
  name?: string
  roomType?: string
  dates?: string
  customerName?: string
}

export interface EventPayload {
  [EventType.CUSTOMER_MESSAGE_COMPLETE]: { messageCount: number }
  [EventType.CUSTOMER_MENU_SELECTED]: { menuNumber: number; level: string }
  [EventType.CUSTOMER_INPUT_SUBMITTED]: { reservationNumber: string; changeRequest: string }
  [EventType.NOL_PROCESSING_START]: { reservationNumber: string }
  [EventType.NOL_PROCESSING_COMPLETE]: { partnerInfo: PartnerInfo }
  [EventType.NOL_SUMMARY_RECEIVED]: { summary: string }
  [EventType.PARTNER_REQUEST_RECEIVED]: { request: string; reservationNumber: string }
  [EventType.PARTNER_RESPONSE_REQUIRED]: void
  [EventType.PARTNER_DECISION_MADE]: { decision: 'accept' | 'reject' }
  [EventType.API_GENERATE_MESSAGE]: { ask: string; partnerName: string; reservationNo: string }
  [EventType.API_MESSAGE_GENERATED]: { message: string }
  [EventType.HIGHLIGHT_PANEL]: { panelName: string }
  [EventType.TYPING_START]: { component: string }
  [EventType.TYPING_COMPLETE]: { component: string }
}

export type EventListener<T extends EventType> = (payload: EventPayload[T]) => void
