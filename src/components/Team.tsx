import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { teamMembers } from '../lib/data'
import Loading from './Loading'
import ErrorComponent from './Error'

const Team: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const navigate = useNavigate()

  const loadData = () => {
    setIsLoading(true)
    setHasError(false)
    // 模拟加载延迟
    setTimeout(() => {
      try {
        if (!teamMembers) {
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
      <h2 style={{ marginBottom: '24px', color: 'var(--text-h)' }}>团队成员</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        {teamMembers.map((member) => (
          <div
            key={member.id}
            className="card"
            onClick={() => navigate(`/dashboard/members/${member.id}`)}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div className="avatar">
                {member.avatar}
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: '600', color: 'var(--text-h)', marginBottom: '4px' }}>
                  {member.name}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text)' }}>
                  {member.email}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Team