import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface CommitChartProps {
  data: Array<{ name: string; value: number }>
}

const COLORS: Record<string, string> = {
  feat: '#aa3bff',
  fix: '#ef4444',
  docs: '#10b981',
  chore: '#6b7280'
}

const CommitChart: React.FC<CommitChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.name,
    value: item.value,
    fill: COLORS[item.name] || '#6b7280'
  }))

  return (
    <div style={{ height: '300px', marginBottom: '32px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value} 条`, name]}
            contentStyle={{
              backgroundColor: 'var(--code-bg)',
              border: '1px solid var(--border)',
              borderRadius: '8px'
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CommitChart