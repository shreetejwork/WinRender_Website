import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Gauge,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "../components/Reveal";
import { products } from "../data/products";

export default function Home() {
  const heroImages = [
    { src: "/assets/md-smx.png", alt: "SMx pharmaceutical metal detector" },
    { src: "/assets/de-duster.png", alt: "Elevating de-duster system" },
    {
      src: "/assets/combo-md-dd.png",
      alt: "Integrated combo metal detector and de-duster",
    },
  ];
  const [activeHeroImage, setActiveHeroImage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveHeroImage((current) => (current + 1) % heroImages.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-grid container">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <span className="eyebrow">Reliability you can trust</span>
            <h1>
              World-class pharmaceutical <em>metal detection system</em>
            </h1>
            <p>
              Precision-engineered systems for accurate contamination detection,
              efficient tablet de-dusting and reliable pharmaceutical
              production.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/products">
                Explore products <ArrowRight size={18} />
              </Link>
              <Link className="text-link" to="/contact">
                Talk to an engineer <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="hero-proof">
              <div>
                <strong>22+</strong>
                <span>Years of expertise</span>
              </div>
              <div>
                <strong>cGMP</strong>
                <span>Built for compliance</span>
              </div>
              <div>
                <strong>360°</strong>
                <span>Four-quadrant detection</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.12 }}
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            {heroImages.map((image, index) => (
              <img
                key={image.src}
                className={
                  index === activeHeroImage
                    ? "hero-machine active"
                    : "hero-machine"
                }
                src={image.src}
                alt={image.alt}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="container trust-grid">
          {[
            "Pharmaceutical",
            "Solid Dose",
            "Tablets",
            "Capsules",
            "Coated Tablets",
            "Granules",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-heading">
            <div>
              <span className="eyebrow">Our product range</span>
              <h2>Engineered for critical production.</h2>
            </div>
            <Link className="text-link" to="/products">
              View all solutions <ArrowRight size={16} />
            </Link>
          </Reveal>
          <div className="product-grid">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={i * 0.08}>
                <Link className="product-card" to={`/products/${product.slug}`}>
                  <div className="product-card-top">
                    <span>{product.accent}</span>
                    <ArrowUpRight size={20} />
                  </div>
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                  </div>
                  <div className="product-card-copy">
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.summary}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <Reveal className="center-heading">
            <span className="eyebrow">Why WinRender</span>
            <h2>Built around quality and reliability.</h2>
          </Reveal>
          <div className="feature-grid">
            {[
              [
                ShieldCheck,
                "International standards",
                "Designed around cGMP, HACCP and FDA Title 21 CFR Part 11 practices.",
              ],
              [
                Gauge,
                "Exceptional accuracy",
                "High sensitivity to ferrous, non-ferrous and stainless-steel contaminants.",
              ],
              [
                Zap,
                "Automation-ready",
                "Fast product recall, validation workflows and integrated diagnostics.",
              ],
              [
                BadgeCheck,
                "Complete traceability",
                "Secure batch, audit and event records for confident review.",
              ],
            ].map(([Icon, title, text]) => (
              <Reveal className="feature-card" key={title}>
                <div className="icon-box">
                  <Icon size={24} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <Reveal>
            <span className="eyebrow eyebrow-light">Start a conversation</span>
            <h2>Need a solution built for your line?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link className="button button-white" to="/contact">
              Contact our team <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
