import { weddingData } from '../../data/wedding'
import WeddingCalendar from '../WeddingCalendar/WeddingCalendar'
import './Invitation.css'

function Invitation() {
  return (
    <section className="invitation" id="invitation">
      <div className="invitation__leaf invitation__leaf--left" />
      <div className="invitation__leaf invitation__leaf--right" />

      <div className="invitation__container">
        <div className="invitation__text">
          <p className="invitation__label">Wedding day</p>

          <h2 className="invitation__title">
            Дорогие родные
            <br />и близкие!
          </h2>

          <div className="invitation__divider">
            <span />
            <span className="invitation__heart">♡</span>
            <span />
          </div>

          <p>
            В нашей жизни скоро состоится очень важное и радостное событие
            - наша свадьба!
          </p>

          <p>
            Мы хотим разделить этот особенный день с самыми близкими
            людьми и будем счастливы видеть вас среди наших гостей.
          </p>

          <p className="invitation__signature">
            С любовью,

            <span>
              {weddingData.groom} и {weddingData.bride}
            </span>
          </p>
        </div>

        <WeddingCalendar />
      </div>
    </section>
  )
}

export default Invitation