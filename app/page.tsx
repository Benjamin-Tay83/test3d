import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Philosophy from '@/components/Philosophy'
import Differentiators from '@/components/Differentiators'
import Vision from '@/components/Vision'
import Promise from '@/components/Promise'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { MouseProvider } from '@/components/MouseTracker'
import FloatingCompanyLayer from '@/components/FloatingCompanyLayer'
import CenterParticleBurst from '@/components/CenterParticleBurst'

const SceneCanvas = dynamic(
  () => import('@/components/SceneCanvas'),
  { ssr: false }
)

export default function Home() {
  return (
    <MouseProvider>
      <div id="page-root">
        <main>
          <Navbar />
          <Hero />
          <Philosophy />
          <Differentiators />
          <Vision />
          <Promise />
          <Contact />
          <Footer />
        </main>
        <CenterParticleBurst />
        <FloatingCompanyLayer />
        <SceneCanvas />
      </div>
    </MouseProvider>
  )
}
