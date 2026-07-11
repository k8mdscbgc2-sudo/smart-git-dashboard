import React from 'react'

interface ErrorProps {
  onRetry: () => void
}

const Error: React.FC<ErrorProps> = ({ onRetry }) => {
  return (
    <div style={{ 
      padding: '48px', 
      textAlign: 'center', 
      color: 'var(--text-muted)',
      fontSize: '16px'
    }}>
      <div style={{ marginBottom: '16px', fontSize: '48px' }}>⚠️</div>
      <h3 style={{ marginBottom: '8px', color: 'var(--text-h)' }}>数据加载失败</h3>
      <p style={{ marginBottom: '24px' }}>数据加载失败，请稍后重试</p>
      <button
        onClick={onRetry}
        style={{
          padding: '10px 24px',
          border: 'none',
          borderRadius: '6px',
          backgroundColor: 'var(--accent)',
          color: 'white',
          fontSize: '14px',
          fontWeight: '500',
          cursor: 'pointer',
        }}
      >
        重试
      </button>
    </div>
  )
}

export default Error