/**
 * 个人信息数据
 */
export const personalData = {
  name: '张三',
  tagline: '热爱技术的全栈开发者，专注于创造有意义的数字体验',
  avatar: '/avatar-placeholder.jpg',
  email: 'hello@example.com',
  location: '北京, 中国'
}

/**
 * 社交媒体链接
 */
export const socialLinks = [
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com',
    icon: 'Github'
  },
  {
    id: 'twitter',
    name: 'Twitter',
    url: 'https://twitter.com',
    icon: 'Twitter'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn', 
    url: 'https://linkedin.com',
    icon: 'Linkedin'
  },
  {
    id: 'email',
    name: 'Email',
    url: 'mailto:hello@example.com',
    icon: 'Mail'
  }
]

/**
 * 履历时间线数据
 */
export const timelineData = [
  {
    id: '1',
    date: '2023-01',
    title: '高级前端工程师',
    company: '科技公司 A',
    description: '负责大型 React 应用的架构设计与开发，优化性能，提升用户体验。',
    type: 'work'
  },
  {
    id: '2',
    date: '2022-06',
    title: '全栈开发工程师',
    company: '创业公司 B',
    description: '从零构建产品技术栈，包括前端、后端和部署流程。',
    type: 'work'
  },
  {
    id: '3',
    date: '2021-09',
    title: '计算机科学学士',
    company: '某知名大学',
    description: '专业排名前 10%，获得多项技术竞赛奖项。',
    type: 'education'
  }
]

/**
 * 作品集数据
 */
export const portfolioData = [
  {
    id: '1',
    title: '个人博客系统',
    description: '基于 Next.js 构建的全栈博客应用，支持 Markdown 编辑和评论系统。',
    image: '/project-placeholder-1.jpg',
    tags: ['Next.js', 'React', 'Node.js', 'MongoDB'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example/blog'
  },
  {
    id: '2',
    title: 'Task 管理应用',
    description: '响应式的任务管理工具，支持拖拽排序和团队协作功能。',
    image: '/project-placeholder-2.jpg',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example/tasks'
  },
  {
    id: '3',
    title: 'API 文档生成器',
    description: '自动化 API 文档生成工具，支持多种编程语言和框架。',
    image: '/project-placeholder-3.jpg',
    tags: ['Vue.js', 'Python', 'FastAPI', 'Docker'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example/api-docs'
  }
]
