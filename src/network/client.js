/**
 * HTTP 客户端配置
 * @description 基于 ky 的 HTTP 客户端，包含请求/响应拦截器
 */

import ky from 'ky'

/**
 * 默认配置
 */
const defaultOptions = {
  timeout: 10000,
  retry: 2,
  prefixUrl: import.meta.env.VITE_API_BASE_URL || '',
  headers: {
    'Content-Type': 'application/json'
  }
}

/**
 * 创建 HTTP 客户端实例
 */
export const httpClient = ky.create({
  ...defaultOptions,
  
  hooks: {
    beforeRequest: [
      request => {
        // 在此添加请求拦截逻辑
        // 例如：添加认证 token、日志记录等
        if (import.meta.env.DEV) {
          console.log(`[HTTP] ${request.method} ${request.url}`)
        }
      }
    ],
    
    afterResponse: [
      async (request, options, response) => {
        // 在此添加响应拦截逻辑
        // 例如：错误处理、响应格式化等
        if (!response.ok) {
          if (import.meta.env.DEV) {
            console.error(`[HTTP Error] ${response.status} ${response.statusText}`)
          }
        }
        return response
      }
    ],
    
    beforeError: [
      error => {
        // 在此添加错误处理逻辑
        if (import.meta.env.DEV) {
          console.error('[HTTP Error]', error)
        }
        return error
      }
    ]
  }
})

/**
 * 导出配置
 */
export { defaultOptions }
