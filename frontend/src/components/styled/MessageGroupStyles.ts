import styled, { keyframes, css } from 'styled-components'
import { MessageGroup } from '../../types/messageGroup'

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
`

const getGroupTheme = (type: MessageGroup['type']) => {
  const themes = {
    greeting: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      border: '#667eea',
      icon: '👋'
    },
    'menu-options': {
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      border: '#f093fb',
      icon: '📋'
    },
    confirmation: {
      background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      border: '#4facfe',
      icon: '✅'
    },
    processing: {
      background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      border: '#43e97b',
      icon: '⚙️'
    },
    request: {
      background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      border: '#fa709a',
      icon: '❓'
    },
    result: {
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      border: '#a8edea',
      icon: '📊'
    }
  }
  return themes[type] || themes.greeting
}

export const MessageGroupContainer = styled.div<{ 
  type: MessageGroup['type']
  isComplete: boolean 
}>`
  margin: 12px 0;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: ${fadeInUp} 0.3s ease-out;
  transition: all 0.3s ease;

  ${props => !props.isComplete && css`
    animation: ${pulse} 2s infinite;
  `}

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  }
`

export const GroupHeader = styled.div<{ type: MessageGroup['type'] }>`
  ${props => {
    const theme = getGroupTheme(props.type)
    return css`
      background: ${theme.background};
      border-left: 4px solid ${theme.border};
    `
  }}
  
  padding: 8px 12px;
  color: white;
  font-size: 12px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;

  &::before {
    content: '${props => getGroupTheme(props.type).icon}';
    font-size: 14px;
  }
`

export const GroupContent = styled.div`
  background: #ffffff;
  border: 1px solid #e1e5e9;
  border-top: none;
`

export const MessageItem = styled.div<{ 
  isLast: boolean
  isTyping?: boolean 
}>`
  padding: 10px 16px;
  border-bottom: ${props => props.isLast ? 'none' : '1px solid #f0f2f5'};
  position: relative;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #f8f9fa;
  }

  ${props => props.isTyping && css`
    &::after {
      content: '';
      display: inline-block;
      width: 4px;
      height: 16px;
      background: #007bff;
      margin-left: 4px;
      animation: ${pulse} 1s infinite;
    }
  `}
`

export const MessageText = styled.span`
  color: #2c3e50;
  line-height: 1.4;
  font-size: 14px;
`

export const GroupMeta = styled.div`
  padding: 6px 12px;
  background: #f8f9fa;
  border-top: 1px solid #e1e5e9;
  font-size: 10px;
  color: #6c757d;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const TypeBadge = styled.span<{ type: MessageGroup['type'] }>`
  ${props => {
    const theme = getGroupTheme(props.type)
    return css`
      background: ${theme.border};
    `
  }}
  
  color: white;
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
`

export const MessageCount = styled.span`
  color: #6c757d;
  font-weight: 500;
`
