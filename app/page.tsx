import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Showcase from '@/components/Showcase'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

const BackgroundCanvas = dynamic(
  () => import('@/components/three/BackgroundCanvas'),
  { ssr: false }
)

export default function Home() {
  return (
    <>
      <BackgroundCanvas />
      <main>
        <Navbar />
        <Hero />
        <Features />
        <Showcase />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
