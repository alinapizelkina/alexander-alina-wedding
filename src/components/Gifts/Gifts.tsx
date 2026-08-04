import './Gifts.css'

function GiftIllustration() {
  return (
    <svg
      className="gifts__illustration"
      viewBox="0 0 180 150"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M49 65h82v57H49z" />
        <path d="M42 54h96v22H42z" />
        <path d="M83 54v68M97 54v68" />

        <path d="M90 54c-22-4-33-18-24-27 8-8 21 3 24 27Z" />
        <path d="M90 54c22-4 33-18 24-27-8-8-21 3-24 27Z" />

        <path d="M90 54c-10-17-8-30 0-30s10 13 0 30Z" />

        <path d="M24 130c14-8 27-8 40 0 13 8 26 8 39 0 13-8 26-8 39 0" />
        <path d="M31 139c13-7 25-7 37 0 12 7 24 7 36 0 12-7 24-7 36 0" />
      </g>
    </svg>
  )
}

function BouquetIllustration() {
  return (
    <svg
      className="gifts__illustration"
      viewBox="0 0 180 170"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M61 76 82 152M91 70l-3 82M118 79 95 152" />
        <path d="M70 94c-17-8-26-21-20-31 6-9 20-4 24 9" />
        <path d="M111 96c18-7 28-20 23-31-5-10-20-5-25 8" />

        <path d="M56 69c-18-1-30-11-28-22 3-11 19-10 29 0" />
        <path d="M125 69c18-2 30-12 27-23-3-10-19-9-29 1" />

        <path d="M71 59c-12-10-15-24-6-31 9-7 21 2 25 15" />
        <path d="M108 58c12-10 15-24 6-31-9-7-21 2-25 15" />

        <path d="M75 71c-5-18 1-32 14-33 12 0 18 14 12 32" />

        <path d="M42 78c8-6 15-5 21 2M119 81c7-6 15-6 22-1" />
        <path d="M79 91c8-7 16-7 24-1" />

        <path d="M60 111c20 13 40 13 60 0" />
        <path d="M64 119c16 11 34 11 52 0" />

        <path d="M67 121 77 158M112 121l-10 37" />
        <path d="M77 158h25" />
        <path d="M72 137c11 5 24 5 36 0" />
      </g>
    </svg>
  )
}

function Gifts() {
  return (
    <section className="gifts" id="gifts">
      <div className="gifts__background-word" aria-hidden="true">
        wishes
      </div>

      <div className="gifts__container">
        <p className="gifts__eyebrow">Несколько пожеланий</p>

        <h2 className="gifts__title">
          Пара слов
          <span>о подарках</span>
        </h2>

        <div className="gifts__card">
          <article className="gifts__row gifts__row--gift">
            <div className="gifts__text gifts__text--left">
              <p className="gifts__handwriting">Подарки</p>

              <span
                className="gifts__arrow gifts__arrow--right"
                aria-hidden="true"
              >
                ↝
              </span>

              <p className="gifts__description">
                Если вы захотите сделать нам подарок, мы будем искренне
                благодарны за любой вклад в бюджет нашей будущей семьи.
              </p>
            </div>

            <div className="gifts__picture">
              <GiftIllustration />
            </div>
          </article>

          <div className="gifts__separator" aria-hidden="true">
            <span />
            <span className="gifts__separator-heart">♡</span>
            <span />
          </div>

          <article className="gifts__row gifts__row--flowers">
            <div className="gifts__picture">
              <BouquetIllustration />
            </div>

            <div className="gifts__text gifts__text--right">
              <p className="gifts__handwriting">Цветы</p>

              <span
                className="gifts__arrow gifts__arrow--left"
                aria-hidden="true"
              >
                ↜
              </span>

              <p className="gifts__description">
                Пожалуйста, не дарите нам цветы. После свадьбы мы почти
                сразу отправимся отдыхать и, к сожалению, не успеем
                насладиться их красотой.
              </p>
            </div>
          </article>

          <p className="gifts__final-note">
            Самым важным подарком для нас станет ваше присутствие
          </p>
        </div>
      </div>
    </section>
  )
}

export default Gifts