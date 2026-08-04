import { weddingData } from '../../data/wedding'
import './Locations.css'

function Locations() {
  return (
    <section className="locations" id="locations">
      <div className="locations__decor locations__decor--left" />
      <div className="locations__decor locations__decor--right" />

      <div className="locations__container">
        <p className="locations__label">Wedding locations</p>

        <h2 className="locations__title">
          Места нашего
          <span>свадебного дня</span>
        </h2>

        <p className="locations__intro">
          Наш праздник пройдёт в двух особенных местах. Мы позаботились
          о том, чтобы гостям было удобно добраться до каждой точки.
        </p>

        <div className="locations__list">
          {weddingData.locations.map((location, index) => (
            <article
              className="location-card"
              key={location.title}
            >
              <div className="location-card__number">
                {String(index + 1).padStart(2, '0')}
              </div>

              <div className="location-card__header">
                <p className="location-card__type">
                  {location.type}
                </p>

                <time className="location-card__time">
                  {location.time}
                </time>
              </div>

              <h3 className="location-card__title">
                {location.title}
              </h3>

              <p className="location-card__address">
                <span className="location-card__pin">⌖</span>
                {location.address}
              </p>

              <p className="location-card__description">
                {location.description}
              </p>

              <a
                className="location-card__button"
                href={location.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Открыть на карте
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>

        <div className="locations__transfer">
          <div className="locations__transfer-icon">
            →
          </div>

          <div>
            <h3>Трансфер для гостей</h3>

            <p>
              В 13:40 от Дворца бракосочетания будет организован
              общий трансфер до загородного клуба «Сад».
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Locations