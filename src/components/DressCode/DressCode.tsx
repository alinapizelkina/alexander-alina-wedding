import './DressCode.css'

function OutfitIllustration() {
  return (
    <svg
      className="dress-code__illustration"
      viewBox="0 0 240 200"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Вешалка слева */}

        <path d="M56 38c0-9 13-9 13 0 0 5-6 6-6 12" />
        <path d="M63 50 27 72h72Z" />

        {/* Пиджак */}

        <path d="M43 70 22 84l10 30 11-6v62h40v-62l11 6 10-30-21-14" />
        <path d="M43 70 54 85l9-13 9 13 11-15" />
        <path d="M63 72v98" />
        <path d="M47 111h10" />
        <circle cx="63" cy="112" r="1.5" />
        <circle cx="63" cy="128" r="1.5" />
        <circle cx="63" cy="144" r="1.5" />

        {/* Вешалка справа */}

        <path d="M170 38c0-9 13-9 13 0 0 5-6 6-6 12" />
        <path d="M177 50 137 72h80Z" />

        {/* Платье */}

        <path d="M155 72c7 9 37 9 44 0" />
        <path d="M155 72 145 96l14 18-25 56h86l-25-56 14-18-10-24" />
        <path d="M159 114c12 7 24 7 36 0" />
        <path d="M148 141h58" />
        <path d="M163 72c3 13 8 24 14 31 6-7 11-18 14-31" />

        {/* Нижняя декоративная линия */}

        <path d="M25 181c34-5 67-5 100 0 33 5 65 5 96 0" />
      </g>
    </svg>
  )
}

function WhiteDressIllustration() {
  return (
    <svg
      className="dress-code__illustration dress-code__illustration--white"
      viewBox="0 0 180 190"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M74 31c3 8 29 8 32 0" />
        <path d="M74 31 60 61l13 21-25 76h84l-25-76 13-21-14-30" />
        <path d="M73 82c11 7 23 7 34 0" />
        <path d="M61 123h58" />
        <path d="M67 105h46" />
        <path d="M77 31c2 9 4 17 13 27 9-10 11-18 13-27" />
        <path d="M90 58v26" />
        <path d="M52 158h76" />
      </g>
    </svg>
  )
}

function DressCode() {
  return (
    <section className="dress-code" id="dress-code">
      <div className="dress-code__background-word" aria-hidden="true">
        style
      </div>

      <div className="dress-code__container">
        <p className="dress-code__eyebrow">Dress code</p>

        <h2 className="dress-code__title">
          Ваш праздничный
          <span>образ</span>
        </h2>

        <div className="dress-code__card">
          <article className="dress-code__row">
            <div className="dress-code__picture">
              <OutfitIllustration />
            </div>

            <div className="dress-code__text dress-code__text--right">
              <p className="dress-code__handwriting">
                Свободный выбор
              </p>

              <span
                className="dress-code__arrow dress-code__arrow--left"
                aria-hidden="true"
              >
                ↜
              </span>

              <p className="dress-code__description">
                Выбирайте наряд любого цвета и стиля, в котором будете
                чувствовать себя красиво, празднично и комфортно.
              </p>

              <p className="dress-code__description">
                Специальной цветовой палитры для гостей не предусмотрено.
              </p>
            </div>
          </article>

          <div className="dress-code__separator" aria-hidden="true">
            <span />
            <span className="dress-code__separator-heart">♡</span>
            <span />
          </div>

          <article className="dress-code__row dress-code__row--white">
            <div className="dress-code__text dress-code__text--left">
              <p className="dress-code__handwriting">
                Важная просьба
              </p>

              <span
                className="dress-code__arrow dress-code__arrow--right"
                aria-hidden="true"
              >
                ↝
              </span>

              <h3 className="dress-code__important-title">
                Белый цвет — только для невесты
              </h3>

              <p className="dress-code__description">
                Пожалуйста, воздержитесь от полностью белых образов,
                чтобы в этот день в белом была только невеста.
              </p>
            </div>

            <div className="dress-code__picture">
              <div className="dress-code__white-badge">
                <WhiteDressIllustration />
              </div>
            </div>
          </article>

          <p className="dress-code__final-note">
            Главное украшение праздника — ваше хорошее настроение
          </p>
        </div>
      </div>
    </section>
  )
}

export default DressCode