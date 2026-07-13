import { weddingData } from '../../data/wedding'
import './Hero.css'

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
                src="/images/children.png"
                alt="Александр и Алина в детстве"
              />
            </div>

            <div className="hero__name-card-shadow" aria-hidden="true" />

            <div className="hero__name-card">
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