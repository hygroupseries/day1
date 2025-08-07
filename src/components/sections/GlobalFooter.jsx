import { AnimatedSection } from '@/components/ui/index.jsx'

/**
 * 07 - 全局页脚
 */
export const GlobalFooter = () => {
  const currentYear = new Date().getFullYear()
  
  return (
    <AnimatedSection 
      className="section-spacing bg-neutral-900 text-white" 
      delay={1.2}
    >
      <div className="container text-center">
        {/* 头像和姓名 */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">👤</span>
          </div>
          <h3 className="text-xl font-bold mb-2">张三</h3>
          <p className="text-neutral-400">全栈开发工程师</p>
        </div>
        
        {/* 简介 */}
        <div className="max-w-2xl mx-auto mb-8">
          <p className="text-neutral-300 leading-relaxed">
            专注于现代 Web 开发，热爱设计系统和用户体验。 
            致力于创造优雅、高效的数字产品，让技术服务于美好生活。
          </p>
        </div>
        
        {/* 版权信息 */}
        <div className="footer-meta border-t border-neutral-800 pt-8">
          <p className="text-neutral-400 text-sm mb-2">
            © {currentYear} 张三. All rights reserved.
          </p>
          
          <div className="text-xs text-neutral-500 space-x-2">
            <span>京ICP备12345678号</span>
            <span>•</span>
            <span>Made with China</span>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
