import './RSVP.css'

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSchSMmqDP6oh_7GxUeWqM801u7HejEgugTuu55yxKz32fpVBw/viewform?usp=dialog'

function RSVP() {
  return (
    <section className="rsvp" id="rsvp">
      <div className="rsvp__decor rsvp__decor--left" />
      <div className="rsvp__decor rsvp__decor--right" />

      <div className="rsvp__container">
        <div className="rsvp__heading">
          <p className="rsvp__label">RSVP</p>

          <h2 className="rsvp__title">
            Подтвердите
            <span>присутствие</span>
          </h2>

          <p className="rsvp__intro">
            Пожалуйста, заполните небольшую анкету до указанной нами
            даты. Ваши ответы помогут правильно организовать трансфер,
            меню и напитки.
          </p>
        </div>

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

        <p className="rsvp__privacy">
          Информация используется только для организации свадебного дня
        </p>
      </div>
    </section>
  )
}

export default RSVP