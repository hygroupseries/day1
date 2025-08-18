import { motion } from 'framer-motion'
import { cn, createVariants } from '@/lib/utils.jsx'

/**
 * 按钮变体样式
 */
const buttonVariants = createVariants({
  base: "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2",
  variants: {
    variant: {
      primary: "bg-neutral-900 text-white hover:bg-neutral-800 focus:ring-neutral-900",
      secondary: "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 focus:ring-neutral-500",
      ghost: "hover:bg-neutral-100 focus:ring-neutral-500",
      link: "text-neutral-600 hover:text-neutral-900 underline-offset-4 hover:underline"
    },
    size: {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base", 
      lg: "px-6 py-3 text-lg"
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "md"
  }
})

/**
 * 按钮组件
 */
export const Button = ({ 
  children, 
  className, 
  variant, 
  size, 
  asChild = false,
  ...props 
}) => {
  const Component = asChild ? 'span' : 'button'
  
  return (
    <Component
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </Component>
  )
}

/**
 * 链接按钮组件
 */
export const LinkButton = ({ href, children, external = false, ...props }) => {
  const linkProps = external 
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}
    
  return (
    <Button asChild {...props}>
      <a href={href} {...linkProps}>
        {children}
      </a>
    </Button>
  )
}

/**
 * 动画容器组件
 */
export const AnimatedSection = ({ 
  children, 
  className,
  delay = 0,
  ...props 
}) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true, margin: "-100px" }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  )
}

/**
 * 卡片组件
 */
export const Card = ({ children, className, hover = true, ...props }) => {
  const cardClasses = cn(
    "bg-white rounded-lg border border-neutral-200 overflow-hidden",
    hover && "transition-all duration-200 hover:shadow-md hover:border-neutral-300",
    className
  )
  
  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  )
}

/**
 * 徽章组件
 */
export const Badge = ({ children, variant = 'default', className, ...props }) => {
  const badgeClasses = cn(
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
    {
      'bg-neutral-100 text-neutral-800': variant === 'default',
      'bg-blue-100 text-blue-800': variant === 'blue',
      'bg-green-100 text-green-800': variant === 'green',
      'bg-purple-100 text-purple-800': variant === 'purple'
    },
    className
  )
  
  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  )
}

// 导出新增组件
export { WeatherInfo } from './WeatherInfo.jsx'
export { HistoryToday } from './HistoryToday.jsx'
