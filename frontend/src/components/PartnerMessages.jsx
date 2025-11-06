const PartnerMessages = ({ messages, isHighlighted }) => {
  return (
    <div className={`panel ${isHighlighted ? 'highlight' : ''}`}>
      <h3>협력사 안내 멘트</h3>
      <div className="message-list">
        {messages.map((msg, index) => (
          <div key={index} className="message">{msg}</div>
        ))}
      </div>
    </div>
  )
}

export default PartnerMessages
