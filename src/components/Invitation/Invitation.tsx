import { useMemo } from 'react'

import { weddingData } from '../../data/wedding'
import WeddingCalendar from '../WeddingCalendar/WeddingCalendar'

import './Invitation.css'


function Invitation() {
  const guestName = useMemo(() => {
    const params = new URLSearchParams(
      window.location.search
    )

    const guest = params.get('guest')

    if (!guest) {
      return null
    }

    const cleanedGuest =
      guest
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 60)

    return cleanedGuest || null
  }, [])


  return (
    <section
      className="invitation"
      id="invitation"
    >
      <div
        className="invitation__leaf invitation__leaf--left"
        aria-hidden="true"
      />

      <div
        className="invitation__leaf invitation__leaf--right"
        aria-hidden="true"
      />


      <div className="invitation__container">

        <div className="invitation__text">

          <p className="invitation__label">
            Приглашение
          </p>


          {guestName ? (
            <>

              <h2 className="invitation__title invitation__title--personal">
                {guestName},
                <span>
                  будем рады видеть вас
                </span>
              </h2>
            </>
          ) : (
            <h2 className="invitation__title">
              Дорогие родные
              <br />
              и близкие!
            </h2>
          )}


          <div
            className="invitation__divider"
            aria-hidden="true"
          >
            <span />

            <span className="invitation__divider-dot" />

            <span />
          </div>


          <p>
            В нашей жизни скоро состоится
            очень важное и радостное событие -
            наша свадьба!
          </p>


          <p>
            Мы будем счастливы разделить
            этот особенный день с самыми
            близкими людьми и будем счастливы
            видеть вас среди наших гостей.
          </p>


          <p className="invitation__signature">
            С любовью,

            <span>
              {weddingData.groom}
              {' '}и{' '}
              {weddingData.bride}
            </span>
          </p>

        </div>


        <WeddingCalendar />

      </div>
    </section>
  )
}


export default Invitation