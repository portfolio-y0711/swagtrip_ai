import { useState, useEffect, useRef } from 'react'
import { Menu, MenuLevel } from './types'
import './App.css'

function App(): JSX.Element {
  const [customerMessages, setCustomerMessages] = useState<string[]>([
    "안녕하세요. 숙박시설 고객센터입니다.",
    "원하시는 서비스를 선택해주세요.",
    "1. 예약 문의",
    "2. 현장 문의", 
    "3. 기타 문의"
  ])
  const customerMessagesRef = useRef<HTMLDivElement>(null)
  const [customerMenus, setCustomerMenus] = useState<Menu[]>([
    { number: 1, text: "예약 문의", disabled: false },
    { number: 2, text: "현장 문의", disabled: false },
    { number: 3, text: "기타 문의", disabled: false }
  ])
  const [partnerMessages, setPartnerMessages] = useState<string[]>([])
  const [partnerMenus, setPartnerMenus] = useState<Menu[]>([])
  const [nolMessages, setNolMessages] = useState<string[]>([])

  const [displayedNolMessages, setDisplayedNolMessages] = useState<string[]>([])
  const [displayedPartnerMessages, setDisplayedPartnerMessages] = useState<string[]>([])
  const [isNolTyping, setIsNolTyping] = useState<boolean>(false)
  const [isPartnerTyping, setIsPartnerTyping] = useState<boolean>(false)
  const [currentLevel, setCurrentLevel] = useState<MenuLevel>('main')
  const [breadcrumb, setBreadcrumb] = useState<string[]>(['메인 메뉴'])
  const [reservationNumber, setReservationNumber] = useState<string>('15771577')
  const [changeRequest, setChangeRequest] = useState<string>('오늘 밤 제주도 펜션 예약했는데 비행기가 지연되어 체크인 시간을 밤 10시로 변경할 수 있나요')
  const [displayedMessages, setDisplayedMessages] = useState<string[]>([])
  const [isTyping, setIsTyping] = useState<boolean>(false)
  const [highlightPanel, setHighlightPanel] = useState<string>('')

  useEffect(() => {
    setDisplayedMessages(customerMessages.slice(0, 5))
    setHighlightPanel('customer-menu')
  }, [customerMessages])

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

  useEffect(() => {
    if (nolMessages.length > displayedNolMessages.length && !isNolTyping) {
      setHighlightPanel('nol-system')
      setIsNolTyping(true)
      const newMessage = nolMessages[displayedNolMessages.length]
      const words = newMessage.split(' ')
      let currentText = ''
      
      words.forEach((word, index) => {
        setTimeout(() => {
          currentText += (index > 0 ? ' ' : '') + word
          setDisplayedNolMessages(prev => {
            const newMessages = [...prev]
            newMessages[displayedNolMessages.length] = currentText
            return newMessages
          })
          
          if (index === words.length - 1) {
            setTimeout(() => {
              setIsNolTyping(false)
              if (displayedNolMessages.length + 1 === nolMessages.length) {
                // NOL 시스템 완료 후 협력사 메시지 시작
                setTimeout(() => {
                  setPartnerMessages([
                    "고객 변경 요청이 접수되었습니다.",
                    `예약번호: ${reservationNumber}`,
                    `변경 내용: ${changeRequest}`,
                    "위 변경 요청을 수락하시겠습니까?"
                  ])
                }, 500)
              }
            }, 100)
          }
        }, index * 150)
      })
    }
  }, [nolMessages, displayedNolMessages, isNolTyping, reservationNumber, changeRequest])

  useEffect(() => {
    if (partnerMessages.length > displayedPartnerMessages.length && !isPartnerTyping) {
      setHighlightPanel('partner-messages')
      setIsPartnerTyping(true)
      const newMessage = partnerMessages[displayedPartnerMessages.length]
      const words = newMessage.split(' ')
      let currentText = ''
      
      words.forEach((word, index) => {
        setTimeout(() => {
          currentText += (index > 0 ? ' ' : '') + word
          setDisplayedPartnerMessages(prev => {
            const newMessages = [...prev]
            newMessages[displayedPartnerMessages.length] = currentText
            return newMessages
          })
          
          if (index === words.length - 1) {
            setTimeout(() => {
              setIsPartnerTyping(false)
              if (displayedPartnerMessages.length + 1 === partnerMessages.length) {
                // 협력사 메시지 완료 후 메뉴 표시
                setTimeout(() => {
                  setPartnerMenus([
                    { number: 1, text: "예", disabled: false },
                    { number: 2, text: "아니오", disabled: false }
                  ])
                  setHighlightPanel('partner-menu')
                }, 500)
              }
            }, 100)
          }
        }, index * 150)
      })
    }
  }, [partnerMessages, displayedPartnerMessages, isPartnerTyping])

  const handleSubmitChange = (): void => {
    setCustomerMessages(prev => [...prev, 
      `예약번호: ${reservationNumber}`,
      `변경 요청: ${changeRequest}`,
      "변경 요청이 접수되었습니다. 잠시만 기다려주세요."
    ])
    
    // NOL 시스템 처리
    setNolMessages([
      `예약번호 ${reservationNumber}로 협력사를 찾는 중...`,
      "예약 정보 조회 완료:",
      "협력사명: 제주 바다뷰 펜션",
      "방 종류: 오션뷰 더블룸",
      "예약날짜: 2024-11-05 ~ 2024-11-06",
      "고객명: 윤**"
    ])
    
    setDisplayedNolMessages([])
    setDisplayedPartnerMessages([])
    setPartnerMenus([])
  }

  const handleCustomerMenu = (menuNumber: number): void => {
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
        setBreadcrumb(['메인 메뉴', '예약 문의', '취소 문의'])
      } else if (menuNumber === 1) {
        setCustomerMessages(prev => [...prev, 
          "변경 문의를 선택하셨습니다.",
          "예약번호와 변경 요청 내역을 입력해주세요."
        ])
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
                rows={4}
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

      <div className={`panel ${highlightPanel === 'nol-system' ? 'highlight' : ''}`}>
        <h3>NOL 시스템</h3>
        <div className="message-list">
          {displayedNolMessages.map((msg, index) => (
            <div key={index} className="message">{msg}</div>
          ))}
        </div>
      </div>

      <div className={`panel ${highlightPanel === 'partner-messages' ? 'highlight' : ''}`}>
        <h3>협력사 안내 멘트</h3>
        <div className="message-list">
          {displayedPartnerMessages.map((msg, index) => (
            <div key={index} className="message">{msg}</div>
          ))}
        </div>
      </div>

      <div className={`panel ${highlightPanel === 'partner-menu' ? 'highlight' : ''}`}>
        <h3>협력사 메뉴</h3>
        <div className="menu-list">
          {partnerMenus.map((menu) => (
            <button 
              key={menu.number} 
              className={`menu-button ${menu.disabled ? 'disabled' : ''}`}
              disabled={menu.disabled}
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
