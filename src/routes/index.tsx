import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Heart, MessageCircle, Palette, Send } from "lucide-react";

import {
  CategoryGrid,
  CtaPanel,
  InvitationGrid,
  SectionHeading,
  TestimonialGrid,
} from "@/components/digi-invites";
import { featuredInvitations, invitationCategories, SAMPLE_CONTENT_NOTICE, testimonials } from "@/lib/digi-invites-data";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Digi Invites | Digital invitations, thoughtfully made" },
      { name: "description", content: "Discover elegant digital invitations for weddings, birthdays, baby showers and all your favourite celebrations." },
      { property: "og:title", content: "Digi Invites | Digital invitations, thoughtfully made" },
      { property: "og:description", content: "Beautiful digital invitations for the moments that bring us together." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow"><span aria-hidden="true">✦</span> A LITTLE NOTE FOR YOUR BIG MOMENT</p>
          <h1>Good things are meant to be <em>shared.</em></h1>
          <p className="home-hero__lead">Beautiful digital invitations for the days you’ll talk about for years. Personalised with care, ready to send with love.</p>
          <div className="home-hero__actions">
            <Link className="button button--primary" to="/categories">Browse invitations <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="quiet-link" to="/contact">Tell us what you’re celebrating <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="home-hero__proof"><span className="tiny-stars" aria-hidden="true">★★★★★</span><span>Made for your kind of celebration</span></div>
        </div>
        <div className="home-hero__visual" aria-label="A sample digital invitation design">
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />
          <div className="hero-card hero-card--back"><span>save the date</span><b>18 · 02 · 27</b></div>
          <div className="hero-card hero-card--front">
            <span className="hero-card__brand">A NOTE FROM DIGI INVITES</span>
            <span className="hero-card__flower" aria-hidden="true">❧</span>
            <span className="hero-card__script">the beginning<br />of always</span>
            <span className="hero-card__rule" aria-hidden="true" />
            <span className="hero-card__details">A CELEBRATION OF LOVE<br />KOLHAPUR · MAHARASHTRA</span>
          </div>
          <div className="hero-stamp"><span>MADE</span><strong>with<br />love</strong></div>
          <div className="hero-caption"><span className="hero-caption__dot" /> Thoughtfully made. Effortlessly shared.</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Digi Invites highlights">
        <span><CheckCircle2 size={16} aria-hidden="true" /> Made for your moment</span>
        <span><MessageCircle size={16} aria-hidden="true" /> Shared in a tap</span>
        <span><Heart size={16} aria-hidden="true" /> Personal, not ordinary</span>
      </section>

      <section className="section section--categories">
        <div className="section-topline">
          <SectionHeading eyebrow="FIND YOUR OCCASION" title="A reason to gather, for every season" description="Start with the moment. We’ll help you find the invitation that feels like you." />
          <Link className="text-link section-topline__link" to="/categories">See all occasions <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <CategoryGrid categories={invitationCategories.slice(0, 4)} />
      </section>

      <section className="section section--featured">
        <div className="section-topline">
          <SectionHeading eyebrow="A FEW FAVOURITES" title="Little works of heart" description="A few designs to start dreaming with. Every detail can be made your own." />
          <Link className="text-link section-topline__link" to="/categories">Explore every design <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <InvitationGrid items={featuredInvitations} />
      </section>

      <section className="how-section">
        <div className="how-section__inner">
          <SectionHeading eyebrow="FROM IDEA TO INBOX" title="Three little steps. One big moment." description="No printing piles or complicated process. Just a lovely invite, made easy." centered />
          <div className="steps-grid">
            <article className="step-card"><span className="step-card__number">01</span><span className="step-card__icon"><Palette size={22} aria-hidden="true" /></span><h3>Choose your favourite</h3><p>Browse the collection and find a design that feels like your celebration.</p></article>
            <span className="step-connector" aria-hidden="true">··············→</span>
            <article className="step-card"><span className="step-card__number">02</span><span className="step-card__icon"><MessageCircle size={22} aria-hidden="true" /></span><h3>Say hello on WhatsApp</h3><p>Tell us the details. We’ll help you make the invitation your own.</p></article>
            <span className="step-connector" aria-hidden="true">··············→</span>
            <article className="step-card"><span className="step-card__number">03</span><span className="step-card__icon"><Send size={22} aria-hidden="true" /></span><h3>Share the happy news</h3><p>Receive your digital invite, then send it to your favourite people.</p></article>
          </div>
        </div>
      </section>

      <section className="section section--testimonials">
        <div className="section-topline">
          <SectionHeading eyebrow="KIND WORDS, FOR NOW" title="A little love from our demo guests" description="These sample notes show how the story might feel. Real reviews belong here before launch." />
          <Link className="text-link section-topline__link" to="/testimonials">More kind words <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <p className="sample-note sample-note--section">{SAMPLE_CONTENT_NOTICE}</p>
        <TestimonialGrid reviews={testimonials.slice(0, 3)} />
      </section>

      <CtaPanel title="A lovely invitation is just the beginning." />
    </>
  );
}