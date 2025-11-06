import { Menu } from '../types'

interface PartnerMenuProps {
  menus: Menu[]
  isHighlighted: boolean
}

const PartnerMenu: React.FC<PartnerMenuProps> = ({ menus, isHighlighted }) => {
  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>협력사 메뉴</h3>
      <div className="menu-list">
        {menus.map((menu) => (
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
  )
}

export default PartnerMenu
