import { motion } from 'motion/react'
import { PlayButton, softSpring } from '../components/bits'
import { PLAY_SUBSCRIPTIONS_URL } from '../site'

// Free and Plus as config/access.json sets them today (plan 0 and plan 1). The app can change these remotely.
const FREE = [
  'A weekly plan built from your goal, days and equipment',
  'Part of every planned workout, and a selection from each exercise category',
  '3D demos with form tips and the muscles worked',
  'Food tracking with photos, barcode scanning and water',
  'Strength charts, personal bests and the recovery map',
  'Daily steps through Health Connect, with an 8,000-step goal',
  'Bell, your coach, cheering you on',
]

const PLUS = [
  'The full exercise library, and every exercise in each planned workout',
  'Build your own workouts, with supersets',
  'Advanced and Elite training',
  'Body measurements and progress photos',
  'A muscle map of your week',
  'Your full workout and food history, with longer chart ranges',
  'Your own calorie and macro targets',
  'Your own step goal, and heart rate, sleep and active calories from your watch',
  'Training reminders',
]

function Column({ name, line, items, featured, i }: { name: string; line: string; items: string[]; featured?: boolean; i: number }) {
  return (
    <motion.section
      className={`tier${featured ? ' is-featured' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...softSpring, delay: 0.1 + i * 0.1 }}
      aria-labelledby={`tier-${name}`}
    >
      <h2 id={`tier-${name}`} className="display-3">{name}</h2>
      <p className="muted">{line}</p>
      <ul className="ticks">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </motion.section>
  )
}

export default function Plus() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="display-1">Free to start, Plus when you want more</h1>
        <p className="lead">
          The app is free, with no account needed. Plus is a monthly or yearly subscription through Google Play that opens
          every feature.
        </p>
      </section>

      <div className="wrap tiers">
        <Column i={0} name="Free" line="Everything you need to start training." items={FREE} />
        <Column i={1} featured name="Plus" line="Everything in Free, and:" items={PLUS} />
      </div>

      <section className="wrap billing" aria-labelledby="billing-title">
        <h2 id="billing-title" className="display-3">How paying works</h2>
        <div className="billing-grid">
          <p>
            <strong>Google Play handles it</strong> You pay with the account and payment method you already use on your
            phone. Prices show in your own currency on the Plans page in the app.
          </p>
          <p>
            <strong>Monthly or yearly</strong> Yearly costs less than twelve months of monthly. Pick either on the Plans
            page.
          </p>
          <p>
            <strong>Cancel any time</strong> Manage or cancel Plus in{' '}
            <a className="text-link" href={PLAY_SUBSCRIPTIONS_URL} target="_blank" rel="noopener">
              Google Play subscriptions
            </a>
            . You keep Plus until the end of the period you paid for.
          </p>
        </div>
      </section>

      <section className="wrap cta-band">
        <h2 className="display-2">Start free today</h2>
        <PlayButton />
      </section>
    </>
  )
}
