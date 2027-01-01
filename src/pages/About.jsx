import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Compass } from "lucide-react";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About WinRender"
        title="Innovation backed by 22 years of engineering experience."
        text="A specialist manufacturer of pharmaceutical metal detectors and tablet de-dusting systems."
      />
      <section className="section">
        <div className="container split-grid">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2>Focused on quality, service and intelligent solutions.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="lead">
              WinRender Systems LLP designs and manufactures pharmaceutical
              metal detectors and tablet de-dusting systems with cGMP-ready
              features and international quality standards.
            </p>
            <p>
              Our team combines technical expertise with hands-on industry
              knowledge to deliver reliable contamination detection and tablet
              processing solutions for pharmaceutical manufacturers.
            </p>
            <Link className="text-link" to="/products">
              Explore our solutions <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container vision-grid">
          <Reveal className="vision-card">
            <Compass />
            <span>Vision</span>
            <h3>
              To develop by providing products and services that exceed customer
              requirements worldwide.
            </h3>
          </Reveal>
          <Reveal className="vision-card" delay={0.08}>
            <Target />
            <span>Mission</span>
            <h3>
              To be known worldwide as an innovative, efficient organisation
              delivering cutting-edge inspection solutions.
            </h3>
          </Reveal>
        </div>
      </section>
    </>
  );
}
