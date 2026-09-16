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