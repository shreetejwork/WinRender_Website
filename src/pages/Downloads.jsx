import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { Download, FileText } from 'lucide-react'

export default function Downloads() {
  return <>
    <PageHero eyebrow="Resources" title="Technical documentation." text="Product specifications and operating interface resources." />
    <section className="section"><div className="container download-grid">
      <Reveal className="download-card"><div className="download-icon"><FileText /></div><div><span>Operating interface guide</span><h3>Metal Detector — Operating Interface</h3><p>27-page guide covering dashboard, batch control, reports, settings and diagnostics.</p></div><a className="download-button" href="/assets/MD_Features.pdf" download aria-label="Download metal detector guide"><Download /></a></Reveal>
    </div></section>
  </>
}
