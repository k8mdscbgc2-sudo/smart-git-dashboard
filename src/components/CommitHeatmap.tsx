import React from 'react'

interface CommitHeatmapProps {
  data?: number[]
}

const CommitHeatmap: React.FC<CommitHeatmapProps> = ({ data }) => {
  // 验证数据
  if (!data || !Array.isArray(data) || data.length !== 7) {
    return (
      <div style={{ 
        padding: '32px', 
        textAlign: 'center', 
        color: 'var(--text-muted)',
        fontSize: '16px'
      }}>
        暂无提交数据
      </div>
    )
  }

  // 确保数据都是数字
  const validData = data.map((num) => {
    const n = Number(num)
    return isNaN(n) ? 0 : n
  })

  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const rows = [0, 1, 2, 3] // 4行

  // 获取颜色 - 基于最大值计算颜色深浅
  const maxValue = Math.max(...validData, 1)

  const getColor = (value: number) => {
    if (value === 0) {
      return 'var(--border)'
    }
    // 从浅到深的紫色渐变
    const intensity = Math.min(value / maxValue, 1)
    const r = Math.floor(170 + (85 * (1 - intensity)))
    const g = Math.floor(59 + (150 * (1 - intensity)))
    const b = Math.floor(255 * intensity + (85 * (1 - intensity)))
    return `rgb(${r}, ${g}, ${b})`
  }

  const getTextColor = (value: number) => {
    if (value === 0) {
      return 'var(--text)'
    }
    return 'white'
  }

  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {/* 星期标签 */}
        <div style={{ display: 'flex', gap: '8px', paddingLeft: '20px' }}>
          {days.map((day) => (
            <div key={day} style={{ 
              width: '60px', 
              textAlign: 'center', 
              fontSize: '12px', 
              color: 'var(--text-muted)' 
            }}>
              {day}
            </div>
          ))}
        </div>

        {/* 格子网格 - 4行×7列 */}
        {rows.map((rowIndex) => (
          <div key={rowIndex} style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* 行标签 - 只是为了对齐 */}
            <div style={{ width: '20px', height: '36px' }}></div>
            {days.map((_, dayIndex) => {
              const value = validData[dayIndex]
              const displayValue = rowIndex === 0 ? value : ''
              return (
                <div
                  key={`${rowIndex}-${dayIndex}`}
                  style={{
                    width: '60px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '6px',
                    backgroundColor: getColor(value),
                    color: getTextColor(value),
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {displayValue}
                </div>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default CommitHeatmap