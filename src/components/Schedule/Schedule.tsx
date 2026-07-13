import { weddingData } from '../../data/wedding'
import './Schedule.css'

function Schedule() {
  return (
    <section className="schedule" id="schedule">
      <div className="schedule__decor schedule__decor--top" />
      <div className="schedule__decor schedule__decor--bottom" />

      <div className="schedule__container">
        <p className="schedule__label">Our wedding day</p>

        <h2 className="schedule__title">
          Программа
          <span>свадебного дня</span>
        </h2>

        <p className="schedule__intro">
          Мы подготовили для вас небольшой план нашего праздника
        </p>

        <div className="schedule__timeline">
          {weddingData.schedule.map((item, index) => (
            <article
              className="schedule__item"
              key={`${item.time}-${item.title}`}
            >
              <div className="schedule__time">
                <time>{item.time}</time>
              </div>

              <div className="schedule__marker">
                <span>{item.icon}</span>
              </div>

              <div className="schedule__content">
                <span className="schedule__number">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="schedule__note">
          Точное время отдельных событий может немного измениться
        </p>
      </div>
    </section>
  )
}

export default Schedule