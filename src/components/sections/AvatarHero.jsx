import { motion } from 'framer-motion'
import { AnimatedSection, WeatherInfo, HistoryToday } from '@/components/ui/index.jsx'
import { useHeroData } from '@/hooks'

/**
 * 01 - 头像英雄区域
 */
export const AvatarHero = () => {
  const { weather, history } = useHeroData()

  return (
    <AnimatedSection className="section-spacing text-center bg-white">
      <div className="container">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative inline-block mb-8"
        >
          {/* 头像 */}
          <div className="avatar-img w-24 h-24 sm:w-32 sm:h-32 mx-auto placeholder-image rounded-full mb-6">
            <span className="text-2xl">👤</span>
          </div>
        </motion.div>

        {/* 姓名和职位 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-4">
            张三
          </h1>
          <div className="text-lg sm:text-xl text-neutral-600 mb-6 space-y-1">
            <p>全栈开发工程师 / 设计系统专家 / 开源贡献者</p>
          </div>
          <p className="text-base sm:text-lg text-neutral-600 max-w-3xl mx-auto leading-relaxed mb-8">
            专注于现代 Web 开发，热爱设计系统和用户体验。擅长 React、TypeScript、TailwindCSS 等技术栈，
            致力于创造优雅、高效的数字产品。
          </p>

          {/* 天气和历史信息 */}
          <div className="flex flex-col items-center gap-4 mt-8">
            <WeatherInfo weather={weather} />
            <HistoryToday history={history} />
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
