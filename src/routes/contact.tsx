import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

import { FormSuccess, PageIntro, whatsappUrl } from "@/components/digi-invites";
import { BUSINESS_DETAILS } from "@/lib/digi-invites-data";
import { contactSchema } from "@/lib/digi-invites-forms";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Digi Invites | Let’s plan a little something" },
      { name: "description", content: "Get in touch with Digi Invites about a digital invitation for your next celebration." },
      { property: "og:title", content: "Contact Digi Invites" },
      { property: "og:description", content: "Tell us what you’re celebrating and we’ll help you find the right invitation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = contactSchema.safeParse({
      name: formData.get("name"),
      phone: formData.get("phone"),
      message: formData.get("message"),
    });
    if (!result.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    // Demo only — connect a real contact form destination before launch.
    setErrors({});
    setSubmitted(true);
  }

  return (
    <div className="page-wrap contact-page">
      <PageIntro eyebrow="WE’RE HERE FOR THE DETAILS" title="Let’s talk about your celebration." description="Have a question or a particular idea in mind? Send us a note and we’ll help you find the right next step." />
      <div className="contact-layout">
        <section className="contact-details" aria-labelledby="contact-details-heading">
          <p className="eyebrow" id="contact-details-heading">THE LITTLE DETAILS</p>
          <div className="contact-detail"><span><MapPin size={18} aria-hidden="true" /></span><div><h2>Come say hello</h2><p>{BUSINESS_DETAILS.address}</p></div></div>
          <div className="contact-detail"><span><Phone size={18} aria-hidden="true" /></span><div><h2>Give us a ring</h2><a href={`tel:${BUSINESS_DETAILS.phone.replace(/[^+\d]/g, "")}`}>{BUSINESS_DETAILS.phone}</a></div></div>
          <div className="contact-detail"><span><Mail size={18} aria-hidden="true" /></span><div><h2>Drop us a note</h2><a href={`mailto:${BUSINESS_DETAILS.email}`}>{BUSINESS_DETAILS.email}</a></div></div>
          <div className="contact-detail"><span><Clock size={18} aria-hidden="true" /></span><div><h2>When we’re around</h2><p>{BUSINESS_DETAILS.hours}</p></div></div>
          <a className="button button--whatsapp" href={whatsappUrl("Hi Digi Invites, I have a question about an invitation.")} target="_blank" rel="noreferrer">
            <span className="whatsapp-dot" aria-hidden="true">◉</span> Chat with us on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="sample-note">Sample contact details — please replace before launch.</p>
        </section>
        <section className="form-panel contact-form-panel" aria-label="Send a contact message">
          {submitted ? (
            <FormSuccess title="Your hello is appreciated.">This is a demo form, so your message hasn’t been sent. Add a real contact destination before launch.</FormSuccess>
          ) : (
            <form className="site-form" onSubmit={handleSubmit} noValidate>
              <h2>Send us a little note</h2>
              <p className="form-panel__intro">We’d love to hear what you’re planning.</p>
              <div className="form-field">
                <label htmlFor="contact-name">Your name <span>*</span></label>
                <input id="contact-name" name="name" autoComplete="name" required maxLength={80} aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "contact-name-error" : undefined} placeholder="e.g. Ananya Shah" />
                {errors["name"] ? <p className="field-error" id="contact-name-error">{errors["name"]}</p> : null}
              </div>
              <div className="form-field">
                <label htmlFor="contact-phone">Phone number <span>*</span></label>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={20} aria-invalid={Boolean(errors["phone"])} aria-describedby={errors["phone"] ? "contact-phone-error" : undefined} placeholder="+91 98765 43210" />
                {errors["phone"] ? <p className="field-error" id="contact-phone-error">{errors["phone"]}</p> : null}
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">What’s on your mind? <span>*</span></label>
                <textarea id="contact-message" name="message" required minLength={12} maxLength={1000} rows={5} aria-invalid={Boolean(errors["message"])} aria-describedby={errors["message"] ? "contact-message-error" : undefined} placeholder="Tell us a little about your occasion…" />
                {errors["message"] ? <p className="field-error" id="contact-message-error">{errors["message"]}</p> : null}
              </div>
              <button className="button button--primary button--wide" type="submit">Send your message <ArrowUpRight size={16} aria-hidden="true" /></button>
              <p className="form-privacy">Demo only — this form doesn’t send or store your message.</p>
            </form>
          )}
        </section>
      </div>
      <section className="map-section">
        <div className="map-section__heading"><div><p className="eyebrow">FIND US IN KOLHAPUR</p><h2>A little closer to home.</h2></div><a className="text-link" href={BUSINESS_DETAILS.mapDirectionsUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} aria-hidden="true" /></a></div>
        <iframe title="Map showing Kolhapur, Maharashtra" src={BUSINESS_DETAILS.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </div>
  );
}