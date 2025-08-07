import { useState, useEffect } from 'react'

/**
 * 响应式断点 Hook
 */
export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState('mobile')
  
  useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth
      if (width >= 1024) setBreakpoint('desktop')
      else if (width >= 768) setBreakpoint('tablet')
      else setBreakpoint('mobile')
    }
    
    updateBreakpoint()
    window.addEventListener('resize', updateBreakpoint)
    return () => window.removeEventListener('resize', updateBreakpoint)
  }, [])
  
  return breakpoint
}

/**
 * 滚动位置 Hook
 */
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0)
  
  useEffect(() => {
    const updateScrollY = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', updateScrollY)
    return () => window.removeEventListener('scroll', updateScrollY)
  }, [])
  
  return scrollY
}
