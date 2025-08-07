import { motion } from 'framer-motion'
import { AnimatedSection } from '@/components/ui/index.jsx'

/**
 * 履历时间线数据
 */
const timelineData = [
  {
    id: '1',
    period: '2023 - 至今',
    title: '高级前端工程师',
    company: '某知名科技公司',
    location: '北京',
    description: '负责公司核心产品的前端架构设计和开发，带领团队完成多个重要项目。'
  },
  {
    id: '2',
    period: '2021 - 2023',
    title: '前端开发工程师',
    company: '某互联网公司',
    location: '上海',
    description: '参与电商平台的前端开发，负责用户界面优化和性能提升。'
  },
  {
    id: '3',
    period: '2019 - 2021',
    title: '初级前端工程师',
    company: '某创业公司',
    location: '深圳',
    description: '从零开始学习前端开发，参与公司产品的完整开发流程。'
  },
  {
    id: '4',
    period: '2015 - 2019',
    title: '计算机科学与技术',
    company: '某知名大学',
    location: '北京',
    description: '本科学习期间专注于 Web 开发和软件工程相关课程。'
  }
]

/**
 * 04 - 履历时间线
 */
export const ResumeTimeline = () => {
  return (
    <AnimatedSection className="section-spacing bg-white" delay={0.6}>
      <div className="container">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ## 个人履历
        </motion.h2>
        
        <div className="space-y-12">
          {timelineData.map((item, index) => (
            <motion.div
              key={item.id}
              className="timeline-item relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1
              }}
              viewport={{ once: true }}
            >
              {/* 时间标签 */}
              <div className="timeline-year mb-4">
                {item.period}
              </div>
              
              {/* 内容 */}
              <div className="bg-neutral-50 rounded-xl p-6 sm:p-8 border border-neutral-200 hover:border-neutral-300 hover:shadow-sm transition-all duration-200">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-2">
                  {item.title}
                </h3>
                
                <div className="text-neutral-600 mb-4 space-y-1">
                  <p className="font-medium">{item.company}</p>
                  <p className="text-sm">{item.location}</p>
                </div>
                
                <p className="text-neutral-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
