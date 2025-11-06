interface NOLSystemProps {
  messages: string[]
  isHighlighted: boolean
}

const NOLSystem: React.FC<NOLSystemProps> = ({ messages, isHighlighted }) => {
  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>NOL 시스템</h3>
      <div className="message-list">
        {messages.map((msg, index) => (
          <div key={index} className="message">{msg}</div>
        ))}
      </div>
    </div>
  )
}

export default NOLSystem
