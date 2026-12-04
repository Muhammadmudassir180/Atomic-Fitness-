import { AnimatePresence, motion } from 'motion/react'
import { useId, useState, type ReactNode } from 'react'
import { spring } from '../components/bits'
import { PLAY_SUBSCRIPTIONS_URL, SUPPORT_EMAIL } from '../site'

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: 'Do I need an account?',
    a: 'No. Open the app, answer a few questions about your goal and your week, and your plan is ready. Your workouts and food stay on your phone.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Plans, workouts, the 3D demos and food tracking all work without a connection.',
  },
  {
    q: 'Which phones does it run on?',
    a: 'Android 8.0 and newer, from Google Play. An iPhone version is planned.',
  },
  {
    q: 'Is it free?',
    a: 'Yes. The plan, workouts, 3D demos and food tracking are free. Plus is an optional subscription that opens every feature.',
  },
  {
    q: 'How do I cancel Plus?',
    a: (
      <>
        Open{' '}
        <a className="text-link" href={PLAY_SUBSCRIPTIONS_URL} target="_blank" rel="noopener">
          Google Play subscriptions
        </a>
        , choose Atomic Fitness and tap Cancel subscription. You keep Plus until the end of the period you paid for.
      </>
    ),
  },
  {
    q: 'Does it work with my watch?',
    a: 'Connect Health Connect in the app. Steps from Samsung Health, Google Fit, Fitbit and other apps that share with Health Connect show up on Home.',
  },
  {
    q: 'I have an injury. Can I still use it?',
    a: 'Tell the app about it during setup and the plan picks exercises that suit it. You can change it any time in your setup. For pain or a recent injury, check with a doctor or physiotherapist first.',
  },
  {
    q: 'How do I delete my account and data?',
    a: (
      <>
        If you signed in, delete your account in the app under Profile, then Account, or{' '}
        <a className="text-link" href="/delete-account">ask for deletion on the web</a>.
      </>
    ),
  },
]

function Item({ q, a }: { q: string; a: ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <li className={`faq-item${open ? ' is-open' : ''}`}>
      <h3>
        <button aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
          <span>{q}</span>
          <motion.svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" animate={{ rotate: open ? 45 : 0 }} transition={spring}>
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </motion.svg>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            className="faq-answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
          >
            <p>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export default function Support() {
  return (
    <>
      <section className="wrap page-head">
        <h1 className="display-1">Help and questions</h1>
        <p className="lead">Answers to what people ask most. For anything else, email us and a person will reply.</p>
      </section>
      <div className="wrap support-grid">
        <ul className="faq">
          {FAQ.map((f) => (
            <Item key={f.q} {...f} />
          ))}
        </ul>
        <aside className="contact">
          <h2 className="display-3">Contact us</h2>
          <p>Send feedback from Profile in the app, or email us. Tell us which phone you use and what happened.</p>
          <a className="btn btn-quiet" href={`mailto:${SUPPORT_EMAIL}?subject=Atomic%20Fitness%20support`}>
            Email support
          </a>
        </aside>
      </div>
    </>
  )
}
