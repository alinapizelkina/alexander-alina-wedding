import { weddingData } from '../../data/wedding'
import './WeddingCalendar.css'

const weekdays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС']

const july2027: Array<number | null> = [
  null,
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
]

function WeddingCalendar() {
  return (
    <div className="calendar">
      <p className="calendar__save">Сохраните дату</p>

      <div className="calendar__heading">
        <span>{weddingData.date.month}</span>
        <strong>{weddingData.date.year}</strong>
      </div>

      <div className="calendar__weekdays">
        {weekdays.map((weekday) => (
          <span key={weekday}>{weekday}</span>
        ))}
      </div>

      <div className="calendar__grid">
        {july2027.map((day, index) => {
          if (day === null) {
            return (
              <span
                className="calendar__empty"
                key={`empty-${index}`}
                aria-hidden="true"
              />
            )
          }

          const isWeddingDay = day === weddingData.date.day

          return (
            <time
              key={day}
              className={
                isWeddingDay
                  ? 'calendar__day calendar__day--wedding'
                  : 'calendar__day'
              }
              dateTime={`2027-07-${String(day).padStart(2, '0')}`}
            >
              {day}
            </time>
          )
        })}
      </div>

      <p className="calendar__caption">
        {weddingData.date.weekday}

        <span>{weddingData.date.full}</span>
      </p>
    </div>
  )
}

export default WeddingCalendar