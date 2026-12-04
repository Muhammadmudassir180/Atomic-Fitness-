import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { CoachStage, Phone, PlayButton, reveal } from '../components/bits'
import type { Shot } from '../site'

const GROUPS: { id: string; title: string; intro: string; shot: Shot; clip?: string; alt: string; items: string[] }[] = [
  {
    id: 'workouts',
    title: 'Your workouts',
    intro: 'A plan built around your week, and a workout screen that keeps the session moving.',
    shot: 'home2',
    alt: 'Home screen with the next workout, Full Body A: 4 exercises, about 44 minutes, with the muscles it trains',
    items: [
      'Plans for beginners up to advanced lifters, at home or in the gym',
      'A starting weight for every exercise, and a clear signal when to add more',
      'Rest timer that keeps running with the screen off',
      'A voice that tells you when to start, rest and go again',
      'See what you lifted last time before every set',
      'Short on time or no equipment today? One tap adjusts the workout',
      'Lighter weeks are planned in, so you recover and keep progressing',
      'Plate calculator, supersets and notes',
      'Build your own workouts from the full exercise library',
    ],
  },
  {
    id: '3d',
    title: 'A 3D coach for every exercise',
    intro: 'Every exercise has a 3D demo, so you know how a lift should look before you load the bar.',
    shot: 'ex',
    clip: 'barbell-rdl',
    alt: '3D coach doing a barbell Romanian deadlift',
    items: [
      'A rendered coach shows each rep from start to finish',
      'Switch between a male and a female coach',
      'See the muscles each exercise works',
      'Short form tips and the common mistakes to avoid',
    ],
  },
  {
    id: 'food',
    title: 'Food',
    intro: 'Targets that fit your body and goal, and foods you’ll recognise at a glance.',
    shot: 'food1',
    alt: 'Food diary with calories left, macros, water and breakfast',
    items: [
      'Every food has a photo, from biryani, daal and karahi to salmon and salads',
      'Calories, protein, carbs and fat set from your body and goal',
      'The app tells you when your weight trend says it’s time to adjust',
      'Scan a barcode for packaged food, or add your own foods and meals',
      'Water tracker',
    ],
  },
  {
    id: 'progress',
    title: 'Progress',
    intro: 'See your strongest lifts, your body changing and which muscles need a rest.',
    shot: 'rec',
    alt: 'Recovery map of tired and recovering muscles',
    items: [
      'Strength charts for every lift, and your personal bests',
      'Body weight, measurements and private progress photos',
      'A recovery map from your own sets shows which muscles are fresh',
      'Weekly volume, a muscle map of the week, a workout calendar and badges',
    ],
  },
]

function Group({ g, flip }: { g: (typeof GROUPS)[number]; flip: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const reduce = useReducedMotion()
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60])
  return (
    <section ref={ref} id={g.id} className={`feature${flip ? ' is-flipped' : ''}`} aria-labelledby={`${g.id}-title`}>
      <motion.div className="feature-copy" {...reveal()}>
        <h2 id={`${g.id}-title`} className="display-2">{g.title}</h2>
        <p className="lead">{g.intro}</p>
        <ul className="ticks">
          {g.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </motion.div>
      <motion.div className="feature-phone" style={{ y }}>
        {g.clip ? <CoachStage id={g.clip} label={g.alt} /> : <Phone shot={g.shot} alt={g.alt} />}
      </motion.div>
    </section>
  )
}

export default function Features() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="display-1">What’s in the app</h1>
        <p className="lead">
          Workouts, a 3D coach, food and progress in one place. It works offline, and your workouts and food stay on your
          phone.
        </p>
        <nav className="jump" aria-label="On this page">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`}>{g.title}</a>
          ))}
          <a href="#more">Steps and more</a>
        </nav>
      </section>

      <div className="wrap">
        {GROUPS.map((g, i) => (
          <Group key={g.id} g={g} flip={i % 2 === 1} />
        ))}

        <section id="more" className="more-grid" aria-label="Steps and more">
          <div className="more-item">
            <h3 className="display-3">Steps and your watch</h3>
            <p>
              Connect Health Connect to see your daily steps on Home. It works with Samsung Health, Google Fit, Fitbit and
              other apps that share with Health Connect, so steps from your watch show up too.
            </p>
          </div>
          <div className="more-item">
            <h3 className="display-3">Reminders</h3>
            <p>Training reminders on the days you plan to train, and a morning card with your next workout.</p>
          </div>
          <div className="more-item">
            <h3 className="display-3">Light and dark</h3>
            <p>The app follows your phone’s setting, and you can switch it yourself.</p>
          </div>
          <div className="more-item">
            <h3 className="display-3">Feedback</h3>
            <p>Send feedback straight from the app. A person reads every message.</p>
          </div>
        </section>
      </div>

      <section className="wrap cta-band">
        <h2 className="display-2">Try it on your phone</h2>
        <PlayButton />
      </section>
    </>
  )
}
