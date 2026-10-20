import { weddingData } from '../../data/wedding'
import './Gifts.css'

function Gifts() {
  return (
    <section className="gifts" id="gifts" aria-labelledby="gifts-title">
      <div className="gifts__container">
        <header className="gifts__heading">
          <p className="gifts__eyebrow">Несколько слов от нас</p>
          <h2 className="gifts__title" id="gifts-title">
            Самое ценное —<span>вы рядом</span>
          </h2>
        </header>

        <div className="gifts__card">
          <div className="gifts__picture" aria-hidden="true">
            <svg viewBox="0 0 280 260" fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M33 222V121a107 107 0 0 1 214 0v101Z" fill="#eceddf" stroke="none" />
              <ellipse cx="140" cy="230" rx="100" ry="7" fill="currentColor" stroke="none" opacity=".07" />
              <path d="M184 86V48h21v57" fill="#e8dfcc" />
              <path d="M181 48h27v-7h-27Z" fill="#d5dcc5" />
              <path d="M66 112v108h148V112l-74-64Z" fill="#fffdf5" />
              <path d="m50 117 90-79 90 79-8 9-82-72-82 72Z" fill="#d4dcc2" />
              <path d="m67 115 73-63 73 63M75 213h130" opacity=".4" />
              <path d="M122 220v-59a18 18 0 0 1 36 0v59Z" fill="#e7ddc9" />
              <path d="M128 213v-51a12 12 0 0 1 24 0v51Z" opacity=".45" />
              <circle cx="148" cy="183" r="1.8" fill="currentColor" stroke="none" />
              <path d="M115 220h50v6h-50Zm-7 6h64v6h-64Z" fill="#f5efdf" />
              <g fill="#f3e6c4">
                <rect x="80" y="128" width="26" height="38" rx="11" />
                <rect x="174" y="128" width="26" height="38" rx="11" />
              </g>
              <path d="M93 130v34m-11-17h22m83-17v34m-11-17h22" opacity=".7" />
              <path d="M77 166h32v5H77Zm94 0h32v5h-32Z" fill="#d4dcc2" />
              <path d="M129 98c-10-12 3-20 11-10 8-10 21-2 11 10l-11 11Z" fill="#e5c9ba" />
              <path d="M76 202h24l-4 18H80Zm104 0h24l-4 18h-16Z" fill="#dfcfba" />
              <path d="M88 202v-19m0 9c-12 0-14-7-12-12 10 0 14 6 12 12Zm0-5c12 0 15-7 13-12-10 0-15 6-13 12Zm104 15v-19m0 9c-12 0-14-7-12-12 10 0 14 6 12 12Zm0-5c12 0 15-7 13-12-10 0-15 6-13 12Z" fill="#dbe2cc" />
              <path d="M47 222c-13-22-17-48-9-71m4 48c-18-3-25-14-23-26 16 2 25 11 23 26Zm-4-28c15-4 21-15 17-25-14 4-20 13-17 25Zm194 51c13-22 17-48 9-71m-4 48c18-3 25-14 23-26-16 2-25 11-23 26Zm4-28c-15-4-21-15-17-25 14 4 20 13 17 25Z" fill="#dbe2cc" />
              <path d="M34 232h212" opacity=".45" />
            </svg>
            <span className="gifts__picture-note">для нашей семьи</span>
          </div>

          <div className="gifts__copy">
            <p className="gifts__handwriting">О подарках</p>
            <p className="gifts__lead">Главный подарок для нас — возможность разделить этот день с вами.</p>
            <p className="gifts__text">
              Если вы захотите сделать нам подарок,
              мы будем благодарны за вклад в начало
              нашей семейной истории и будущий дом.
            </p>
          </div>
          <p className="gifts__signature">С любовью, <span>{weddingData.groom} и {weddingData.bride}</span></p>
        </div>
      </div>
    </section>
  )
}

export default Gifts
