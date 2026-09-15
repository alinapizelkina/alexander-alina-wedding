import './RSVP.css'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSchSMmqDP6oh_7GxUeWqM801u7HejEgugTuu55yxKz32fpVBw/viewform?usp=dialog'


function RSVP() {
  return (
    <section className="rsvp" id="rsvp">

      <div className="rsvp__container">

        <header className="rsvp__header">

          <p className="rsvp__label">
            Обратная связь
          </p>


          <h2 className="rsvp__title">
            Будете
            <span>
              с нами?
            </span>
          </h2>


          <p className="rsvp__description">
            Пожалуйста, заполните небольшую анкету.
            Нам важно знать, кто разделит этот день
            вместе с нами.
          </p>

        </header>



        <div className="rsvp__paper">


          <div className="rsvp__paper-top">

            <span>
              16 · 07 · 27
            </span>


            <div className="rsvp__initials">
              АА
            </div>

          </div>



          <div className="rsvp__form">

            <iframe
              src={GOOGLE_FORM_URL}
              title="RSVP"
              loading="lazy"
            >
              Загрузка анкеты...
            </iframe>

          </div>


        </div>



        <footer className="rsvp__footer">

          <span />

          <p>
            Спасибо, что будете частью
            нашей истории
          </p>

          <span />

        </footer>


      </div>

    </section>
  )
}


export default RSVP