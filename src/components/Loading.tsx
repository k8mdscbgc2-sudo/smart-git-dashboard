import React from 'react'

const SkeletonCard: React.FC = () => (
  <div className="card" style={{ opacity: 0.7 }}>
    <div style={{
      height: '16px',
      width: '60%',
      backgroundColor: 'var(--border)',
      borderRadius: '4px',
      animation: 'skeleton-pulse 1.5s ease-in-out infinite',
      marginBottom: '12px'
    }} />
    <div style={{
      height: '14px',
      width: '40%',
      backgroundColor: 'var(--border)',
      borderRadius: '4px',
      animation: 'skeleton-pulse 1.5s ease-in-out infinite 0.2s'
    }} />
  </div>
)

const Loading: React.FC = () => {
  return (
    <div>
      <style>{`
        @keyframes skeleton-pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
      
      {/* 先显示加载文字 */}
      <div style={{ 
        padding: '48px', 
        textAlign: 'center', 
        color: 'var(--text-muted)',
        fontSize: '16px',
        marginBottom: '24px'
      }}>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ 
            width: '40px', 
            height: '40px', 
            margin: '0 auto', 
            border: '3px solid var(--border)', 
            borderTopColor: 'var(--accent)', 
            borderRadius: '50%', 
            animation: 'spin 1s linear infinite' 
          }} />
        </div>
        加载中...
      </div>

      {/* 骨架屏预览 */}
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  )
}

export default Loading