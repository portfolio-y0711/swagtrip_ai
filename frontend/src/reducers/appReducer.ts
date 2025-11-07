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
  changeRequest: `오늘 예약한 ○○펜션 이용 예정인 ○○○입니다.  
원래는 저희가 오후 일찍 도착해서 여유롭게 체크인을 하려고 했는데요… 
이게 참 여러 가지 일이 한꺼번에 겹치면서 상황이 생각보다 복잡하게 흘러가버렸습니다.
우선 공항으로 가는 길에 예기치 못하게 도로가 공사 중이라 차량이 거의 거북이처럼 움직였고,
급하게 지하철로 갈아타서 공항으로 향했는데, 또 하필이면 그 지하철 노선에 신호 이상이 생겨서
열차가 몇 분씩 계속 서는 바람에 시간 계산이 완전히 꼬여버렸습니다.
간신히 공항에 도착해서 부리나케 수속을 마치고 탑승 게이트 앞에서 숨을 고르고 있었는데…
그 와중에 기상 문제 때문에 앞선 항공편들이 연쇄적으로 지연되고 있다는 방송이 나왔습니다.
저희 비행기 역시 영향을 받아서, 탑승 시간이 계속 뒤로 밀리고 밀리는 상황이 생겼습니다.
정말 오늘 하루가 한 편의 드라마였습니다.
비행기 시간이 조금만 늦춰지면 따라오는 일정 관리가 몹시 곤란해서 계속 조마조마했는데
결국 출발 자체가 평소보다 꽤 늦어지게 되었습니다.
이런 사정으로 인해, 부득이하게 제주 도착 시간이 예상보다 많이 늦어질 것 같아
체크인 가능 시간을 밤 10시 정도로 조정할 수 있을지 여쭤보고자 연락드립니다.
늦은 시간에 번거롭게 해드려 정말 죄송합니다.
혹시 추가 요금이나 절차가 필요하다면 말씀해주시면 바로 따르겠습니다.
정말 불편을 드려 죄송하고, 가능하시다면 꼭 부탁드리겠습니다.
답장 기다리겠습니다. 감사합니다!`,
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
