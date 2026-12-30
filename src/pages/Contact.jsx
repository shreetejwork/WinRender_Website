import { useState } from "react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;
    setSubmitting(true);
    setSent(false);
    setError("");
    const form = new FormData(formElement);
    const payload = {
      user_name: form.get("name"),
      company: form.get("company"),
      user_email: form.get("email"),
      user_phone: form.get("phone"),
      subject: form.get("product"),
      message: form.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result?.error?.message || "Unable to send your enquiry.",
        );
      setSent(true);
      formElement.reset();
    } catch (submitError) {
      setError(submitError.message || "Unable to send your enquiry.");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s build the right solution for your line."
        text="Speak with our team about product selection, integration and after-sales support."
      />
      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-details">
            <h2>Talk to WinRender.</h2>
            <a href="tel:+919822017652">
              <span>
                <Phone />
              </span>
              <div>
                <small>Phone</small>
                <strong>+91 98220 17652</strong>
              </div>
            </a>
            <a href="mailto:sales@winrendersystems.com">
              <span>
                <Mail />
              </span>
              <div>
                <small>Email</small>
                <strong>sales@winrendersystems.com</strong>
              </div>
            </a>
            <div className="contact-address">
              <span>
                <MapPin />
              </span>
              <div>
                <small>Registered Office</small>
                <strong>
                  6, Shilptula, S. No. 157/28, D.P. Road, Aundh, Pune (MH) – 411
                  007 (India)
                </strong>
                <small className="works-label">Works</small>
                <strong>
                  201, Mahindrakar Complex, Above SBI, S. No. 42/1,
                  Warje-Malwadi, NDA Road, Pune (MH) – 411 058 (India)
                </strong>
              </div>
            </div>
          </Reveal>
          <Reveal className="contact-form-card" delay={0.08}>
            <form onSubmit={submit}>
              <div className="field-row">
                <label>
                  Name
                  <input
                    name="name"
                    required
                    minLength="2"
                    maxLength="120"
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Company
                  <input
                    name="company"
                    required
                    minLength="2"
                    maxLength="120"
                    placeholder="Company name"
                  />
                </label>
              </div>
              <div className="field-row">
                <label>
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    required
                    minLength="7"
                    maxLength="30"
                    placeholder="+91"
                  />
                </label>
                <label>
                  Product interested in
                  <select name="product" required defaultValue="">
                    <option value="" disabled>
                      Select a product
                    </option>
                    <option>SMx Metal Detector</option>
                    <option>Elevating De-Duster</option>
                    <option>Combo (MD+DD)</option>
                    <option>CLx Metal Detector</option>
                    <option>Multiple products / General enquiry</option>
                  </select>
                </label>
              </div>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  maxLength="254"
                  placeholder="you@company.com"
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  required
                  minLength="10"
                  maxLength="5000"
                  rows="5"
                  placeholder="Tell us about your application..."
                />
              </label>
              <button
                className="button button-primary"
                type="submit"
                disabled={submitting}
              >
                {submitting ? "Sending..." : "Send enquiry"}
              </button>
              {sent && (
                <p className="form-success">
                  Thank you. Your enquiry has been sent successfully.
                </p>
              )}
              {error && <p className="form-error">{error}</p>}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
