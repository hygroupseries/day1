import { clsx } from 'clsx'
import { tv } from 'tailwind-variants'

/**
 * 类名合并工具
 */
export const cn = (...classes) => clsx(classes)

/**
 * 创建变体组件的工具
 */
export const createVariants = tv

/**
 * 格式化日期
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long'
  })
}

/**
 * 截取文本
 */
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}
