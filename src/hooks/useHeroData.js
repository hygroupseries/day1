/**
 * Hero 数据管理 Hook
 * @description 管理天气和历史事件数据的获取和状态
 */

import { useState, useEffect } from 'react'
import { weatherApi, historyApi } from '@/network'

export const useHeroData = () => {
  const [weather, setWeather] = useState({
    data: null,
    loading: true,
    error: null
  })
  
  const [history, setHistory] = useState({
    data: null,
    loading: true,
    error: null
  })

  // 获取天气数据
  const fetchWeather = async () => {
    try {
      setWeather(prev => ({ ...prev, loading: true, error: null }))
      const result = await weatherApi.getCurrentWeather()
      
      if (result.success) {
        setWeather({
          data: result.data,
          loading: false,
          error: null
        })
      } else {
        setWeather({
          data: null,
          loading: false,
          error: result.error
        })
      }
    } catch (err) {
      console.error('Weather fetch error:', err)
      setWeather({
        data: null,
        loading: false,
        error: '获取天气失败'
      })
    }
  }

  // 获取历史事件数据
  const fetchHistory = async () => {
    try {
      setHistory(prev => ({ ...prev, loading: true, error: null }))
      const result = await historyApi.getTodayEvents()
      
      if (result.success) {
        setHistory({
          data: result.data,
          loading: false,
          error: null
        })
      } else {
        setHistory({
          data: null,
          loading: false,
          error: result.error
        })
      }
    } catch (err) {
      console.error('History fetch error:', err)
      setHistory({
        data: null,
        loading: false,
        error: '获取历史事件失败'
      })
    }
  }

  // 组件挂载时获取数据
  useEffect(() => {
    fetchWeather()
    fetchHistory()
  }, [])

  return {
    weather,
    history,
    refetch: {
      weather: fetchWeather,
      history: fetchHistory
    }
  }
}
