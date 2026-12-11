import { useEffect, useRef, useState } from 'react'
import { weddingData } from '../../data/wedding'
import './FinalSection.css'

function Lovebirds() {
  return (
    <div className="final-section__lovebirds" aria-hidden="true">
      <svg viewBox="0 0 360 205" fill="none" stroke="currentColor" strokeWidth="1.7"
        strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="180" cy="178" rx="100" ry="7" fill="currentColor" stroke="none" opacity=".06" />
        <g className="final-section__twig" transform="translate(0 -19)">
          <path d="M40 158c86 27 182 27 280-3" />
          <path d="M70 166c-21-1-34-15-32-29 20 2 32 12 32 29Zm23 4c-7-21-1-33 11-39 7 19 2 31-11 39Zm196-8c18-1 30-14 28-28-19 3-29 13-28 28Zm-24 7c7-21 0-34-12-39-7 19-2 32 12 39Z" fill="#e1e6d5" />
        </g>
        {[false, true].map((mirror) => (
          <g key={String(mirror)} transform={mirror ? 'translate(360 0) scale(-1 1)' : undefined}>
            <g transform="translate(-24 0)">
            <g className={`final-section__bird final-section__bird--${mirror ? 'right' : 'left'}`}>
              <path d="M150 138v19m9-26v26m-14 0h9m1 1h9" />
              <path d="M114 117 80 104l14 25-10 8 32 1" fill="#d5ddc6" />
              <path d="M113 115c2-22 18-37 39-37 17 0 28 14 26 30-1 8-7 12-12 14-6 22-37 38-56 22-9-8-7-20 3-29Z" fill="#fdfbf1" />
              <path d="m178 100 13 5-14 5" fill="#c9b288" />
              <circle cx="163" cy="96" r="2.2" fill="currentColor" stroke="none" />
              <path d="M158 107c3 3 6 3 9 1" stroke="#c5a198" />
              <g className="final-section__wing">
                <path d="M146 116c-15-10-31 0-28 10 3 12 18 15 28-10Z" fill="#e5e9db" />
                <path d="m124 127 13-7" opacity=".5" />
              </g>
            </g>
            </g>
          </g>
        ))}
        <g className="final-section__heart final-section__heart--main">
          <path d="m180 71-13-13c-11-12 6-24 13-11 7-13 24-1 13 11Z" fill="#d8b8ab" stroke="#b99083" />
        </g>
        <g className="final-section__heart final-section__heart--small">
          <path d="m210 36-6-6c-5-6 3-11 6-5 4-6 12-1 7 5Z" fill="#e4cfc1" stroke="none" />
        </g>
        <g className="final-section__glimmer" fill="currentColor" stroke="none">
          <circle cx="93" cy="63" r="2" /><circle cx="250" cy="78" r="2.5" /><circle cx="145" cy="35" r="1.5" />
        </g>
      </svg>
    </div>
  )
}

function FinalSection() {
  const footerRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const footer = footerRef.current
    if (!footer || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting))
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="final-section" ref={footerRef} data-animated={isVisible}>
      <div className="final-section__decor final-section__decor--left" />
      <div className="final-section__decor final-section__decor--right" />

      <div className="final-section__container">
        <p className="final-section__label">See you soon</p>

        <h2 className="final-section__title">
          До встречи
          <span>на нашей свадьбе!</span>
        </h2>

        <p className="final-section__message">
          Мы с нетерпением ждём этот день и будем счастливы разделить
          его с вами.
        </p>

        <div className="final-section__names">
          <span>{weddingData.groom}</span>
          <span className="final-section__ampersand">&</span>
          <span>{weddingData.bride}</span>
        </div>

        <div className="final-section__date">
          <span />
          <time dateTime={weddingData.date.iso}>
            {weddingData.date.short}
          </time>
          <span />
        </div>

        <div className="final-section__album">
          <div className="final-section__album-sheet" aria-hidden="true" />
          <svg className="final-section__album-sprig" viewBox="0 0 130 240" fill="none"
            stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M25 230c64-74 11-139 77-215" />
            <path d="M49 192c-35-1-45-22-42-41 28 2 43 18 42 41Zm6-35c36-6 49-28 42-46-27 6-41 23-42 46Zm-1-38c-29-7-37-27-30-44 24 7 35 23 30 44Zm15-37c32-5 45-27 37-43-25 8-37 23-37 43Z" fill="#dde3ce" />
          </svg>
          <figure className="final-section__portrait">
            <span className="final-section__photo-corner final-section__photo-corner--top" aria-hidden="true" />
            <img src={`${import.meta.env.BASE_URL}images/couple-mountains.jpg`} alt="Александр и Алина вместе в горах"
              width="960" height="1280" loading="lazy" decoding="async" />
            <figcaption>Дальше только вместе ♡</figcaption>
            <span className="final-section__photo-corner final-section__photo-corner--bottom" aria-hidden="true" />
          </figure>
          <Lovebirds />
        </div>

        <div className="final-section__photos">
          <p className="final-section__photos-label">
            P.S.
          </p>

          <p className="final-section__photos-text">
            А здесь после свадьбы появятся
            <span>фотографии нашего дня ♡</span>
          </p>

          <a
            className="final-section__photos-link"

            target="_blank"
            rel="noreferrer"
          >
            <span>заглянуть сюда позже</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a
          className="final-section__top"
          href="#top"
          aria-label="Вернуться в начало страницы"
        >
          <span>↑</span>
          Вернуться в начало страницы
        </a>

      </div>
    </footer>
  )
}

export default FinalSection
