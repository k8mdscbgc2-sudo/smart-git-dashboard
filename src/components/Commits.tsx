import React, { useState, useEffect } from 'react'
import { commits } from '../lib/data'
import Loading from './Loading'
import ErrorComponent from './Error'

const Commits: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const loadData = () => {
    setIsLoading(true)
    setHasError(false)
    // 模拟加载延迟
    setTimeout(() => {
      try {
        if (!commits) {
          throw new Error('数据加载失败')
        }
        setIsLoading(false)
      } catch (err) {
        setHasError(true)
        setIsLoading(false)
      }
    }, 800)
  }

  useEffect(() => {
    loadData()
  }, [])

  if (isLoading) {
    return <Loading />
  }

  if (hasError) {
    return <ErrorComponent onRetry={loadData} />
  }

  return (
    <div>
      {commits.map((commit) => (
        <div key={commit.hash} className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <span className={`tag tag-${commit.type}`}>
                {commit.type}
              </span>
              <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-h)' }}>
                {commit.message}
              </span>
            </div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              {commit.hash}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {commit.author}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {commit.date}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Commits