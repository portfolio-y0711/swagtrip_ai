import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [customerMessages, setCustomerMessages] = useState([
    "안녕하세요. 숙박시설 고객센터입니다.",
    "원하시는 서비스를 선택해주세요.",
    "1. 예약 문의",
    "2. 현장 문의", 
    "3. 기타 문의"
  ])
  const customerMessagesRef = useRef(null)
  const [customerMenus, setCustomerMenus] = useState([
    { number: 1, text: "예약 문의", disabled: false },
    { number: 2, text: "현장 문의", disabled: false },
    { number: 3, text: "기타 문의", disabled: false }
  ])
  const [partnerMessages, setPartnerMessages] = useState([])
  const [partnerMenus, setPartnerMenus] = useState([])
  const [nolMessages, setNolMessages] = useState([])
  const [currentLevel, setCurrentLevel] = useState('main')
  const [breadcrumb, setBreadcrumb] = useState(['메인 메뉴'])
  const [reservationNumber, setReservationNumber] = useState('15771577')
  const [changeRequest, setChangeRequest] = useState('오늘 밤 제주도 펜션 예약했는데 비행기가 지연되어 체크인 시간을 밤 10시로 변경할 수 있나요')
  const [displayedMessages, setDisplayedMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [highlightPanel, setHighlightPanel] = useState('')

  useEffect(() => {
    setDisplayedMessages(customerMessages.slice(0, 5))
    setHighlightPanel('customer-menu')
  }, [])

  useEffect(() => {
    if (customerMessagesRef.current) {
      customerMessagesRef.current.scrollTop = customerMessagesRef.current.scrollHeight
    }
  }, [displayedMessages])

  useEffect(() => {
    if (customerMessages.length > displayedMessages.length && !isTyping) {
      setHighlightPanel('customer-messages')
      setIsTyping(true)
      const newMessage = customerMessages[displayedMessages.length]
      const words = newMessage.split(' ')
      let currentText = ''
      
      words.forEach((word, index) => {
        setTimeout(() => {
          currentText += (index > 0 ? ' ' : '') + word
          setDisplayedMessages(prev => {
            const newMessages = [...prev]
            newMessages[displayedMessages.length] = currentText
            return newMessages
          })
          
          if (index === words.length - 1) {
            setTimeout(() => {
              setIsTyping(false)
              setHighlightPanel('customer-menu')
            }, 100)
          }
        }, index * 150)
      })
    }
  }, [customerMessages, displayedMessages, isTyping])

  const handleSubmitChange = () => {
    setCustomerMessages(prev => [...prev, 
      `예약번호: ${reservationNumber}`,
      `변경 요청: ${changeRequest}`,
      "변경 요청이 접수되었습니다. 최대한 빠르게 처리해 드리겠습니다. 전화를 종료합니다"
    ])
    setPartnerMessages(prev => [...prev, 
      `예약번호 ${reservationNumber} 변경 요청: ${changeRequest}`
    ])
  }

  const handleCustomerMenu = (menuNumber) => {
    if (currentLevel === 'main') {
      if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "예약 문의를 선택하셨습니다.",
          "원하시는 예약 문의 유형을 선택해주세요.",
          "1. 변경 문의",
          "2. 취소 문의",
          "0. 상위 메뉴"
        ])
        setCustomerMenus([
          { number: 1, text: "변경 문의", disabled: false },
          { number: 2, text: "취소 문의", disabled: false },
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
      } else if (menuNumber === 2) {
        setCustomerMessages(prev => [...prev, "취소 문의를 선택하셨습니다."])
        setPartnerMessages(prev => [...prev, "고객이 예약 취소 문의를 요청했습니다."])
        setBreadcrumb(['메인 메뉴', '예약 문의', '취소 문의'])
      } else if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "변경 문의를 선택하셨습니다.",
          "예약번호와 변경 요청 내역을 입력해주세요."
        ])
        setPartnerMessages(prev => [...prev, "고객이 예약 변경 문의를 요청했습니다."])
        setBreadcrumb(['메인 메뉴', '예약 문의', '변경 문의'])
        setCurrentLevel('change-input')
      }
    }
  }

  return (
    <div className="ars-container">
      <div className={`panel ${highlightPanel === 'customer-messages' ? 'highlight' : ''}`}>
        <h3>고객 안내 멘트</h3>
        <div className="message-list" ref={customerMessagesRef}>
          {displayedMessages.map((msg, index) => (
            <div key={index} className={`message ${index === displayedMessages.length - 1 ? 'latest' : ''}`}>{msg}</div>
          ))}
        </div>
      </div>

      <div className={`panel ${highlightPanel === 'customer-menu' ? 'highlight' : ''}`}>
        <h3>고객 메뉴</h3>
        <div className="breadcrumb">
          {breadcrumb.map((item, index) => (
            <span key={index} className="breadcrumb-item">
              {item}
              {index < breadcrumb.length - 1 && <span className="breadcrumb-separator"> &gt; </span>}
            </span>
          ))}
        </div>
        {currentLevel === 'change-input' ? (
          <div className="input-form">
            <div className="input-group">
              <label>예약번호:</label>
              <input 
                type="text" 
                value={reservationNumber}
                onChange={(e) => setReservationNumber(e.target.value)}
              />
            </div>
            <div className="input-group">
              <label>변경 요청 내역:</label>
              <textarea 
                value={changeRequest}
                onChange={(e) => setChangeRequest(e.target.value)}
                rows="4"
              />
            </div>
            <button className="submit-button" onClick={handleSubmitChange}>
              제출하기
            </button>
          </div>
        ) : (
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
        )}
      </div>

      <div className="panel">
        <h3>NOL 시스템</h3>
        <div className="message-list">
          {nolMessages.map((msg, index) => (
            <div key={index} className="message">{msg}</div>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>협력사 안내 멘트</h3>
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
