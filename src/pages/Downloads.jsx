import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { useRef, useState } from 'react'
import { Download, FileText, Play, X } from 'lucide-react'

const productVideos = [
  {
    title: 'DD-10S De-Duster',
    description: 'See the DD-10S de-dusting system in operation.',
    src: '/assets/dd-10s-demo.mp4',
  },
  {
    title: 'SMx Metal Detector',
    description: 'See the SMx metal detection system in operation.',
    src: '/assets/smx-demo.mp4',
  },
]

export default function Downloads() {
  const [activeVideo, setActiveVideo] = useState(null)
  const videoDialogRef = useRef(null)

  const openVideo = (video) => {
    setActiveVideo(video)
    const dialog = videoDialogRef.current
    if (dialog && !dialog.open) dialog.showModal()
  }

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
    <section className="section section-tinted">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Product videos</span>
            <h2>See our systems in action.</h2>
          </div>
        </div>
        <div className="video-grid">
          {productVideos.map((video, index) => (
            <Reveal className="video-card" delay={index * 0.08} key={video.src}>
              <button
                className="video-preview"
                type="button"
                onClick={() => openVideo(video)}
                aria-label={`Play ${video.title} video`}
              >
                <span className="video-play"><Play size={26} fill="currentColor" /></span>
              </button>
              <div className="video-card-copy">
                <span>Product demonstration</span>
                <h3>{video.title}</h3>
                <p>{video.description}</p>
                <button className="video-watch" type="button" onClick={() => openVideo(video)}>
                  <Play size={16} /> Watch video
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
    <dialog
      className="video-dialog"
      ref={videoDialogRef}
      aria-labelledby="video-dialog-title"
      onClose={() => setActiveVideo(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
    >
      {activeVideo && (
        <>
          <div className="video-dialog-header">
            <div>
              <span>Product demonstration</span>
              <h2 id="video-dialog-title">{activeVideo.title}</h2>
            </div>
            <button type="button" className="video-dialog-close" onClick={() => videoDialogRef.current?.close()} aria-label="Close video">
              <X size={22} />
            </button>
          </div>
          <video key={activeVideo.src} src={activeVideo.src} controls autoPlay playsInline preload="metadata" aria-label={activeVideo.title} />
        </>
      )}
    </dialog>
  </>
}
