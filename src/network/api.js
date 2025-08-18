/**
 * API 接口定义
 * @description 定义所有 API 接口，包括联系表单、作品集、访问统计等
 */

import ky from 'ky'
import { httpClient } from './client.js'

/**
 * 联系表单相关 API
 */
export const contactApi = {
  // 提交联系表单
  submit: async (data) => {
    // TODO: 实现联系表单提交逻辑
    // return httpClient.post('contact', { json: data }).json()
    console.log('Contact form submission:', data)
    return Promise.resolve({ success: true })
  }
}

/**
 * 作品集相关 API
 */
export const portfolioApi = {
  // 获取作品集列表
  getList: async () => {
    // TODO: 实现作品集数据获取逻辑
    // return httpClient.get('portfolio').json()
    console.log('Fetching portfolio list')
    return Promise.resolve([])
  },
  
  // 获取作品详情
  getDetail: async (id) => {
    // TODO: 实现作品详情获取逻辑
    // return httpClient.get(`portfolio/${id}`).json()
    console.log('Fetching portfolio detail:', id)
    return Promise.resolve({})
  }
}

/**
 * 访问统计相关 API
 */
export const analyticsApi = {
  // 记录页面访问
  trackPageView: async (page) => {
    // TODO: 实现页面访问统计逻辑
    // return httpClient.post('analytics/pageview', { json: { page } }).json()
    console.log('Tracking page view:', page)
    return Promise.resolve({ success: true })
  },
  
  // 记录事件
  trackEvent: async (event, data) => {
    // TODO: 实现事件统计逻辑
    // return httpClient.post('analytics/event', { json: { event, data } }).json()
    console.log('Tracking event:', event, data)
    return Promise.resolve({ success: true })
  }
}

/**
 * 历史上的今天 API
 * @description 使用 Muffinlabs API，支持 CORS，无需密钥
 */
export const historyApi = {
  // 获取今天的历史事件
  getTodayEvents: async () => {
    try {
      const today = new Date()
      const month = today.getMonth() + 1
      const day = today.getDate()
      
      const response = await ky.get(`https://history.muffinlabs.com/date/${month}/${day}`)
      const data = await response.json()
      
      return {
        success: true,
        data: {
          date: data.date,
          events: data.data?.Events?.slice(0, 3) || [], // 只取前3个重要事件
          births: data.data?.Births?.slice(0, 2) || [], // 只取前2个出生
          deaths: data.data?.Deaths?.slice(0, 2) || []  // 只取前2个逝世
        }
      }
    } catch (error) {
      console.error('Failed to fetch history events:', error)
      return {
        success: false,
        error: '获取历史事件失败'
      }
    }
  },
  
  // 获取指定日期的历史事件
  getDateEvents: async (month, day) => {
    try {
      const response = await ky.get(`https://history.muffinlabs.com/date/${month}/${day}`)
      const data = await response.json()
      
      return {
        success: true,
        data: {
          date: data.date,
          events: data.data?.Events || [],
          births: data.data?.Births || [],
          deaths: data.data?.Deaths || []
        }
      }
    } catch (error) {
      console.error('Failed to fetch history events:', error)
      return {
        success: false,
        error: '获取历史事件失败'
      }
    }
  }
}

/**
 * 天气 API
 * @description 使用 Open-Meteo API，支持 CORS，无需密钥
 */
export const weatherApi = {
  // 获取当前天气（默认北京）
  getCurrentWeather: async (latitude = 39.9042, longitude = 116.4074) => {
    try {
      const response = await ky.get('https://api.open-meteo.com/v1/forecast', {
        searchParams: {
          latitude,
          longitude,
          current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
          daily: 'weather_code,temperature_2m_max,temperature_2m_min',
          timezone: 'Asia/Shanghai',
          forecast_days: 1
        }
      })
      
      const data = await response.json()
      
      return {
        success: true,
        data: {
          current: {
            temperature: Math.round(data.current.temperature_2m),
            humidity: data.current.relative_humidity_2m,
            windSpeed: data.current.wind_speed_10m,
            weatherCode: data.current.weather_code
          },
          daily: {
            maxTemp: Math.round(data.daily.temperature_2m_max[0]),
            minTemp: Math.round(data.daily.temperature_2m_min[0]),
            weatherCode: data.daily.weather_code[0]
          }
        }
      }
    } catch (error) {
      console.error('Failed to fetch weather data:', error)
      return {
        success: false,
        error: '获取天气数据失败'
      }
    }
  },
  
  // 获取位置天气（预留功能）
  getLocationWeather: async () => {
    try {
      // 这里可以添加地理编码逻辑，暂时使用默认坐标
      return await weatherApi.getCurrentWeather()
    } catch (error) {
      console.error('Failed to fetch location weather:', error)
      return {
        success: false,
        error: '获取位置天气失败'
      }
    }
  }
}
