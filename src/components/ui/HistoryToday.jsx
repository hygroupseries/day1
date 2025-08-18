/**
 * 历史上的今天组件
 * @description 显示历史事件信息，带加载动画
 */

import { motion } from 'framer-motion'

export const HistoryToday = ({ history }) => {
  if (history.loading) {
    return (
      <motion.div 
        className="flex items-center gap-2 text-neutral-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="w-4 h-4 border-2 border-neutral-300 border-t-neutral-600 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <span className="text-sm">加载历史事件中...</span>
      </motion.div>
    )
  }

  if (history.error) {
    return (
      <motion.div 
        className="text-neutral-500 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        历史事件暂不可用
      </motion.div>
    )
  }

  if (!history.data || !history.data.events?.length) return null

  const todayEvent = history.data.events[0]

  return (
    <motion.div
      className="max-w-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl">📅</span>
        <div>
          <h3 className="text-sm font-medium text-neutral-800 mb-1">
            历史上的今天
          </h3>
          <p className="text-sm text-neutral-600 leading-relaxed">
            {todayEvent.year}年：{todayEvent.text}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
