import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CoachStage, CoachVideo, Phone, PlayButton, reveal, softSpring, spring } from '../components/bits'
import { CLIPS, FOODS, GOALS, clipUrl, type Coach, type Shot } from '../site'

function Hero() {
  const reduce = useReducedMotion()
  const lines = ['Your coach,', 'in every set']
  return (
    <section className="hero wrap">
      <div className="hero-copy">
        <h1 className="display-1 hero-title">
          {lines.map((l, i) => (
            <motion.span
              key={l}
              className="line"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...softSpring, delay: 0.1 + i * 0.09 }}
            >
              {l}
            </motion.span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45, duration: 0.5 }}>
          <p className="lead">
            Atomic Fitness plans your training week around your goal, your free days and the gear you have. A 3D coach
            shows you every lift before you do it.
          </p>
          <div className="actions">
            <PlayButton />
            <Link to="/features" className="btn btn-quiet">See what’s inside</Link>
          </div>
          <p className="muted small">Free on Android. No account needed.</p>
        </motion.div>
      </div>

      <div className="hero-media">
        {/* The one orchestrated moment: the coach opens out of a smaller frame. */}
        <motion.div
          initial={reduce ? false : { clipPath: 'inset(10% 14% 10% 14%)', opacity: 0 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          transition={{ ...softSpring, delay: 0.2 }}
        >
          <CoachStage id="back-squat" label="3D coach doing a barbell back squat" />
        </motion.div>
        <motion.p className="media-caption" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          <strong>Barbell back squat</strong>
          <span>Quads, Glutes</span>
        </motion.p>
      </div>
    </section>
  )
}

const STEPS = [
  {
    title: 'Set up your plan',
    body: 'Tell the app your goal, how many days you can train, how long you have, your equipment and any injuries. You get a weekly plan with a starting weight for every exercise.',
  },
  {
    title: 'Train with the coach',
    body: 'Watch the lift, then do your sets. The rest timer keeps running with the screen off, a voice tells you when to go again, and last time’s numbers are on screen.',
  },
  {
    title: 'Recover',
    body: 'The recovery map shows which muscles are still tired from your sets. Lighter weeks are built into the plan.',
  },
  {
    title: 'Get stronger',
    body: 'Charts track every lift and your personal bests. When it’s time to add weight, the app tells you.',
  },
]

function Steps() {
  return (
    <section className="steps wrap" aria-labelledby="steps-title">
      <motion.h2 id="steps-title" className="display-2 section-title" {...reveal()}>How a week works</motion.h2>
      <ol className="step-list">
        {STEPS.map((s, i) => (
          <motion.li key={s.title} {...reveal(i)}>
            <span className="step-num" aria-hidden="true">{i + 1}</span>
            <h3 className="display-3">{s.title}</h3>
            <p>{s.body}</p>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

const SCREENS: { shot: Shot; alt: string; tilt: number }[] = [
  { shot: 'rec', alt: 'Recovery map showing tired and recovering muscles', tilt: -7 },
  { shot: 'food1', alt: 'Food diary with calories left, macros, water and breakfast', tilt: 0 },
  { shot: 'prog1', alt: 'Progress screen with a strength chart and body weight', tilt: 7 },
]

function AppScreens() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  // The phones start stacked and fan out as the section reaches the middle of the screen.
  const spread = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.25, 1])
  return (
    <section ref={ref} className="screens wrap" aria-labelledby="screens-title">
      <motion.div className="screens-copy" {...reveal()}>
        <h2 id="screens-title" className="display-2">Training, food and progress in one place</h2>
        <p className="lead">
          Your workouts, meals and body weight sit in the same app, so the plan and your food targets work from the
          same numbers.
        </p>
        <ul className="ticks">
          <li>Calories and macros set from your body and goal</li>
          <li>Charts and personal bests for every lift</li>
          <li>A recovery map that shows which muscles are fresh</li>
        </ul>
        <Link to="/features" className="text-link">See all features</Link>
      </motion.div>
      <div className="screens-fan">
        {SCREENS.map((s, i) => (
          <FanPhone key={s.shot} {...s} offset={i - 1} spread={spread} />
        ))}
      </div>
    </section>
  )
}

function FanPhone({ shot, alt, tilt, offset, spread }: (typeof SCREENS)[number] & { offset: number; spread: MotionValue<number> }) {
  const x = useTransform(spread, (v) => `${offset * 62 * v}%`)
  const rotate = useTransform(spread, (v) => tilt * v)
  return (
    <motion.div className={`fan-phone${offset === 0 ? ' is-front' : ''}`} style={{ x, rotate }}>
      <Phone shot={shot} alt={alt} />
    </motion.div>
  )
}

function CoachShowcase() {
  const [coach, setCoach] = useState<Coach>('woman')
  return (
    <section className="stage" aria-labelledby="coach-title">
      <div className="wrap">
        <motion.div className="stage-head" {...reveal()}>
          <div>
            <h2 id="coach-title" className="display-2">See the lift before you try it</h2>
            <p className="lead">
              Every exercise has a 3D demo, with the muscles it works and short tips on form. Pick a female or a
              male coach.
            </p>
          </div>
          <div className="segmented" role="radiogroup" aria-label="Coach">
            {(['woman', 'man'] as const).map((c) => (
              <button key={c} role="radio" aria-checked={coach === c} onClick={() => setCoach(c)}>
                {coach === c && <motion.span layoutId="coach-pill" className="segmented-pill" transition={spring} />}
                <span className="segmented-label">{c === 'woman' ? 'Female coach' : 'Male coach'}</span>
              </button>
            ))}
          </div>
        </motion.div>
        <ul className="clip-grid">
          {CLIPS.map((c, i) => (
            <motion.li key={c.id} className="clip" {...reveal(i % 3, 48)}>
              <div className="clip-frame">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={coach}
                    className="clip-media"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    <CoachVideo src={clipUrl(coach, c.id)} label={`3D coach doing a ${c.name.toLowerCase()}`} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="clip-label">
                <strong>{c.name}</strong>
                <span>{c.muscles.join(', ')}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Goals() {
  const strip = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = strip.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 })
  }
  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  // One page of cards per press; scroll-snap lands it on a card edge.
  const page = (dir: 1 | -1) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth, behavior: reduce ? 'auto' : 'smooth' })

  return (
    <section className="goals wrap" aria-labelledby="goals-title">
      <motion.div className="goals-head" {...reveal()}>
        <div className="section-head">
          <h2 id="goals-title" className="display-2">Built around your goal</h2>
          <p className="lead">
            Beginner or advanced, at home or in the gym. Pick up to three goals, like building muscle and losing fat,
            and the plan makes room for each.
          </p>
        </div>
        <div className="strip-nav">
          <button className="strip-btn" aria-label="Previous goals" aria-controls="goal-strip" disabled={edge.start} onClick={() => page(-1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button className="strip-btn" aria-label="Next goals" aria-controls="goal-strip" disabled={edge.end} onClick={() => page(1)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </motion.div>
      <ul id="goal-strip" ref={strip} className="goal-strip" onScroll={update} aria-label="Goals you can pick in the app">
        {GOALS.map((g, i) => (
          <motion.li key={g.photo} className="goal" {...reveal(i % 4)}>
            <div className="goal-photo">
              <img src={`/media/photos/${g.photo}.webp`} alt="" width={600} height={400} loading="lazy" />
            </div>
            <div className="goal-text">
              <strong>{g.label}</strong>
              <span>{g.line}</span>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function FoodWall() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const reduce = useReducedMotion()
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ['-11%', '-11%'] : ['0%', '-22%'])
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ['-11%', '-11%'] : ['-22%', '0%'])
  const half = Math.ceil(FOODS.length / 2)
  const rows = [FOODS.slice(0, half), FOODS.slice(half)]
  return (
    <section ref={ref} className="food" aria-labelledby="food-title">
      <motion.div className="wrap food-copy" {...reveal()}>
        <h2 id="food-title" className="display-2">Food you know, with photos</h2>
        <p className="lead">
          Biryani, daal and karahi sit next to salmon and salads, each with a photo. Scan a barcode for anything packaged,
          or add your own meals. When your weight trend says it’s time, the app suggests new targets.
        </p>
      </motion.div>
      <div className="food-rows" aria-hidden="true">
        {rows.map((row, i) => (
          <motion.ul key={i} className="food-row" style={{ x: i ? x2 : x1 }}>
            {row.map(([id, name]) => (
              <li key={id}>
                <img src={`/media/food/${id}.webp`} alt="" loading="lazy" width={240} height={240} />
                <span>{name}</span>
              </li>
            ))}
          </motion.ul>
        ))}
      </div>
    </section>
  )
}

function Privacy() {
  return (
    <section className="privacy wrap" aria-labelledby="privacy-title">
      <motion.h2 id="privacy-title" className="display-2" {...reveal()}>No account needed</motion.h2>
      <div className="privacy-facts">
        <motion.p {...reveal(0)}>
          <strong>Your data stays on your phone</strong> Workouts, food, measurements and progress photos are kept on
          your device.
        </motion.p>
        <motion.p {...reveal(1)}>
          <strong>It works offline</strong> Train in a basement gym or on a flight. Nothing waits for a connection.
        </motion.p>
        <motion.p {...reveal(2)}>
          <strong>Your watch counts too</strong> Steps from Samsung Health, Google Fit, Fitbit and other apps reach the
          app through Health Connect.
        </motion.p>
      </div>
      <a className="text-link" href="/privacy">Read the privacy policy</a>
    </section>
  )
}

function PlusTeaser() {
  return (
    <section className="wrap plus-teaser">
      <motion.div className="plus-card" {...reveal()}>
        <div>
          <h2 className="display-3">Atomic Fitness Plus</h2>
          <p>
            Every exercise, your own workouts and supersets, body tracking and your full history. Monthly or yearly
            through Google Play, and you can cancel any time.
          </p>
        </div>
        <Link to="/plus" className="btn btn-quiet">See what’s in Plus</Link>
      </motion.div>
    </section>
  )
}

function Closing() {
  return (
    <section className="closing">
      <div className="wrap closing-inner">
        <motion.p
          className="closing-tag"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={softSpring}
        >
          Rise, Grind, Shine!
        </motion.p>
        <motion.div className="closing-inner" {...reveal(2, 16)}>
          <p className="lead">Your plan is a few questions away.</p>
          <PlayButton />
        </motion.div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Steps />
      <CoachShowcase />
      <AppScreens />
      <Goals />
      <FoodWall />
      <Privacy />
      <PlusTeaser />
      <Closing />
    </>
  )
}
