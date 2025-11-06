import { createContext } from 'react'
import { AppState, AppAction } from '../types/appState'

interface AppContextType {
  state: AppState
  dispatch: React.Dispatch<AppAction>
}

export const AppContext = createContext<AppContextType | undefined>(undefined)
