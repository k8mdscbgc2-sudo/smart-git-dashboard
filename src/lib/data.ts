export interface Commit {
  hash: string;
  type: 'feat' | 'fix' | 'docs' | 'style' | 'refactor';
  message: string;
  author: string;
  date: string;
}

export interface PullRequest {
  id: number;
  title: string;
  author: string;
  status: 'pending' | 'approved' | 'changes_requested';
  createdAt: string;
  reviewers: string[];
}

export interface TeamMember {
  id: number;
  name: string;
  avatar: string;
  role: string;
  email: string;
  weeklyCommits: number[]; // 周一到周日
}

export interface Statistics {
  totalCommits: number;
  totalPRs: number;
  averageReviewTime: string;
  completionRate: number;
}

// 提交记录
export const commits: Commit[] = [
  {
    hash: 'a1b2c3d',
    type: 'feat',
    message: '添加仓库概览仪表板',
    author: '张三',
    date: '2024-07-10 14:30:00',
  },
  {
    hash: 'b2c3d4e',
    type: 'fix',
    message: '修复提交历史图表加载问题',
    author: '李四',
    date: '2024-07-10 16:45:00',
  },
  {
    hash: 'c3d4e5f',
    type: 'docs',
    message: '更新项目文档和入门指南',
    author: '王五',
    date: '2024-07-09 10:20:00',
  },
  {
    hash: 'd4e5f6g',
    type: 'feat',
    message: '实现分支管理功能',
    author: '赵六',
    date: '2024-07-09 15:10:00',
  },
  {
    hash: 'e5f6g7h',
    type: 'fix',
    message: '修复移动端响应式布局',
    author: '张三',
    date: '2024-07-08 09:30:00',
  },
  {
    hash: 'f6g7h8i',
    type: 'style',
    message: '优化代码格式和样式',
    author: '李四',
    date: '2024-07-08 11:45:00',
  },
  {
    hash: 'g7h8i9j',
    type: 'feat',
    message: '添加 PR 审核统计功能',
    author: '王五',
    date: '2024-07-07 14:20:00',
  },
  {
    hash: 'h8i9j0k',
    type: 'refactor',
    message: '重构数据获取逻辑',
    author: '赵六',
    date: '2024-07-07 16:50:00',
  },
  {
    hash: 'i9j0k1l',
    type: 'fix',
    message: '修复日期选择器时区问题',
    author: '张三',
    date: '2024-07-06 10:15:00',
  },
  {
    hash: 'j0k1l2m',
    type: 'docs',
    message: '添加 API 文档',
    author: '李四',
    date: '2024-07-06 13:30:00',
  },
  {
    hash: 'k1l2m3n',
    type: 'feat',
    message: '实现团队协作功能',
    author: '王五',
    date: '2024-07-05 09:45:00',
  },
  {
    hash: 'l2m3n4o',
    type: 'fix',
    message: '修复图表数据更新问题',
    author: '赵六',
    date: '2024-07-05 14:20:00',
  },
  {
    hash: 'm3n4o5p',
    type: 'feat',
    message: '添加搜索和筛选功能',
    author: '张三',
    date: '2024-07-04 11:30:00',
  },
  {
    hash: 'n4o5p6q',
    type: 'style',
    message: '更新主题色和图标',
    author: '李四',
    date: '2024-07-04 15:45:00',
  },
  {
    hash: 'o5p6q7r',
    type: 'refactor',
    message: '优化组件性能',
    author: '王五',
    date: '2024-07-03 10:20:00',
  },
  {
    hash: 'p6q7r8s',
    type: 'fix',
    message: '修复认证状态持久化',
    author: '赵六',
    date: '2024-07-03 13:10:00',
  },
  {
    hash: 'q7r8s9t',
    type: 'feat',
    message: '添加通知系统',
    author: '张三',
    date: '2024-07-02 09:50:00',
  },
  {
    hash: 'r8s9t0u',
    type: 'docs',
    message: '编写开发指南',
    author: '李四',
    date: '2024-07-02 14:30:00',
  },
  {
    hash: 's9t0u1v',
    type: 'fix',
    message: '修复导入导出功能',
    author: '王五',
    date: '2024-07-01 11:15:00',
  },
  {
    hash: 't0u1v2w',
    type: 'feat',
    message: '实现数据可视化图表',
    author: '赵六',
    date: '2024-07-01 16:40:00',
  },
];

// 合并请求
export const pullRequests: PullRequest[] = [
  {
    id: 1,
    title: '添加多仓库支持',
    author: '张三',
    status: 'pending',
    createdAt: '2024-07-09 10:00:00',
    reviewers: ['李四', '王五'],
  },
  {
    id: 2,
    title: '优化仪表板性能',
    author: '李四',
    status: 'approved',
    createdAt: '2024-07-08 14:30:00',
    reviewers: ['张三', '赵六'],
  },
  {
    id: 3,
    title: '重构用户权限系统',
    author: '王五',
    status: 'changes_requested',
    createdAt: '2024-07-07 09:15:00',
    reviewers: ['李四', '赵六'],
  },
  {
    id: 4,
    title: '添加实时数据同步',
    author: '赵六',
    status: 'approved',
    createdAt: '2024-07-06 16:00:00',
    reviewers: ['张三', '王五'],
  },
  {
    id: 5,
    title: '修复国际化文本显示',
    author: '张三',
    status: 'pending',
    createdAt: '2024-07-05 11:45:00',
    reviewers: ['李四'],
  },
  {
    id: 6,
    title: '升级依赖版本',
    author: '李四',
    status: 'approved',
    createdAt: '2024-07-04 13:20:00',
    reviewers: ['王五', '赵六'],
  },
];

// 团队成员
export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: '张三',
    avatar: 'ZS',
    role: '前端开发',
    email: 'zhangsan@example.com',
    weeklyCommits: [3, 5, 2, 4, 6, 1, 0], // 周一到周日
  },
  {
    id: 2,
    name: '李四',
    avatar: 'LS',
    role: '后端开发',
    email: 'lisi@example.com',
    weeklyCommits: [2, 4, 3, 5, 2, 3, 1],
  },
  {
    id: 3,
    name: '王五',
    avatar: 'WW',
    role: '产品经理',
    email: 'wangwu@example.com',
    weeklyCommits: [1, 2, 1, 3, 2, 4, 0],
  },
  {
    id: 4,
    name: '赵六',
    avatar: 'ZL',
    role: 'UI设计',
    email: 'zhaoliu@example.com',
    weeklyCommits: [4, 3, 5, 2, 4, 2, 1],
  },
];

// 统计数字
export const statistics: Statistics = {
  totalCommits: commits.length,
  totalPRs: pullRequests.length,
  averageReviewTime: '4.2 小时',
  completionRate: 85,
};