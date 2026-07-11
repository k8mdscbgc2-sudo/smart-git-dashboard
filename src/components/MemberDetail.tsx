import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { teamMembers } from '../lib/data'
import CommitHeatmap from './CommitHeatmap'
import Loading from './Loading'
import ErrorComponent from './Error'

const MemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [member, setMember] = useState<typeof teamMembers[0] | undefined>()

  const loadData = () => {
    setIsLoading(true)
    setHasError(false)
    // 模拟加载延迟
    setTimeout(() => {
      try {
        const foundMember = teamMembers.find(m => m.id === Number(id))
        if (!foundMember) {
          throw new Error('成员未找到')
        }
        setMember(foundMember)
        setIsLoading(false)
      } catch (err) {
        setHasError(true)
        setIsLoading(false)
      }
    }, 800)
  }

  useEffect(() => {
    loadData()
  }, [id])

  if (isLoading) {
    return <Loading />
  }

  if (hasError) {
    return <ErrorComponent onRetry={loadData} />
  }

  if (!member) {
    return (
      <div>
        <h2 style={{ marginBottom: '24px', color: 'var(--text-h)' }}>成员未找到</h2>
        <Link to="/dashboard/members" style={{ color: 'var(--accent)' }}>
          返回团队列表
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Link to="/dashboard/members" style={{ color: 'var(--accent)' }}>
          ← 返回团队列表
        </Link>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="avatar" style={{ width: '80px', height: '80px', fontSize: '28px' }}>
            {member.avatar}
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '24px', color: 'var(--text-h)' }}>{member.name}</h3>
            <p style={{ margin: '8px 0 0 0', fontSize: '16px', color: 'var(--text-muted)' }}>{member.role}</p>
            <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: 'var(--text)' }}>{member.email}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h4 style={{ marginBottom: '16px', color: 'var(--text-h)' }}>本周提交统计</h4>
        <CommitHeatmap data={member.weeklyCommits} />
      </div>
    </div>
  )
}

export default MemberDetail