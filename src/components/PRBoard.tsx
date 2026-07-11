import React, { useState, useEffect } from 'react'
import { pullRequests } from '../lib/data'
import Loading from './Loading'
import ErrorComponent from './Error'

const PRBoard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const loadData = () => {
    setIsLoading(true)
    setHasError(false)
    // 模拟加载延迟
    setTimeout(() => {
      try {
        if (!pullRequests) {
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

  const pendingPRs = pullRequests.filter(pr => pr.status === 'pending')
  const approvedPRs = pullRequests.filter(pr => pr.status === 'approved')
  const changesRequestedPRs = pullRequests.filter(pr => pr.status === 'changes_requested')

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
      <div>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-h)' }}>待审核</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{pendingPRs.length}</span>
        </div>
        {pendingPRs.map((pr) => (
          <div key={pr.id} className="card">
            <div style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '500', color: 'var(--text-h)' }}>
              {pr.title}
            </div>
            <div style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
              @{pr.author}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {pr.reviewers.map((reviewer, idx) => (
                <span key={idx} style={{ fontSize: '12px', padding: '4px 8px', backgroundColor: 'var(--code-bg)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                  {reviewer}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--success)' }}>已批准</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{approvedPRs.length}</span>
        </div>
        {approvedPRs.map((pr) => (
          <div key={pr.id} className="card">
            <div style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '500', color: 'var(--text-h)' }}>
              {pr.title}
            </div>
            <div style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
              @{pr.author}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {pr.reviewers.map((reviewer, idx) => (
                <span key={idx} style={{ fontSize: '12px', padding: '4px 8px', backgroundColor: 'var(--code-bg)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                  {reviewer}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--warning)' }}>需要修改</span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{changesRequestedPRs.length}</span>
        </div>
        {changesRequestedPRs.map((pr) => (
          <div key={pr.id} className="card">
            <div style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '500', color: 'var(--text-h)' }}>
              {pr.title}
            </div>
            <div style={{ marginBottom: '8px', fontSize: '12px', color: 'var(--text-muted)' }}>
              @{pr.author}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {pr.reviewers.map((reviewer, idx) => (
                <span key={idx} style={{ fontSize: '12px', padding: '4px 8px', backgroundColor: 'var(--code-bg)', borderRadius: '4px', color: 'var(--text-muted)' }}>
                  {reviewer}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PRBoard