import './App.css'
import { siteContent } from './content'
import Waitlist from './components/Waitlist'

function App() {
  const { brand, header, hero, audience, features, flow, faq, footer } =
    siteContent
  const logoUrl = `${import.meta.env.BASE_URL}app-logo.png`
  const imageUrl = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`

  const textWithBreaks = (text) =>
    text.split('\n').map((line, index, lines) => (
      <span key={`${line}-${index}`}>
        {line}
        {index < lines.length - 1 && <br />}
      </span>
    ))

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={`${brand} 홈`}>
            <img className="brand-logo" src={logoUrl} alt="" />
            <span>{brand}</span>
          </a>
          <nav className="nav-links" aria-label="주요 메뉴">
            {header.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
            <a className="nav-cta" href="#waitlist">사전 등록</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{textWithBreaks(hero.title)}</h1>
            <p className="hero-description">{textWithBreaks(hero.description)}</p>
            <a className="primary-button" href="#waitlist">
              {hero.cta}
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-art">
            <img
              className="hero-app-image"
              src={imageUrl('hero-app.png')}
              alt="B:Scene 밴드 탐색 화면과 오디오 라이브 화면을 보여주는 두 대의 휴대폰"
            />
          </div>
        </section>

        <section className="section audience-section" id="audience">
          <div className="section-heading">
            <p className="section-index">01 / 누구의 씬인가요</p>
            <h2>{textWithBreaks(audience.title)}</h2>
          </div>
          <div className="audience-grid">
            {audience.cards.map((card) => (
              <article className="audience-card" key={card.label}>
                <div className="audience-image-frame">
                  <img
                    className="audience-image"
                    src={imageUrl(card.image)}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="audience-card-content">
                  <span className="card-number">{card.accent}</span>
                  <p className="card-label">{card.label}</p>
                  <h3>{textWithBreaks(card.title)}</h3>
                  <p>{textWithBreaks(card.description)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section features-section" id="features">
          <div className="section-heading">
            <p className="section-index">02 / 주요 기능</p>
            <h2>{textWithBreaks(features.title)}</h2>
          </div>
          <div className="feature-grid">
            {features.cards.map((card) => (
              <article className="feature-card" key={card.label}>
                <div className="feature-art">
                  <img
                    src={imageUrl(card.image)}
                    alt={card.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <p className="card-label">{card.label}</p>
                <h3>{textWithBreaks(card.title)}</h3>
                <p>{textWithBreaks(card.description)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section flow-section" id="flow">
          <div className="section-heading">
            <p className="section-index">03 / 이용 흐름</p>
            <h2>{textWithBreaks(flow.title)}</h2>
          </div>
          <ol className="flow-list">
            {flow.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <div>
                  <h3>{textWithBreaks(step.title)}</h3>
                  <p>{textWithBreaks(step.description)}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section faq-section" id="faq">
          <div className="section-heading">
            <p className="section-index">FAQ</p>
            <h2>{faq.title}</h2>
          </div>
          <div className="faq-list">
            {faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />
      </main>

      <footer>
        <a className="brand footer-brand" href="#top">
          <img className="brand-logo" src={logoUrl} alt="" />
          <span>{brand}</span>
        </a>
        <p>{footer}</p>
      </footer>
    </>
  )
}

export default App
