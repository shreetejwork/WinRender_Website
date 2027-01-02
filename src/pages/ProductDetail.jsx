import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Check, ArrowRight } from 'lucide-react'

const details = {
  smx: { name: 'SMx', eyebrow: 'Pharmaceutical metal detector', text: 'Unparalleled detection accuracy in a user-friendly, touchscreen-controlled system.', image: '/assets/md-smx.png', testPieces: true, features: ['Ferrous, non-ferrous and SS-316 detection', '250 product recipes', '3500+ event records', 'Auto learning and validation', 'Live batch and rejection tracking', 'FDA 21 CFR Part 11-ready architecture'] },
  clx: { name: 'CLx', eyebrow: 'Pharmaceutical metal detector', text: 'A compact and dependable metal detection solution for routine pharmaceutical inspection requirements.', image: '/assets/md-clx.png', testPieces: true, features: ['Reliable detection for ferrous, non-ferrous and stainless-steel contaminants', 'Colour touchscreen interface', '250 product data recipes', '3000+ event memory', 'Automatic periodic self-check', 'Simple installation and operation'] },
  deduster: { name: 'Elevating De-Duster', eyebrow: 'Tablet de-burring & de-dusting', text: 'Efficient removal of dust and burrs with continuous elevated tablet conveying.', image: '/assets/de-duster.png', features: ['Multi-layer de-dusting', 'Vibration and compressed air', 'All contact parts in SS-316L', 'Adjustable product conveying', 'Easy washdown construction', 'Compatible with tablet presses and detectors'] },
  combo: { name: 'Combo (MD+DD)', eyebrow: 'Integrated pharmaceutical inspection system', text: 'A complete detection and tablet de-dusting solution controlled through the metal detector operating interface.', image: '/assets/combo-md-dd.png', testPieces: true, features: ['Metal detection and de-dusting in one integrated system', 'De-duster ON/OFF control from the metal detector interface', 'Integrated batch and rejection monitoring', 'Automatic tablet conveying and de-dusting', 'Shared product and system settings', 'Compact, coordinated pharmaceutical line operation'] },
}

export default function ProductDetail() {
  const { slug } = useParams()
  const product = details[slug] || details.smx
  return <>
    <PageHero eyebrow={product.eyebrow} title={`Model ${product.name}`} text={product.text} image={product.image} />
    <section className="section">
      <div className="container">
        <div className="split-grid detail-grid">
          <Reveal>
            <span className="eyebrow">Key capabilities</span>
            <h2>Designed for dependable operation.</h2>
          </Reveal>
          <Reveal delay={0.08}><div className="check-list">{product.features.map((item) => <div key={item}><span><Check size={16} /></span>{item}</div>)}</div></Reveal>
          {product.testPieces && (
            <div className="test-piece-visuals">
              <div className="test-piece-grid">
                <figure className="test-piece-card">
                  <img src="/assets/test-piece-fe.png" alt="Certified 0.3 mm ferrous (Fe) test piece." />
                  <figcaption><strong>0.3 mm</strong><span>Ferrous (Fe)</span></figcaption>
                </figure>
                <figure className="test-piece-card">
                  <img src="/assets/test-piece-non-ferrous.png" alt="Certified 0.3 mm non-ferrous test piece." />
                  <figcaption><strong>0.3 mm</strong><span>Non-ferrous</span></figcaption>
                </figure>
                <figure className="test-piece-card">
                  <img src="/assets/test-piece-ss316.png" alt="Certified 0.4 mm stainless-steel (SS-316) test piece." />
                  <figcaption><strong>0.4 mm</strong><span>Stainless steel (SS-316)</span></figcaption>
                </figure>
              </div>
            </div>
          )}
          {product.testPieces && <p className="test-piece-note">Certified test samples demonstrate fine-particle detection for ferrous, non-ferrous and stainless-steel contaminants.</p>}
        </div>
      </div>
    </section>
    <section className="section section-tinted">
      <div className="container spec-grid">
        {[['Aperture', '100 × 30 mm'], ['Operating height', '450–1250 mm'], ['Temperature', '-10° to 40°C'], ['Humidity', '30–85% RH'], ['Power', '110–240 VAC'], ['Interfaces', 'USB / RS-232 / LAN']].map(([k,v]) => <Reveal className="spec" key={k}><span>{k}</span><strong>{v}</strong></Reveal>)}
      </div>
    </section>
    <section className="cta-band compact"><div className="container cta-inner"><div><span className="eyebrow eyebrow-light">Product enquiry</span><h2>Configure the right system for your line.</h2></div><Link className="button button-white" to="/contact">Request a quote <ArrowRight size={18} /></Link></div></section>
  </>
}
