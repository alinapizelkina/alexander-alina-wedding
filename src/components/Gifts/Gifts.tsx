import { weddingData } from '../../data/wedding'
import './Gifts.css'

function Gifts() {
  const initials =
    `${weddingData.groom.charAt(0)}${weddingData.bride.charAt(0)}`

  return (
    <section className="gifts" id="gifts">
      <div className="gifts__glow gifts__glow--top" aria-hidden="true" />
      <div className="gifts__glow gifts__glow--bottom" aria-hidden="true" />

      <div className="gifts__monogram" aria-hidden="true">
        {initials}
      </div>

      <div className="gifts__container">
        <header className="gifts__heading">
          <p className="gifts__eyebrow">
                Несколько слов от нас
          </p>

          <h2 className="gifts__title">
            Самое ценное —
            <span>вы рядом</span>
          </h2>
        </header>

        <div className="gifts__content">
          <div className="gifts__statement">
            <span className="gifts__number"></span>

            <div>
              <p className="gifts__small-title">
                О подарках
              </p>

              <p className="gifts__lead">
                Главный подарок для нас —
                возможность разделить этот день
                с вами.
              </p>

              <p className="gifts__text">
                Если вы захотите сделать нам подарок,
                мы будем благодарны за вклад в начало
                нашей семейной истории и будущий дом.
              </p>
            </div>
          </div>

         
        </div>

        
      </div>
    </section>
  )
}

export default Gifts