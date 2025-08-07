import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail, Globe } from 'lucide-react'
import { AnimatedSection, LinkButton } from '@/components/ui/index.jsx'

/**
 * 社交媒体数据
 */
const socialLinks = [
  { id: 'github', name: 'GitHub', url: 'https://github.com', icon: Github },
  { id: 'twitter', name: 'Twitter', url: 'https://twitter.com', icon: Twitter },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://linkedin.com', icon: Linkedin },
  { id: 'email', name: 'Email', url: 'mailto:hello@example.com', icon: Mail },
  { id: 'blog', name: 'Blog', url: 'https://blog.example.com', icon: Globe }
]

/**
 * 03 - 社交媒体链接条
 */
export const SocialStrip = () => {
  return (
    <AnimatedSection className="section-spacing bg-neutral-100" delay={0.4}>
      <div className="container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-4 flex-wrap"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon
            
            return (
              <motion.div
                key={social.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.6 + index * 0.1 
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LinkButton
                  href={social.url}
                  variant="ghost"
                  external={!social.url.startsWith('mailto:')}
                  className="flex items-center gap-2 px-4 py-2 text-neutral-600 hover:text-neutral-900 hover:bg-white transition-all duration-200 rounded-lg border border-transparent hover:border-neutral-200 hover:shadow-sm"
                  aria-label={social.name}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{social.name}</span>
                </LinkButton>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
