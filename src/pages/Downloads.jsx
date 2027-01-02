import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Download, FileText } from 'lucide-react'

export default function Downloads() {
  return <>
    <PageHero eyebrow="Resources" title="Technical documentation." text="Download product catalogs with model features and technical specifications." />
    <section className="section"><div className="container download-grid">
      <Reveal className="download-card">
        <div className="download-icon"><FileText /></div>
        <div>
          <span>SMx Metal Detector</span>
          <h3>SMx Product Catalog</h3>
          <p>Model overview, detection features and technical specifications.</p>
        </div>
        <a className="download-button" href="/assets/SMx_MD_Catalog.pdf" download="SMx_MD_Catalog.pdf" aria-label="Download SMx product catalog"><Download /></a>
      </Reveal>
      <Reveal className="download-card" delay={0.08}>
        <div className="download-icon"><FileText /></div>
        <div>
          <span>CLx Metal Detector</span>
          <h3>CLx Product Catalog</h3>
          <p>Model overview, detection features and technical specifications.</p>
        </div>
        <a className="download-button" href="/assets/CLx_MD_Catalog.pdf" download="CLx_MD_Catalog.pdf" aria-label="Download CLx product catalog"><Download /></a>
      </Reveal>
      <Reveal className="download-card" delay={0.16}>
        <div className="download-icon"><FileText /></div>
        <div>
          <span>Combo (MD+DD)</span>
          <h3>Combo Product Catalog</h3>
          <p>Integrated metal detection and de-dusting system overview.</p>
        </div>
        <a className="download-button" href="/assets/Combo_Model_Catalog.pdf" download="Combo_Model_Catalog.pdf" aria-label="Download Combo product catalog"><Download /></a>
      </Reveal>
      <Reveal className="download-card" delay={0.24}>
        <div className="download-icon"><FileText /></div>
        <div>
          <span>Elevating De-Duster</span>
          <h3>De-Duster Product Catalog</h3>
          <p>De-dusting features, product details and technical information.</p>
        </div>
        <a className="download-button" href="/assets/DD_Catalog.pdf" download="DD_Catalog.pdf" aria-label="Download De-Duster product catalog"><Download /></a>
      </Reveal>
    </div></section>
  </>
}
