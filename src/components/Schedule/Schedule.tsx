import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { weddingData } from '../../data/wedding'
import './Schedule.css'

const mainMoments = [
  { sourceIndex: 0, title: 'Сбор гостей у ЗАГСа' },
  { sourceIndex: 1, title: 'Регистрация брака' },
  { sourceIndex: 3, title: 'Выезд в «Сад»' },
  { sourceIndex: 4, title: 'Встреча в «Саду» и фуршет' },
  { sourceIndex: 5, title: 'Выездная церемония' },
  { sourceIndex: 6, title: 'Банкет' },
  { sourceIndex: 8, title: 'Завершение вечера' },
].map(({ sourceIndex, title }) => ({
  ...weddingData.schedule[sourceIndex],
  sourceIndex,
  title,
  description: sourceIndex === 1
    ? `${weddingData.schedule[1].description} После регистрации сделаем общие фотографии, поэтому, пожалуйста, не разбегайтесь!`
    : sourceIndex === 8
      ? `${weddingData.schedule[8].description} Обратный трансфер также будет организован: в ${weddingData.schedule[9].time} отправимся к Дворцу бракосочетания в Саранске.`
      : weddingData.schedule[sourceIndex].description,
}))

function MomentIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(index === 1 || index === 5) ? <><circle cx="12" cy="18" r="7" /><circle cx="21" cy="18" r="7" /><path d="m17 7 3-4 3 4-3 4Z" /></> :
        index === 2 ? <><rect x="4" y="10" width="24" height="17" rx="2" /><path d="m10 10 2-5h8l2 5" /><circle cx="16" cy="18" r="5" /></> :
        (index === 3 || index === 9) ? <><rect x="6" y="4" width="20" height="23" rx="3" /><path d="M6 16h20M16 4v12M10 27v3m12-3v3M10 21h2m8 0h2" /></> :
        index === 6 ? <><path d="M4 24h24M6 23a10 10 0 0 1 20 0M3 27h26M16 13V9m-3 0h6" /><path d="M10 20a7 7 0 0 1 5-4" /></> :
        index === 7 ? <><path d="M5 28h22M7 28V17h18v11M11 17V9h10v8M16 9V5m-9 16c3 4 6-4 9 0s6-4 9 0" /><path d="M16 5c-4-2 0-5 0-5s4 3 0 5Z" /></> :
        index === 8 ? <><path d="M11 23V8l15-4v15M11 12l15-4" /><ellipse cx="7" cy="24" rx="4" ry="3" /><ellipse cx="22" cy="20" rx="4" ry="3" /></> :
        index === 4 ? <><circle cx="16" cy="16" r="6" /><path d="M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14 3 3M6 26l3-3M23 9l3-3" /></> :
        <><path d="m6 4 8 2-2 10a4 4 0 0 1-8-2Zm12 2 8-2 2 10a4 4 0 0 1-8 2ZM8 19l-2 9m-3-1 6 2M24 19l2 9m-3 1 6-2" /></>}
    </svg>
  )
}

function ScheduleAtmosphere() {
  const atmosphereRef = useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    const section = atmosphereRef.current?.parentElement
    if (!section || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setIsActive(entry.isIntersecting))
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="schedule__atmosphere" ref={atmosphereRef} data-active={isActive} aria-hidden="true">
      {[0, 1].map((branch) => (
        <svg className={`schedule__botanical schedule__botanical--${branch}`} key={branch}
          viewBox="0 0 200 460" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M50 450C165 315 45 180 145 15" />
          <path d="M88 390C15 382 7 339 13 308c49 7 79 37 75 82ZM101 342c76-10 91-51 86-83-53 10-83 38-86 83ZM102 284c-67-7-87-44-86-79 53 5 81 33 86 79ZM99 225c70-14 90-54 82-85-51 14-79 43-82 85ZM109 163C51 150 37 116 43 84c46 12 68 41 66 79ZM128 93c47-11 64-42 59-69-37 9-56 32-59 69Z" />
        </svg>
      ))}
      {Array.from({ length: 40 }, (_, index) => (
        <span className="schedule__petal" key={index} style={{
          '--petal-x': `${(index * 37 + 7) % 100}%`,
          '--petal-duration': `${30 + (index * 7) % 19}s`,
          '--petal-delay': `${-((index * 13) % 47)}s`,
          '--petal-size': `${9 + (index * 3) % 10}px`,
          '--petal-drift': `${index % 2 === 0 ? 65 : -65}px`,
          '--petal-rest': `${(index * 17 + 8) % 100}%`,
        } as CSSProperties} />
      ))}
      {[0, 1, 2].map((flower) => (
        <svg className={`schedule__flower schedule__flower--${flower}`} key={`flower-${flower}`}
          viewBox="0 0 160 210" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M79 95c-5 45 17 65-4 106M82 150c-31-1-43-18-41-35 24 3 41 16 41 35Zm1 23c30-5 43-24 38-40-25 6-38 21-38 40Z" />
          <g transform="translate(80 62)">
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <path key={angle} transform={`rotate(${angle})`} d="M0 0C-38-12-31-47-10-43 11-54 33-28 0 0Z" fill="currentColor" fillOpacity=".1" />
            ))}
            <path d="M-12 0c-7-18 18-27 26-12C30 1 6 24-7 13-20 7-4-11 6-3 15 6 2 13-2 6" />
          </g>
        </svg>
      ))}
      {Array.from({ length: 16 }, (_, index) => (
        <span className="schedule__firefly" key={`firefly-${index}`} style={{
          '--glow-x': `${index % 2 === 0 ? 5 + (index * 7) % 15 : 80 + (index * 7) % 15}%`,
          '--glow-y': `${8 + index * 5.7}%`,
          '--glow-delay': `${index * -.9}s`,
          '--glow-duration': `${4 + index % 3}s`,
        } as CSSProperties} />
      ))}
    </div>
  )
}

function Schedule() {
  return (
    <section className="schedule" id="schedule" aria-labelledby="schedule-title">
      <ScheduleAtmosphere />
      <div className="schedule__container">
        <header className="schedule__heading">
          <h2 className="schedule__title" id="schedule-title">Тайминг</h2>
          <p className="schedule__date">{weddingData.date.full}</p>
        </header>

        <ol className="schedule__list">
          {mainMoments.map((item, index) => (
            <li className="schedule__item" key={item.time}>
              <svg className="schedule__thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={index % 2 === 0 ? 'M80 0 C98 30 2 70 20 100' : 'M20 0 C2 30 98 70 80 100'} />
              </svg>
              <div className="schedule__moment">
              <div className="schedule__icon"><MomentIcon index={item.sourceIndex} /></div>
              <div className="schedule__event">
                <time className="schedule__time" dateTime={`${weddingData.date.iso}T${item.time}`}>
                  {item.time}
                </time>
                <h3 className="schedule__event-title">{item.title}</h3>
                <details className="schedule__details">
                  <summary>Подробнее <svg viewBox="0 0 12 8" fill="none" aria-hidden="true"><path d="m2 2 4 4 4-4" /></svg></summary>
                  <p>{item.description}</p>
                </details>
              </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="schedule__note">Время отдельных событий может немного измениться</p>
      </div>
    </section>
  )
}

export default Schedule
