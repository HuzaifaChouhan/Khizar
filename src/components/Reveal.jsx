import { m } from 'framer-motion'

/**
 * Scroll-triggered reveal wrapper. Fades and lifts its content once when it
 * enters the viewport. Motion is reduced automatically for users who prefer it.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  )
}
