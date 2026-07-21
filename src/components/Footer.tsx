import { COPY } from '../config/copy'
import { useViewport } from '../hooks/useViewport'

/** Outro 页脚：版权与隐私 */
export function Footer() {
  const { isMobile } = useViewport()
  const labels = [COPY.footer.copyright, COPY.footer.privacy] as const

  return (
    <footer
      id="outro-footer"
      className="pointer-events-none fixed z-20 flex mix-blend-exclusion"
      style={{
        left: 16,
        bottom: isMobile ? 24 : 32,
        right: isMobile ? 16 : 'auto',
        gap: isMobile ? undefined : 80,
        justifyContent: isMobile ? 'space-between' : undefined,
        opacity: 0,
        width: isMobile ? 'calc(100% - 32px)' : 'auto',
      }}
    >
      {labels.map((label) => (
        <span
          key={label}
          className="uppercase text-white"
          style={{
            fontFamily: '"Inter Tight", sans-serif',
            fontWeight: 500,
            fontSize: isMobile ? 11 : 13,
            letterSpacing: '-0.02em',
          }}
        >
          {label}
        </span>
      ))}
    </footer>
  )
}
