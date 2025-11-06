import { Menu, MenuLevel } from './index'

export interface AppState {
  customerMessages: string[]
  customerMenus: Menu[]
  partnerMessages: string[]
  partnerMenus: Menu[]
  nolMessages: string[]
  currentLevel: MenuLevel
  breadcrumb: string[]
  reservationNumber: string
  changeRequest: string
  highlightPanel: string
}

export type AppAction =
  | { type: 'SET_CUSTOMER_MESSAGES'; payload: string[] }
  | { type: 'ADD_CUSTOMER_MESSAGE'; payload: string }
  | { type: 'SET_CUSTOMER_MENUS'; payload: Menu[] }
  | { type: 'SET_PARTNER_MESSAGES'; payload: string[] }
  | { type: 'SET_PARTNER_MENUS'; payload: Menu[] }
  | { type: 'SET_NOL_MESSAGES'; payload: string[] }
  | { type: 'SET_CURRENT_LEVEL'; payload: MenuLevel }
  | { type: 'SET_BREADCRUMB'; payload: string[] }
  | { type: 'SET_RESERVATION_NUMBER'; payload: string }
  | { type: 'SET_CHANGE_REQUEST'; payload: string }
  | { type: 'SET_HIGHLIGHT_PANEL'; payload: string }
