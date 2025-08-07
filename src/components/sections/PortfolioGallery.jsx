import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { AnimatedSection, Card, Badge, LinkButton } from '@/components/ui/index.jsx'

/**
 * 作品集数据
 */
const portfolioData = [
  {
    id: '1',
    emoji: '🎨',
    title: '设计系统平台',
    description: '基于 Figma 设计稿构建的完整设计系统，包含组件库和设计规范。',
    tags: ['React', 'TypeScript', 'TailwindCSS'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  },
  {
    id: '2',
    emoji: '🛒',
    title: '电商管理后台',
    description: '现代化的电商管理后台系统，支持商品管理、订单处理、数据分析等功能。',
    tags: ['Vue.js', 'Node.js', 'MongoDB'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  },
  {
    id: '3',
    emoji: '📱',
    title: '移动端应用',
    description: '跨平台移动应用，使用 React Native 开发，支持 iOS 和 Android。',
    tags: ['React Native', 'Redux', 'Firebase'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  },
  {
    id: '4',
    emoji: '📊',
    title: '数据可视化平台',
    description: '基于 D3.js 的数据可视化平台，支持多种图表类型和实时数据更新。',
    tags: ['D3.js', 'React', 'WebSocket'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  },
  {
    id: '5',
    emoji: '🎓',
    title: '在线教育平台',
    description: '支持直播、录播、互动等多种教学模式的在线教育平台。',
    tags: ['Next.js', 'WebRTC', 'PostgreSQL'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  },
  {
    id: '6',
    emoji: '🤖',
    title: 'AI 聊天机器人',
    description: '基于 OpenAI API 的智能聊天机器人，支持多轮对话和上下文理解。',
    tags: ['Python', 'OpenAI', 'FastAPI'],
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/'
  }
]

/**
 * 05 - 作品集网格
 */
export const PortfolioGallery = () => {
  return (
    <AnimatedSection className="section-spacing bg-neutral-100" delay={0.8}>
      <div className="container">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ## 作品集
        </motion.h2>
        
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 
              }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Card className="h-full overflow-hidden bg-white border-neutral-200 hover:border-neutral-300 hover:shadow-md transition-all duration-200">
                {/* 项目表情 */}
                <div className="p-6 pb-4">
                  <div className="text-4xl mb-4">{project.emoji}</div>
                  
                  <h3 className="text-xl font-bold text-neutral-900 mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-neutral-600 mb-4 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  
                  {/* 技术标签 */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="default" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* 项目链接 */}
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <LinkButton
                        href={project.githubUrl}
                        variant="link"
                        size="sm"
                        external
                        className="text-neutral-600 hover:text-neutral-900 p-0"
                      >
                        代码
                      </LinkButton>
                    )}
                    
                    {project.demoUrl && (
                      <LinkButton
                        href={project.demoUrl}
                        variant="link"
                        size="sm"
                        external
                        className="text-neutral-600 hover:text-neutral-900 p-0"
                      >
                        演示
                      </LinkButton>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
