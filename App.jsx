import { useEffect } from 'react'
import Nav from './components/Nav'
import { Footer, FloatingActions } from './components/Footer'
import { Button } from './components/ui'
import Home from './pages/Home'
import Donate from './pages/Donate'
import Policy, { policies } from './pages/Policy'
import { useRoute, useScrollOnRoute } from './lib/router'
import { useReveal } from './lib/useReveal'
import { site } from './config/site'

function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="font-heading text-8xl font-extrabold text-hope">404</p>
      <h1 className="mt-4 text-4xl font-extrabold text-forest">This page has flown the nest.</h1>
      <p className="mt-4 text-lg text-charcoal/80">The page you are looking for does not exist.</p>
      <Button href="#top" variant="forest" className="mt-8">Back to home</Button>
    </section>
  )
}

function resolve(path) {
  if (path === '/') return [<Home />, `${site.name} | ${site.tagline}`]
  if (path === '/donate') return [<Donate />, `Ways to give | ${site.name}`]
  const slug = path.slice(1)
  if (policies[slug]) return [<Policy slug={slug} />, `${policies[slug].title} | ${site.name}`]
  return [<NotFound />, `Page not found | ${site.name}`]
}

export default function App() {
  const route = useRoute()
  const [page, title] = resolve(route.path)
  useScrollOnRoute(route)
  useReveal(route.path)
  useEffect(() => { document.title = title }, [title])

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-hope focus:px-4 focus:py-2 focus:font-bold">Skip to content</a>
      <Nav isHome={route.path === '/'} />
      <main id="main" tabIndex={-1} className="focus:outline-none" key={route.path}>{page}</main>
      <Footer />
      <FloatingActions />
    </>
  )
}
