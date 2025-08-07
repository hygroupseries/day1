import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, MapPin, Mail, Clock } from 'lucide-react'
import { AnimatedSection, Button, Card } from '@/components/ui/index.jsx'

/**
 * 06 - 联系我表单区域
 */
export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // 处理表单提交 - 这里可以集成邮件服务
    console.log('Form submitted:', formData)
    alert('消息已发送！（演示功能）')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }
  
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }
  
  return (
    <AnimatedSection className="section-spacing bg-white" delay={1.0}>
      <div className="container">
        <motion.h2 
          className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          ## 联系我
        </motion.h2>
        
        <motion.p 
          className="text-lg text-neutral-600 mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          如果您有任何问题或合作意向，欢迎随时联系我
        </motion.p>
        
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* 联系信息 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-neutral-900 mb-8">
              ### 联系方式
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-neutral-600" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900 mb-1">邮箱</h4>
                  <a 
                    href="mailto:hello@example.com"
                    className="text-neutral-600 hover:text-neutral-900 transition-colors"
                  >
                    hello@example.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-neutral-600" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900 mb-1">地址</h4>
                  <p className="text-neutral-600">
                    北京市朝阳区
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-neutral-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-neutral-600" />
                </div>
                <div>
                  <h4 className="font-medium text-neutral-900 mb-1">工作时间</h4>
                  <p className="text-neutral-600">
                    周一至周五 9:00-18:00
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* 联系表单 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label 
                    htmlFor="name" 
                    className="block text-sm font-medium text-neutral-700 mb-2"
                  >
                    姓名
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                    placeholder="请输入您的姓名"
                  />
                </div>
                
                <div>
                  <label 
                    htmlFor="email" 
                    className="block text-sm font-medium text-neutral-700 mb-2"
                  >
                    邮箱
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                    placeholder="请输入您的邮箱"
                  />
                </div>
              </div>
              
              <div>
                <label 
                  htmlFor="subject" 
                  className="block text-sm font-medium text-neutral-700 mb-2"
                >
                  主题
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors bg-white"
                  placeholder="请输入主题"
                />
              </div>
              
              <div>
                <label 
                  htmlFor="message" 
                  className="block text-sm font-medium text-neutral-700 mb-2"
                >
                  消息
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none bg-white"
                  placeholder="请告诉我您想聊什么..."
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white border-0"
                size="lg"
              >
                发送消息
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}
