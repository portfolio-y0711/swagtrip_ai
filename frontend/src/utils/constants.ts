import { Menu, MenuLevel } from '../types'

export const INITIAL_CUSTOMER_MESSAGES: string[] = [
  "안녕하세요. 숙박시설 고객센터입니다.",
  "원하시는 서비스를 선택해주세요.",
  "1. 예약 문의",
  "2. 현장 문의", 
  "3. 기타 문의"
]

export const INITIAL_CUSTOMER_MENUS: Menu[] = [
  { number: 1, text: "예약 문의", disabled: false },
  { number: 2, text: "현장 문의", disabled: false },
  { number: 3, text: "기타 문의", disabled: false }
]

export const RESERVATION_MENUS: Menu[] = [
  { number: 1, text: "변경 문의", disabled: false },
  { number: 2, text: "취소 문의", disabled: false },
  { number: 0, text: "상위 메뉴", disabled: false }
]

export const PARTNER_MENUS: Menu[] = [
  { number: 1, text: "예", disabled: false },
  { number: 2, text: "아니오", disabled: false }
]

export const MENU_LEVELS: Record<string, MenuLevel> = {
  MAIN: 'main',
  RESERVATION: 'reservation',
  CHANGE_INPUT: 'change-input'
}
