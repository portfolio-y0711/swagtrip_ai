import { useEventBus } from '../hooks/useEventBus'
import { EventType } from '../events/eventTypes'
import { Menu, MenuLevel } from '../types'

interface CustomerMenuProps {
  menus: Menu[]
  breadcrumb: string[]
  currentLevel: MenuLevel
  reservationNumber: string
  changeRequest: string
  onReservationNumberChange: (value: string) => void
  onChangeRequestChange: (value: string) => void
  isHighlighted: boolean
}

const CustomerMenu: React.FC<CustomerMenuProps> = ({ 
  menus, 
  breadcrumb, 
  currentLevel, 
  reservationNumber, 
  changeRequest, 
  onReservationNumberChange, 
  onChangeRequestChange, 
  isHighlighted 
}) => {
  const { emit } = useEventBus()

  const handleMenuClick = (menuNumber: number) => {
    emit(EventType.CUSTOMER_MENU_SELECTED, {
      menuNumber,
      level: currentLevel
    })
  }

  const handleSubmitChange = () => {
    emit(EventType.CUSTOMER_INPUT_SUBMITTED, {
      reservationNumber,
      changeRequest
    })
  }

  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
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
              onChange={(e) => onReservationNumberChange(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>변경 요청 내역:</label>
            <textarea 
              value={changeRequest}
              onChange={(e) => onChangeRequestChange(e.target.value)}
              rows={36}
            />
          </div>
          <button className="submit-button" onClick={handleSubmitChange}>
            제출하기
          </button>
        </div>
      ) : (
        <div className="menu-list">
          {menus.map((menu) => (
            <button 
              key={menu.number} 
              className={`menu-button ${menu.disabled ? 'disabled' : ''}`}
              onClick={() => handleMenuClick(menu.number)}
              disabled={menu.disabled}
            >
              {menu.number}. {menu.text}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default CustomerMenu
