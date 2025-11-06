import { useAppContext } from './useAppContext'
import { Menu, MenuLevel } from '../types'

export const useAppActions = () => {
  const { dispatch } = useAppContext()

  return {
    setCustomerMessages: (messages: string[]) => 
      dispatch({ type: 'SET_CUSTOMER_MESSAGES', payload: messages }),
    
    addCustomerMessage: (message: string) => 
      dispatch({ type: 'ADD_CUSTOMER_MESSAGE', payload: message }),
    
    setCustomerMenus: (menus: Menu[]) => 
      dispatch({ type: 'SET_CUSTOMER_MENUS', payload: menus }),
    
    setPartnerMessages: (messages: string[]) => 
      dispatch({ type: 'SET_PARTNER_MESSAGES', payload: messages }),
    
    setPartnerMenus: (menus: Menu[]) => 
      dispatch({ type: 'SET_PARTNER_MENUS', payload: menus }),
    
    setNolMessages: (messages: string[]) => 
      dispatch({ type: 'SET_NOL_MESSAGES', payload: messages }),
    
    setCurrentLevel: (level: MenuLevel) => 
      dispatch({ type: 'SET_CURRENT_LEVEL', payload: level }),
    
    setBreadcrumb: (breadcrumb: string[]) => 
      dispatch({ type: 'SET_BREADCRUMB', payload: breadcrumb }),
    
    setReservationNumber: (number: string) => 
      dispatch({ type: 'SET_RESERVATION_NUMBER', payload: number }),
    
    setChangeRequest: (request: string) => 
      dispatch({ type: 'SET_CHANGE_REQUEST', payload: request }),
    
    setHighlightPanel: (panel: string) => 
      dispatch({ type: 'SET_HIGHLIGHT_PANEL', payload: panel })
  }
}
