/**
 * 网络工具函数
 * @description 包含错误处理、URL 构建等常用工具函数
 */

/**
 * 网络错误类型
 */
export class NetworkError extends Error {
  constructor(message, status, response) {
    super(message)
    this.name = 'NetworkError'
    this.status = status
    this.response = response
  }
}

/**
 * 错误处理函数
 */
export const handleNetworkError = (error) => {
  // TODO: 实现具体的错误处理逻辑
  console.error('Network error:', error)
  
  if (error.name === 'TimeoutError') {
    return { message: '请求超时，请重试', type: 'timeout' }
  }
  
  if (error.name === 'HTTPError') {
    return { message: '网络请求失败', type: 'http', status: error.response?.status }
  }
  
  return { message: '网络连接异常', type: 'unknown' }
}

/**
 * URL 构建工具
 */
export const buildUrl = (base, path, params = {}) => {
  // TODO: 实现 URL 构建逻辑
  const url = new URL(path, base)
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value))
    }
  })
  
  return url.toString()
}

/**
 * 请求参数处理
 */
export const normalizeParams = (params) => {
  // TODO: 实现参数标准化逻辑
  const normalized = {}
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      normalized[key] = value
    }
  })
  
  return normalized
}

/**
 * 天气代码映射
 * @description 将 Open-Meteo 的天气代码转换为可读的天气描述和图标
 */
export const getWeatherInfo = (weatherCode) => {
  const weatherMap = {
    0: { description: '晴朗', icon: '☀️', className: 'text-yellow-500' },
    1: { description: '大部晴朗', icon: '🌤️', className: 'text-yellow-400' },
    2: { description: '部分多云', icon: '⛅', className: 'text-gray-500' },
    3: { description: '阴天', icon: '☁️', className: 'text-gray-600' },
    45: { description: '雾', icon: '🌫️', className: 'text-gray-400' },
    48: { description: '霜雾', icon: '🌫️', className: 'text-blue-300' },
    51: { description: '小雨', icon: '🌦️', className: 'text-blue-500' },
    53: { description: '中雨', icon: '🌧️', className: 'text-blue-600' },
    55: { description: '大雨', icon: '🌧️', className: 'text-blue-700' },
    61: { description: '小雨', icon: '🌦️', className: 'text-blue-500' },
    63: { description: '中雨', icon: '🌧️', className: 'text-blue-600' },
    65: { description: '大雨', icon: '🌧️', className: 'text-blue-700' },
    71: { description: '小雪', icon: '🌨️', className: 'text-blue-300' },
    73: { description: '中雪', icon: '❄️', className: 'text-blue-400' },
    75: { description: '大雪', icon: '❄️', className: 'text-blue-500' },
    80: { description: '阵雨', icon: '🌦️', className: 'text-blue-500' },
    81: { description: '中阵雨', icon: '🌧️', className: 'text-blue-600' },
    82: { description: '大阵雨', icon: '⛈️', className: 'text-blue-700' },
    95: { description: '雷暴', icon: '⛈️', className: 'text-purple-600' },
    96: { description: '雷暴伴雹', icon: '⛈️', className: 'text-purple-700' },
    99: { description: '强雷暴伴雹', icon: '⛈️', className: 'text-purple-800' }
  }
  
  return weatherMap[weatherCode] || { 
    description: '未知', 
    icon: '❓', 
    className: 'text-gray-500' 
  }
}
