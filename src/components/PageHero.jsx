import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-grid">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </Reveal>
        <Reveal className="page-hero-visual" delay={0.12}>
          <span className="page-hero-ring ring-one" />
          <span className="page-hero-ring ring-two" />
          {image && <div className="page-hero-image"><img src={image} alt="" /></div>}
        </Reveal>
      </div>
    </section>
  )
}
