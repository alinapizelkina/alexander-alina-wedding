import { useState } from 'react'
import './RSVP.css'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSchSMmqDP6oh_7GxUeWqM801u7HejEgugTuu55yxKz32fpVBw/viewform?usp=dialog'

function RSVP() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <section className="rsvp" id="rsvp">
      <div
        className="rsvp__background-word"
        aria-hidden="true"
      >
        reply
      </div>

      <div className="rsvp__container">
        

        <h2 className="rsvp__title">
          Будете
          <span>с нами?</span>
        </h2>

        <p className="rsvp__intro">
          Нам очень важно знать, кто разделит
          этот день вместе с нами.
        </p>

        <div className="rsvp__card">
          <div className="rsvp__card-top">
            <div className="rsvp__card-copy">
              <p className="rsvp__handwriting">
                Анкета гостя
              </p>

              <h3>
                Расскажите нам немного о себе
              </h3>

              <p>
                Ответы помогут нам заранее продумать
                трансфер, меню и напитки, чтобы в день
                свадьбы вам было комфортно.
              </p>
            </div>

            <div
              className="rsvp__date"
              aria-hidden="true"
            >
              <span>16</span>

              <small>07 · 27</small>
            </div>
          </div>

          
          <div className="rsvp__action">
            <button
              className="rsvp__button"
              type="button"
              aria-expanded={isFormOpen}
              aria-controls="guest-form"
              onClick={() => setIsFormOpen((current) => !current)}
            >
              <span>
                {isFormOpen
                  ? 'Скрыть анкету'
                  : 'Заполнить анкету'}
              </span>

              <span
                className={`rsvp__button-arrow ${
                  isFormOpen
                    ? 'rsvp__button-arrow--open'
                    : ''
                }`}
                aria-hidden="true"
              >
                ↓
              </span>
            </button>

            <p>
              Это займёт всего несколько минут
            </p>
          </div>

          {isFormOpen && (
            <div
              className="rsvp__form-area"
              id="guest-form"
            >
            

              <div className="rsvp__google-form">
                <iframe
                  className="rsvp__google-form-frame"
                  src={GOOGLE_FORM_URL}
                  title="Анкета гостя на свадьбу Александра и Алины"
                  loading="lazy"
                >
                  Загрузка анкеты…
                </iframe>
              </div>
            </div>
          )}

         
        </div>
      </div>
    </section>
  )
}

export default RSVP