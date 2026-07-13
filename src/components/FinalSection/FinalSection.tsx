import { weddingData } from '../../data/wedding'
import './FinalSection.css'

function FinalSection() {
  return (
    <footer className="final-section">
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

        <div className="final-section__buttons">
          <a className="final-section__button" href="#rsvp">
            Заполнить анкету
            <span aria-hidden="true">→</span>
          </a>

          <a
            className="final-section__button final-section__button--outline"
            href="#schedule"
          >
            Программа дня
          </a>
        </div>

        <a
          className="final-section__top"
          href="#top"
          aria-label="Вернуться в начало страницы"
        >
          <span>↑</span>
          Наверх
        </a>

        <p className="final-section__copyright">
          {weddingData.groom} & {weddingData.bride} ·{' '}
          {weddingData.date.year}
        </p>
      </div>
    </footer>
  )
}

export default FinalSection