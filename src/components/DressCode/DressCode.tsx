import './DressCode.css'

function DressCode() {
  return (
    <section className="dress-code" id="dress-code">
      <div className="dress-code__decor dress-code__decor--left" />
      <div className="dress-code__decor dress-code__decor--right" />

      <div className="dress-code__container">
        <p className="dress-code__label">Dress code</p>

        <h2 className="dress-code__title">
          Ваш праздничный
          <span>образ</span>
        </h2>

        <p className="dress-code__intro">
          Для нас самое главное — чтобы в этот день вы чувствовали себя
          комфортно и празднично.
        </p>

        <div className="dress-code__content">
          <div className="dress-code__freedom">
            <span className="dress-code__icon" aria-hidden="true">
              ✦
            </span>

            <h3>Свободная цветовая палитра</h3>

            <p>
              Вы можете выбрать наряд любого цвета и стиля, который вам
              нравится и соответствует праздничному настроению.
            </p>
          </div>

          <div className="dress-code__important">
            <div className="dress-code__white-circle" aria-hidden="true">
              <span>♡</span>
            </div>

            <div className="dress-code__important-text">
              <p className="dress-code__important-label">
                Важная просьба
              </p>

              <h3>Белый цвет — только для невесты</h3>

              <p>
                Убедительная просьба воздержаться от полностью белых и
                близких к свадебному белому образов, чтобы в этот день
                в белом была только невеста.
              </p>
            </div>
          </div>
        </div>

        <p className="dress-code__footer">
          Благодарим вас за понимание и заботу об атмосфере нашего
          праздника
        </p>
      </div>
    </section>
  )
}

export default DressCode