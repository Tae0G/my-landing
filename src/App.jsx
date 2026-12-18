import './App.css'
import { siteContent } from './content'
import Waitlist from './components/Waitlist'

function App() {
  const { brand, header, hero, audience, features, flow, faq, footer } =
    siteContent
  const logoUrl = `${import.meta.env.BASE_URL}app-logo.png`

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

          <div className="hero-art" aria-label="인디 밴드 무대 조명 이미지">
            <div className="stage-glow stage-glow-left" />
            <div className="stage-glow stage-glow-right" />
            <div className="record record-back"><span /></div>
            <div className="record record-front"><span /></div>
            <div className="equalizer" aria-hidden="true">
              {[35, 58, 78, 52, 92, 68, 44, 82, 55].map((height, index) => (
                <i key={index} style={{ '--bar-height': `${height}%` }} />
              ))}
            </div>
            <div className="live-pill"><span />LIVE</div>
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
                <span className="card-number">{card.accent}</span>
                <p className="card-label">{card.label}</p>
                <h3>{textWithBreaks(card.title)}</h3>
                <p>{textWithBreaks(card.description)}</p>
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
            {features.cards.map((card, index) => (
              <article className="feature-card" key={card.label}>
                <div className={`feature-icon feature-icon-${index + 1}`} aria-hidden="true">
                  {index === 0 && <><span /><span /><span /></>}
                  {index === 1 && <><span /><i /></>}
                  {index === 2 && <><span /><i /></>}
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
