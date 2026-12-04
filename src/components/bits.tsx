import { motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { PLAY_URL, clipUrl, type Coach, type Shot } from '../site'

// apple-design §4: critically damped (no overshoot) by default; nothing here follows a flick, so no bounce anywhere.
export const spring = { type: 'spring', bounce: 0, duration: 0.4 } as const
export const softSpring = { type: 'spring', bounce: 0, duration: 0.7 } as const

/**
 * Scroll reveal: rises into place once, the first time it is a third on screen. Critically damped, transform and
 * opacity only (apple-design §4, §11). With reduced motion, MotionConfig drops the rise and keeps the fade (§14).
 * `i` staggers siblings by 70 ms.
 */
export const reveal = (i = 0, y = 32) =>
  ({
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { ...softSpring, delay: i * 0.07 },
  }) as const

/** A phone showing one of the app's own screenshots (dark theme, to sit on the studio black). */
export function Phone({ shot, alt, className = '' }: { shot: Shot; alt: string; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <img src={`/media/shots/d_${shot}.webp`} alt={alt} width={720} height={1600} loading="lazy" decoding="async" />
    </div>
  )
}

/** Pressable link: scales down the instant it is pressed and springs back on release. */
export function PlayButton({ children = 'Get it on Google Play', quiet = false }: { children?: ReactNode; quiet?: boolean }) {
  return (
    <motion.a
      className={quiet ? 'btn btn-quiet' : 'btn btn-primary'}
      href={PLAY_URL}
      target="_blank"
      rel="noopener"
      whileTap={{ scale: 0.96 }}
      transition={spring}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
        <path fill="currentColor" d="M5 3.5v17c0 .8.9 1.3 1.6.8l13.6-8.5c.6-.4.6-1.3 0-1.7L6.6 2.7C5.9 2.2 5 2.7 5 3.5Z" />
      </svg>
      {children}
    </motion.a>
  )
}

/** Muted coach clip that plays only while on screen. With reduced motion it waits for a tap on its own button. */
export function CoachVideo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (inView && !reduce) v.play().catch(() => {})
    else v.pause()
  }, [inView, reduce, src])
  return (
    <>
      <video
        ref={ref}
        className={`coach-video ${className}`}
        src={src}
        aria-label={label}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {reduce && (
        <button
          className="video-toggle"
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
          onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
            <path fill="currentColor" d={playing ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M8 5v14l11-7z'} />
          </svg>
        </button>
      )}
    </>
  )
}

/** The rendered coach on its black stage, with a button to switch between the female and male coach. */
export function CoachStage({ id, label }: { id: string; label: string }) {
  const [coach, setCoach] = useState<Coach>('woman')
  return (
    <figure className="coach-stage">
      <CoachVideo key={coach} src={clipUrl(coach, id)} label={label} />
      <figcaption>
        <button onClick={() => setCoach(coach === 'woman' ? 'man' : 'woman')}>
          {coach === 'woman' ? 'Show the male coach' : 'Show the female coach'}
        </button>
      </figcaption>
    </figure>
  )
}
