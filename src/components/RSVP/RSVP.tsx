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
              className="rsvp__reply-art"
              aria-hidden="true"
            >
              <svg viewBox="0 0 160 170" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M24 65 80 26l56 39v75H24ZM24 65l56 43 56-43M24 140l40-43m72 43-40-43" />
                <path fill="#fffdf7" d="M40 77V35h80v42l-40 31Z" />
                <path d="M56 49h30m-30 9h48M56 85l8 7 13-16" />
                <path d="m96 85-7-7c-7-7 3-13 7-6 4-7 14-1 7 6Z" />
                <path d="M33 158c30-5 64-5 94 0M133 27l6-6m-2 18h9M119 17V8" />
              </svg>
              <span>ждем вашего ответа</span>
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
