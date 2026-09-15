import { weddingData } from '../../data/wedding'
import './Schedule.css'

function Schedule() {
  return (
    <section className="schedule" id="schedule">
      <div
        className="schedule__glow schedule__glow--top"
        aria-hidden="true"
      />

      <div
        className="schedule__glow schedule__glow--bottom"
        aria-hidden="true"
      />

      <div className="schedule__container">
        <header className="schedule__heading">
          <p className="schedule__label">
            16 июля 2027 года
          </p>

          <h2 className="schedule__title">
            Программа
            <span>нашего дня</span>
          </h2>

          <p className="schedule__intro">
            Сохраняйте небольшой маршрут нашего праздника,
            чтобы быть рядом в самые важные моменты.
          </p>
        </header>

        <div className="schedule__journey">
          <svg
            className="schedule__thread"
            viewBox="0 0 100 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="schedule__thread-underlay"
              d="M 50 0 L 50 1000"
            />

            <path
              className="schedule__thread-main"
              pathLength="1"
              d="M 50 0 L 50 1000"
            />
          </svg>

          <div className="schedule__items">
            {weddingData.schedule.map((item, index) => {
              const side =
                index % 2 === 0 ? 'left' : 'right'

              const isAccent =
                index === 5 ||
                index === 11 ||
                index === 14

              return (
                <article
                  className={[
                    'schedule__item',
                    `schedule__item--${side}`,
                    isAccent
                      ? 'schedule__item--accent'
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  key={`${item.time}-${item.title}`}
                >
                  <div
                    className="schedule__point"
                    aria-hidden="true"
                  >
                    <span />
                  </div>

                  <div className="schedule__event">
                    <div className="schedule__meta">
                      <span className="schedule__number">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <time className="schedule__time">
                        {item.time}
                      </time>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>

        <div className="schedule__ending">
          <span />

          <p>
            Время отдельных событий может немного измениться
          </p>

          <span />
        </div>
      </div>
    </section>
  )
}

export default Schedule