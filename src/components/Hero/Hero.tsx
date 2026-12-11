import { weddingData } from '../../data/wedding'
import './Hero.css'

function Butterfly({ position }: { position: 'card' | 'left' | 'right' }) {
  return (
    <span className={`hero__butterfly hero__butterfly--${position}`} aria-hidden="true">
                <svg viewBox="0 0 72 68" fill="none" stroke="currentColor" strokeWidth="1"
                  strokeLinecap="round" strokeLinejoin="round">
                  <g className="hero__butterfly-wing hero__butterfly-wing--left">
                    <path d="M35 35C27 9 5 5 6 23c0 12 16 17 29 12Z" fill="#e8d6b7" />
                    <path d="M35 35C15 30 9 48 19 52c10 4 14-7 16-17Z" fill="#e5c9ba" />
                    <path d="M32 32C24 22 16 18 11 19m21 19c-8 2-13 6-14 10" opacity=".55" />
                    <path d="M13 25c4 1 8 1 11 0M22 16c0 4 0 8 2 11" opacity=".3" />
                  </g>
                  <g className="hero__butterfly-wing hero__butterfly-wing--right">
                    <path d="M37 35C45 9 67 5 66 23c0 12-16 17-29 12Z" fill="#e8d6b7" />
                    <path d="M37 35c20-5 26 13 16 17-10 4-14-7-16-17Z" fill="#e5c9ba" />
                    <path d="M40 32c8-10 16-14 21-13M40 38c8 2 13 6 14 10" opacity=".55" />
                    <path d="M59 25c-4 1-8 1-11 0M50 16c0 4 0 8-2 11" opacity=".3" />
                  </g>
                  <path d="M36 28c-2 5-2 12 0 18 2-6 2-13 0-18Z" fill="#7e8264" />
                  <path d="M35 28c-1-6-4-8-6-8m8 8c1-6 4-8 6-8" />
                </svg>
              </span>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__background-word" aria-hidden="true">
        love
      </div>

      <div className="hero__decor hero__decor--left" />
      <div className="hero__decor hero__decor--right" />

      <div className="hero__content">
        <p className="hero__eyebrow">Наша история продолжается</p>

        <p className="hero__subtitle">Мы женимся!</p>

        <div className="hero__story">
          <p className="hero__childhood-note">
            когда-то мы были такими...
          </p>

          <div className="hero__photo-composition">
            <Butterfly position="left" />
            <Butterfly position="right" />
            <span
              className="hero__doodle hero__doodle--heart-left"
              aria-hidden="true"
            >
              ♡
            </span>

            <span
              className="hero__doodle hero__doodle--star"
              aria-hidden="true"
            >
              ✦
            </span>

            <span
              className="hero__doodle hero__doodle--heart-right"
              aria-hidden="true"
            >
              ♡
            </span>

            <div className="hero__photo-area">
              <span
                className="hero__tape hero__tape--left"
                aria-hidden="true"
              />

              <span
                className="hero__tape hero__tape--right"
                aria-hidden="true"
              />

              <img
                className="hero__children"
                src={`${import.meta.env.BASE_URL}images/children.png`}
                alt="Александр и Алина в детстве"
              />
            </div>

            <div className="hero__name-card-shadow" aria-hidden="true" />

            <div className="hero__name-card">
              <Butterfly position="card" />
              <div className="hero__names-line">
                <span>{weddingData.groom}</span>

                <span className="hero__ampersand">&</span>

                <span>{weddingData.bride}</span>
              </div>

              <p className="hero__family-note">
                теперь мы создаём свою семью
                <span aria-hidden="true">♡</span>
              </p>
            </div>
          </div>
        </div>

        <div className="hero__date-block">
          <p className="hero__date-label">сохраните эту дату</p>

          <time
            className="hero__date-cards"
            dateTime={weddingData.date.iso}
          >
            <span className="hero__date-card">
              <strong>16</strong>
              <small>день</small>
            </span>

            <span className="hero__date-separator">·</span>

            <span className="hero__date-card hero__date-card--accent">
              <strong>07</strong>
              <small>месяц</small>
            </span>

            <span className="hero__date-separator">·</span>

            <span className="hero__date-card">
              <strong>2027</strong>
              <small>год</small>
            </span>
          </time>
        </div>

        <p className="hero__message">
          Будем счастливы разделить с вами
          <br />
          {' '}
          один из самых важных дней нашей жизни
        </p>
      </div>

      <a className="hero__scroll" href="#invitation">
        <span>Листайте вниз</span>
        <span className="hero__scroll-arrow" aria-hidden="true">
          ↓
        </span>
      </a>
    </section>
  )
}

export default Hero
