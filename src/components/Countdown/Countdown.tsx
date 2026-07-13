import { useEffect, useState } from 'react'
import { weddingData } from '../../data/wedding'
import './Countdown.css'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  isFinished: boolean
}

function calculateTimeLeft(): TimeLeft {
  const weddingDate = new Date(weddingData.date.dateTime).getTime()
  const currentDate = new Date().getTime()

  const difference = weddingDate - currentDate

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    }
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isFinished: false,
  }
}

function formatNumber(value: number) {
  return String(value).padStart(2, '0')
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  const countdownItems = [
    {
      value: timeLeft.days,
      label: 'дней',
    },
    {
      value: timeLeft.hours,
      label: 'часов',
    },
    {
      value: timeLeft.minutes,
      label: 'минут',
    },
    {
      value: timeLeft.seconds,
      label: 'секунд',
    },
  ]

  return (
    <section className="countdown" aria-labelledby="countdown-title">
      <div className="countdown__circle countdown__circle--left" />
      <div className="countdown__circle countdown__circle--right" />

      <div className="countdown__container">
        <p className="countdown__label">Save the date</p>

        <h2 className="countdown__title" id="countdown-title">
          До нашей свадьбы
          <span>осталось</span>
        </h2>

        {timeLeft.isFinished ? (
          <p className="countdown__finished">
            Сегодня начинается наша семейная история!
          </p>
        ) : (
          <div
            className="countdown__grid"
            aria-live="polite"
            aria-label="Обратный отсчёт до свадьбы"
          >
            {countdownItems.map((item, index) => (
              <div className="countdown__item" key={item.label}>
                <div className="countdown__number">
                  {formatNumber(item.value)}
                </div>

                <div className="countdown__item-label">{item.label}</div>

                {index < countdownItems.length - 1 && (
                  <span className="countdown__separator">:</span>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="countdown__date">
          <span />
          <time dateTime={weddingData.date.iso}>
            {weddingData.date.full}
          </time>
          <span />
        </div>
      </div>
    </section>
  )
}

export default Countdown