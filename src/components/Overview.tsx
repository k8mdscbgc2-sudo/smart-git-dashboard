import React, { useState, useEffect } from 'react'
import { statistics, teamMembers } from '../lib/data'
import CommitChart from './CommitChart'
import Loading from './Loading'
import ErrorComponent from './Error'

const Overview: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  const loadData = () => {
    setIsLoading(true)
    setHasError(false)
    // 模拟加载延迟
    setTimeout(() => {
      try {
        if (!statistics || !teamMembers) {
          throw new Error('数据加载失败')
        }
        setIsLoading(false)
      } catch (err) {
        setHasError(true)
        setIsLoading(false)
      }
    }, 800)
  }

  const commitTypeData = [
    { name: 'feat', value: 6 },
    { name: 'fix', value: 5 },
    { name: 'docs', value: 4 },
    { name: 'chore', value: 5 }
  ]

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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="card">
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>总提交数</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--accent)' }}>
            {statistics.totalCommits}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>待审核PR</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--accent)' }}>
            {statistics.totalPRs}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>平均审核时间</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--accent)' }}>
            {statistics.averageReviewTime}
          </div>
        </div>
        <div className="card">
          <div style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '8px' }}>任务完成率</div>
          <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--accent)' }}>
            {statistics.completionRate}%
          </div>
        </div>
      </div>

      <div className="card">
        <h4 style={{ marginBottom: '16px', color: 'var(--text-h)' }}>最近提交趋势</h4>
        <CommitChart data={commitTypeData} />
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <h4 style={{ marginBottom: '16px', color: 'var(--text-h)' }}>团队成员</h4>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {teamMembers.map((member) => (
            <div key={member.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="avatar">
                {member.avatar}
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-h)' }}>
                  {member.name}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  {member.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Overview