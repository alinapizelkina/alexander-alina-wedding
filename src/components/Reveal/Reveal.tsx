import {
  type CSSProperties,
  type PropsWithChildren,
  useEffect,
  useRef,
  useState,
} from 'react'

import './Reveal.css'

interface RevealProps extends PropsWithChildren {
  delay?: number
  className?: string
}

function Reveal({
  children,
  delay = 0,
  className = '',
}: RevealProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = elementRef.current

    if (!element) {
      return
    }

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -5% 0px',
      },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [])

  const styles = {
    '--reveal-delay': `${delay}ms`,
  } as CSSProperties

  const classes = [
    'reveal',
    isVisible ? 'reveal--visible' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={elementRef}
      className={classes}
      style={styles}
    >
      {children}
    </div>
  )
}

export default Reveal