import { CustomCursor } from './components/CustomCursor'
import { Logo } from './components/Logo'
import { Caption } from './components/Caption'
import { HeaderNav } from './components/HeaderNav'
import { ProductInfo } from './components/ProductInfo'
import { ViewButton } from './components/ViewButton'
import { VideoBackground } from './components/VideoBackground'
import { WhiteOverlay } from './components/WhiteOverlay'
import { Footer } from './components/Footer'
import { BlackPanel } from './components/BlackPanel'
import { useScrollDriver } from './hooks/useScrollDriver'
import { useIsTouchDevice, useViewport } from './hooks/useViewport'

export default function App() {
  useScrollDriver(true)
  const isTouch = useIsTouchDevice()
  const { isDesktop } = useViewport()
  const hideCursor = isDesktop && !isTouch

  return (
    <div
      id="scroll-spacer"
      className="relative select-none bg-white"
      style={{
        height: '500vh',
        cursor: hideCursor ? 'none' : 'auto',
      }}
    >
      <CustomCursor />
      <Logo />
      <Caption />
      <HeaderNav />
      <ProductInfo />
      <ViewButton />
      <VideoBackground />
      <BlackPanel />
      <WhiteOverlay />
      <Footer />
    </div>
  )
}
