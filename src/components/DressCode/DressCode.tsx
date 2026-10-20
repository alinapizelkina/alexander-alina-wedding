import './DressCode.css'

function OutfitIllustration() {
  return (
    <svg className="dress-code__illustration" viewBox="0 0 340 300" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path fill="#e8ebdf" stroke="none" d="M28 268V122a94 94 0 0 1 188 0v146Z" />
        <path fill="#eee2d7" stroke="none" d="M163 269V130a74 74 0 0 1 148 0v139Z" />
        <path d="M61 269h235" opacity=".35" />
        <g transform="rotate(-6 109 165)">
          <path d="M99 50c0-12 17-12 17-1 0 8-9 8-9 16m0 0L64 87h88Z" />
          <path fill="#a1aa8d" fillOpacity=".25" d="m79 88-21 12-15 76 19 5 17-53v72h58v-72l17 53 19-5-15-76-22-12-27 10Z" />
          <path d="m81 88 26 12 28-12m-28 12-17 37-11-18 7-8-7-7m29-4 16 37 12-18-7-8 7-7m-29 32v61M79 157h17m25 0h16" />
          <path d="M84 200 78 263h24l7-50 7 50h23l-7-63M87 263l-3 6h19m14-6v6h24" />
          <circle cx="109" cy="157" r="1.2" /><circle cx="109" cy="175" r="1.2" />
          <path d="m97 96 11 8 11-8m-11 8v19" />
        </g>
        <g transform="rotate(6 238 168)">
          <path d="M231 52c0-12 17-12 17-1 0 8-9 8-9 16m0 0-36 20h72Z" />
          <path fill="#c4a28f" fillOpacity=".28" d="m218 88-4 23c-2 13 8 23 11 32-5 28-26 67-35 116 28 14 68 14 97 0-9-49-30-88-35-116 3-9 13-19 11-32l-4-23-9 22-11 7-12-7Z" />
          <path d="m218 88 9 22 12 7 11-7 9-22m-34 55c8 4 19 4 27 0m-13 5v111m-10-108c-1 34-12 64-16 103m34-103c2 36 12 64 17 103M203 240c8 7 17 10 26 11m17 0c9-1 18-4 26-11" opacity=".8" />
          <path d="m225 144 27 2m-25 0c-16 3-18 12-9 11l19-10m12 0c16 2 20 12 10 11l-18-11" />
        </g>
        <path d="M18 236c2-27 6-43 19-60m-14 42c-16-7-20-18-18-27 15 5 21 13 18 27Zm6-20c17-2 24-11 24-21-14 0-24 8-24 21Z" opacity=".6" />
      </g>
    </svg>
  )
}

function WhiteDressIllustration() {
  return (
    <svg className="dress-code__illustration dress-code__illustration--white" viewBox="0 0 220 270" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 245V98a80 80 0 0 1 160 0v147" opacity=".25" />
        <path d="M101 32c0-11 16-11 16-1 0 7-8 8-8 14m0 0L70 68h78Z" />
        <path fill="#fffefb" d="m88 68-15 13 13 31 4 18c-6 29-30 66-40 106 34 14 85 14 119 0-10-40-35-77-41-106l4-18 13-31-15-13c-4 12-12 18-21 18S92 80 88 68Z" />
        <path d="M73 81c13 10 25 13 36 13s24-3 36-13M90 130c12 4 25 4 38 0M100 94l-5 30m24-30 5 30" />
        <path d="M101 139c-3 29-14 63-21 95m30-94v98m9-99c4 28 15 63 22 95" opacity=".55" />
        <path d="M63 225c28 14 64 14 93 0m-91 9c27 11 59 11 89 0" opacity=".5" />
        <path d="m109 133-13-6c-8-4-12 8-3 9l16-3 14-6c8-4 12 8 3 9Zm-3 3-6 17m13-17 7 17" />
        <path d="M171 197c18-17 25-38 22-62m-5 35c-12-3-17-13-15-22 12 3 17 12 15 22Zm6-20c11-4 16-13 13-22-10 4-15 12-13 22Z" opacity=".5" />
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
                Белый цвет - только для невесты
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
            Главное украшение праздника - ваше хорошее настроение
          </p>
        </div>
      </div>
    </section>
  )
}

export default DressCode