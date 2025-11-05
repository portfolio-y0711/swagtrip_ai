import { useState } from 'react'
import './App.css'

function App() {
  const [customerMessages, setCustomerMessages] = useState([
    "안녕하세요. 숙박시설 고객센터입니다.",
    "원하시는 서비스를 선택해주세요.",
    "1. 예약 문의",
    "2. 현장 문의", 
    "3. 기타 문의"
  ])
  const [customerMenus, setCustomerMenus] = useState([
    { number: 1, text: "예약 문의", disabled: false },
    { number: 2, text: "현장 문의", disabled: false },
    { number: 3, text: "기타 문의", disabled: false }
  ])
  const [partnerMessages, setPartnerMessages] = useState([])
  const [partnerMenus, setPartnerMenus] = useState([])
  const [currentLevel, setCurrentLevel] = useState('main')
  const [breadcrumb, setBreadcrumb] = useState(['메인 메뉴'])

  const handleCustomerMenu = (menuNumber) => {
    if (currentLevel === 'main') {
      if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "예약 문의를 선택하셨습니다.",
          "원하시는 예약 문의 유형을 선택해주세요.",
          "1. 취소 문의",
          "2. 변경 문의",
          "0. 상위 메뉴"
        ])
        setCustomerMenus([
          { number: 1, text: "취소 문의", disabled: false },
          { number: 2, text: "변경 문의", disabled: false },
          { number: 0, text: "상위 메뉴", disabled: false }
        ])
        setPartnerMessages(prev => [...prev, "고객이 예약 문의를 요청했습니다."])
        setCurrentLevel('reservation')
        setBreadcrumb(['메인 메뉴', '예약 문의'])
      } else {
        setCustomerMessages(prev => [...prev, "죄송합니다. 해당 메뉴는 아직 구현되지 않았습니다."])
      }
    } else if (currentLevel === 'reservation') {
      if (menuNumber === 0) {
        setCustomerMessages(prev => [...prev, 
          "상위 메뉴로 돌아갑니다.",
          "원하시는 서비스를 선택해주세요.",
          "1. 예약 문의",
          "2. 현장 문의", 
          "3. 기타 문의"
        ])
        setCustomerMenus([
          { number: 1, text: "예약 문의", disabled: false },
          { number: 2, text: "현장 문의", disabled: false },
          { number: 3, text: "기타 문의", disabled: false }
        ])
        setCurrentLevel('main')
        setBreadcrumb(['메인 메뉴'])
      } else if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, "취소 문의를 선택하셨습니다."])
        setPartnerMessages(prev => [...prev, "고객이 예약 취소 문의를 요청했습니다."])
        setBreadcrumb(['메인 메뉴', '예약 문의', '취소 문의'])
      } else if (menuNumber === 2) {
        setCustomerMessages(prev => [...prev, "변경 문의를 선택하셨습니다."])
        setPartnerMessages(prev => [...prev, "고객이 예약 변경 문의를 요청했습니다."])
        setBreadcrumb(['메인 메뉴', '예약 문의', '변경 문의'])
      }
    }
  }

  return (
    <div className="ars-container">
      <div className="panel">
        <h3>고객 안내 멘트</h3>
        <div className="message-list">
          {customerMessages.map((msg, index) => (
            <div key={index} className="message">{msg}</div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>고객 메뉴</h3>
        <div className="breadcrumb">
          {breadcrumb.map((item, index) => (
            <span key={index} className="breadcrumb-item">
              {item}
              {index < breadcrumb.length - 1 && <span className="breadcrumb-separator"> &gt; </span>}
            </span>
          ))}
        </div>
        <div className="menu-list">
          {customerMenus.map((menu) => (
            <button 
              key={menu.number} 
              className={`menu-button ${menu.disabled ? 'disabled' : ''}`}
              onClick={() => handleCustomerMenu(menu.number)}
              disabled={menu.disabled}
            >
              {menu.number}. {menu.text}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>협력사 확인 메시지</h3>
        <div className="message-list">
          {partnerMessages.map((msg, index) => (
            <div key={index} className="message">{msg}</div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>협력사 메뉴</h3>
        <div className="menu-list">
          {partnerMenus.map((menu) => (
            <button 
              key={menu.number} 
              className="menu-button"
            >
              {menu.number}. {menu.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
