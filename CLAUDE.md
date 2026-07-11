# 项目入职手册

## 项目概述

本项目是 Smart Git Dashboard，一个用于管理和展示 Git 仓库信息的智能仪表板应用。项目采用现代化的前端技术栈构建，旨在提供直观、高效的 Git 仓库管理体验。当前项目处于初始开发阶段，已搭建基础的开发环境和项目结构，未来将逐步添加更多 Git 相关功能和可视化展示。

## 技术栈约束

- 框架：Vite + React 19
- 语言：TypeScript 6.0
- 包管理器：npm
- 主要依赖：
  - react：^19.2.7
  - react-dom：^19.2.7
  - simple-git：^3.36.0
- 构建工具：Vite 8.1
- 开发工具：TypeScript、@types/react、@types/react-dom

## 目录结构与文件命名约定

- `src/` - 源代码主目录
  - `src/App.tsx` - 主应用组件
  - `src/main.tsx` - 应用入口文件
  - `src/style.css` - 全局样式文件
  - `src/vite-env.d.ts` - Vite 环境类型定义
  - `src/assets/` - 静态资源文件目录
- `public/` - 公共静态资源目录
  - `public/favicon.svg` - 网站图标
  - `public/icons.svg` - 图标资源
- 根目录文件：
  - `index.html` - HTML 入口文件
  - `package.json` - 项目依赖配置
  - `tsconfig.json` - TypeScript 配置
  - `.gitignore` - Git 忽略文件配置

## 核心代码铁律

1. "use client" 全项目不超过 3 个 - 严格限制客户端组件的使用，尽量保持组件的服务端渲染特性
2. 禁止用 useEffect 拉数据 - 所有数据获取必须通过合适的数据获取方式，避免在 useEffect 中进行异步数据请求
3. 保持组件的纯净化 - 组件应该专注于 UI 渲染，避免在组件内部包含过多业务逻辑
4. 合理使用 TypeScript - 充分利用类型系统，避免使用 any 类型，提供良好的类型安全保障

## 命名规范

- 组件文件使用 PascalCase 命名，如 `UserProfile.tsx`
- 普通工具文件使用 camelCase 命名，如 `dateUtils.ts`
- 常量使用 UPPER_SNAKE_CASE 命名，如 `MAX_RETRY_COUNT`
- CSS 类名使用 kebab-case 命名，如 `.dashboard-header`
- 接口和类型使用 PascalCase 命名，如 `GitStatus`
- 事件处理函数以 handle 开头，如 `handleSubmit`
- 布尔值变量以 is、has、should 等前缀开头，如 `isLoading`

## Git 协作与提交规范

- 提交信息使用清晰的描述格式，如：`feat: 添加新功能` 或 `fix: 修复 bug`
- 提交类型包括：feat（新功能）、fix（修复）、docs（文档）、style（格式）、refactor（重构）、test（测试）、chore（构建/工具）
- 保持提交粒度适中，一个提交只包含一个逻辑变更
- 提交前确保代码通过 TypeScript 类型检查和构建
- 合理使用分支管理，功能开发使用 feature 分支，修复使用 fix 分支

## 用户体验与性能指标

- 加载状态管理：为异步操作提供清晰的加载反馈
- 错误处理：实现友好的错误提示和边界处理
- 响应式设计：确保在不同屏幕尺寸下都有良好的显示效果
- 性能优化：避免不必要的重渲染，合理使用 React.memo 和 useMemo
- 可访问性：考虑无障碍访问需求，提供适当的 ARIA 标签
- 每个路由要有 loading.tsx 和 error.tsx - 虽然当前是单页应用，但未来扩展时需要遵循此原则

## 环境变量与安全

- 敏感信息必须通过环境变量管理，不要硬编码在代码中
- 环境变量文件应添加到 .gitignore 中，避免提交到仓库
- 使用 VITE_ 前缀的环境变量在客户端代码中使用
- 定期更新依赖版本，修复已知的安全漏洞
- 不要在前端代码中暴露 API 密钥或其他敏感凭证
- 对用户输入进行适当的验证和清理，防止 XSS 等安全问题

## AI 协作约定

每次修改代码前，AI必须先读一遍本文件。跨3个文件以上的改动，必须先列出计划给我确认。在进行任何重构或架构调整时，需要先讨论方案的可行性和潜在影响。代码修改后要确保不破坏现有功能，保持项目的稳定性。

## 常见已踩坑记录

1. recharts 必须在 "use client" 里用，否则报 window is not defined - 图表库依赖浏览器环境，需要在客户端组件中使用
2. simple-git 在浏览器环境中受限 - 注意 Git 操作可能需要后端支持或特定的环境配置
3. Vite 构建时的路径问题 - 确保静态资源路径配置正确，避免部署后资源找不到
4. TypeScript 类型声明文件 - 确保第三方库的类型声明正确配置
5. React 19 的新特性兼容性 - 注意新版本 React 的 API 变化，确保代码兼容性
6. 样式优先级问题 - 合理组织 CSS 结构，避免样式冲突和优先级问题
7. 组件状态管理 - 合理选择状态管理方案，避免过度使用 useState