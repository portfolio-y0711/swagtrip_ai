import { AppState, AppAction } from '../types/appState'
import { INITIAL_CUSTOMER_MESSAGES, INITIAL_CUSTOMER_MENUS, MENU_LEVELS } from '../utils/constants'

export const initialState: AppState = {
  customerMessages: INITIAL_CUSTOMER_MESSAGES,
  customerMenus: INITIAL_CUSTOMER_MENUS,
  partnerMessages: [],
  partnerMenus: [],
  nolMessages: [],
  currentLevel: MENU_LEVELS.MAIN,
  breadcrumb: ['메인 메뉴'],
  reservationNumber: '15771577',
  changeRequest: '오늘 밤 제주도 펜션 예약했는데 비행기가 지연되어 체크인 시간을 밤 10시로 변경할 수 있나요',
  highlightPanel: 'customer-menu'
}

export const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_CUSTOMER_MESSAGES':
      return { ...state, customerMessages: action.payload }
    case 'ADD_CUSTOMER_MESSAGE':
      return { ...state, customerMessages: [...state.customerMessages, action.payload] }
    case 'SET_CUSTOMER_MENUS':
      return { ...state, customerMenus: action.payload }
    case 'SET_PARTNER_MESSAGES':
      return { ...state, partnerMessages: action.payload }
    case 'SET_PARTNER_MENUS':
      return { ...state, partnerMenus: action.payload }
    case 'SET_NOL_MESSAGES':
      return { ...state, nolMessages: action.payload }
    case 'SET_CURRENT_LEVEL':
      return { ...state, currentLevel: action.payload }
    case 'SET_BREADCRUMB':
      return { ...state, breadcrumb: action.payload }
    case 'SET_RESERVATION_NUMBER':
      return { ...state, reservationNumber: action.payload }
    case 'SET_CHANGE_REQUEST':
      return { ...state, changeRequest: action.payload }
    case 'SET_HIGHLIGHT_PANEL':
      return { ...state, highlightPanel: action.payload }
    default:
      return state
  }
}
