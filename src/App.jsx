import {
  AvatarHero,
  SocialStrip,
  ResumeTimeline,
  PortfolioGallery,
  ContactSection,
  GlobalFooter
} from './components/sections/index.jsx'

/**
 * 主应用组件 - 极简干净的组合
 */
function App() {
  return (
    <main className="min-h-screen">
      <AvatarHero />
      <SocialStrip />
      <ResumeTimeline />
      <PortfolioGallery />
      <ContactSection />
      <GlobalFooter />
    </main>
  )
}

export default App
