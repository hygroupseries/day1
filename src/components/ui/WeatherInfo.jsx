/**
 * 天气信息组件
 * @description 显示当前天气信息，带加载动画
 */

import { motion } from 'framer-motion'
import { getWeatherInfo } from '@/network'

export const WeatherInfo = ({ weather }) => {
  if (weather.loading) {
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
        <span className="text-sm">获取天气中...</span>
      </motion.div>
    )
  }

  if (weather.error) {
    return (
      <motion.div 
        className="text-neutral-500 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        天气信息暂不可用
      </motion.div>
    )
  }

  if (!weather.data) return null

  const weatherInfo = getWeatherInfo(weather.data.current.weatherCode)

  return (
    <motion.div
      className="flex items-center gap-3 text-neutral-700"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <span className="text-2xl" title={weatherInfo.description}>
        {weatherInfo.icon}
      </span>
      <div className="flex items-center gap-2 text-sm">
        <span className="font-medium">
          {weather.data.current.temperature}°C
        </span>
        <span className="text-neutral-500">|</span>
        <span>{weatherInfo.description}</span>
        <span className="text-neutral-500">|</span>
        <span>湿度 {weather.data.current.humidity}%</span>
      </div>
    </motion.div>
  )
}
