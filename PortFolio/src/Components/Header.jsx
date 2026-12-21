import { useEffect, useLayoutEffect } from 'react'
import { motion as Motion, useReducedMotion } from 'motion/react'
import { NavLink, useLocation } from 'react-router-dom'
import { useMenu } from './MenuProvider'

const navs = [
  { label: 'Home', path: '/' },
  { label: 'About Me', path: '/about-me' },
  { label: 'Works', path: '/works' },
  { label: 'Achievement', path: '/achievement' },
  { label: 'Contact', path: '/contact' },
]

const Header = () => {
  const { menuStatus, setMenuStatus } = useMenu()
  const { pathname } = useLocation()
  const reducedMotion = useReducedMotion()
  const activeIndex = Math.max(0, navs.findIndex(item => item.path === pathname))

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return <>
    <div className="hidden md:flex w-full z-[9999] h-[10vh] min-h-20 fixed top-0 items-center justify-center pointer-events-none">
      <Motion.nav
        aria-label="Main navigation"
        initial={reducedMotion ? false : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
        className="pointer-events-auto bg-gray-100 rounded-3xl border-solid border-black border-3 shadow-xl grid grid-cols-5 w-[min(90vw,960px)] min-h-14 p-1 relative"
      >
        <Motion.span
          aria-hidden="true"
          className="absolute top-1 bottom-1 left-1 bg-gray-300 rounded-3xl border-black border-2 shadow-md pointer-events-none"
          style={{ width: 'calc((100% - 8px) / 5)' }}
          initial={false}
          animate={{ x: `${activeIndex * 100}%` }}
          transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
        />
        {navs.map(({ label, path }) => <NavLink
          key={path} to={path} end={path === '/'}
          className="relative flex items-center justify-center py-3 px-2 text-sm lg:text-base font-semibold text-gray-700 rounded-3xl focus-visible:outline-3 focus-visible:outline-black focus-visible:outline-offset-2"
        >
          <span className="relative z-10">{label}</span>
        </NavLink>)}
      </Motion.nav>
    </div>
    <Motion.button
      className="md:hidden fixed top-[1.5vh] left-4 z-[99999] w-12 h-12 bg-white border-2 border-black rounded-full flex items-center justify-center shadow-md font-bold text-2xl cursor-pointer"
      style={{ boxShadow: '3px 3px 0px 0px #000000' }}
      onClick={() => setMenuStatus(!menuStatus)}
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
      aria-label={menuStatus ? 'Close menu' : 'Open menu'}
      aria-expanded={menuStatus}
      aria-controls="mobile-navigation"
      data-menu-toggle
    >{menuStatus ? '×' : '≡'}</Motion.button>
  </>
}

export default Header
