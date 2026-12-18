import '../styles/globals.css'
import type { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

// Parts marked data-enter arrive once, as they are scrolled into view. The hidden state is
// only ever set here, so without this script everything is simply visible.
const useEntrances = (path: string) => {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, i) => {
            const el = entry.target as HTMLElement
            el.style.transitionDelay = `${i * 70}ms`
            el.classList.add('in')
            io.unobserve(el)
          })
      },
      // the tall top margin also reveals anything a jump has already carried past
      { rootMargin: '100000px 0px -8% 0px' }
    )
    document
      .querySelectorAll<HTMLElement>('[data-enter]:not(.in)')
      .forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add('in')
        } else {
          el.classList.add('wait')
          io.observe(el)
        }
      })
    return () => io.disconnect()
  }, [path])
}

function MyApp({ Component, pageProps }: AppProps) {
  useEntrances(useRouter().asPath)
  return <Component {...pageProps} />
}

export default MyApp
