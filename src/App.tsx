import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Header } from './components/Chrome'
import Features from './pages/Features'
import Home from './pages/Home'
import Plus from './pages/Plus'
import Support from './pages/Support'

const TITLES: Record<string, string> = {
  '/': 'Atomic Fitness: workout plans, a 3D coach and food tracking',
  '/features': 'Features · Atomic Fitness',
  '/plus': 'Plus · Atomic Fitness',
  '/support': 'Support · Atomic Fitness',
}

function NotFound() {
  return (
    <section className="wrap page-head">
      <h1 className="display-2">Page not found</h1>
      <p className="lead">The link may be out of date. Start again from the home page.</p>
      <Link className="btn btn-quiet" to="/">Go to the home page</Link>
    </section>
  )
}

export default function App() {
  const location = useLocation()
  useEffect(() => {
    document.title = TITLES[location.pathname] ?? 'Atomic Fitness'
  }, [location.pathname])

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      {/* apple-design §7: a page enters and leaves along the same path (up from below, back down). */}
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { type: 'spring', bounce: 0, duration: 0.45 } }}
          exit={{ opacity: 0, y: 12, transition: { type: 'spring', bounce: 0, duration: 0.25 } }}
        >
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/plus" element={<Plus />} />
            <Route path="/support" element={<Support />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}
