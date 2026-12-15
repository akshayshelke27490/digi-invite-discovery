import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Facebook,
  Heart,
  Instagram,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

import {
  BUSINESS_DETAILS,
  invitations,
  invitationCategories,
  WHATSAPP_NUMBER,
  type Invitation,
  type InvitationCategory,
} from "@/lib/digi-invites-data";

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getInvitationEnquiryUrl(invitation: Invitation) {
  const pageLink = `https://diginvites.in/invitations/${invitation.slug}`;
  const message = `Hi Digi Invites, I'm interested in the ${invitation.name} (${invitation.categoryName}) invitation. Please share details. ${pageLink}`;
  return whatsappUrl(message);
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="wordmark" to="/" aria-label="Digi Invites home" onClick={closeMenu}>
          <span className="wordmark__main">Digi Invites</span>
          <span className="wordmark__tagline">CELEBRATIONS, SENT WITH LOVE</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav id="primary-navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`} aria-label="Main navigation">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/categories" onClick={closeMenu}>Categories</Link>
          <Link to="/testimonials" onClick={closeMenu}>Testimonials</Link>
          <Link to="/feedback" onClick={closeMenu}>Feedback</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
          <Link className="site-nav__cta" to="/categories" onClick={closeMenu}>
            Find your invite <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="wordmark wordmark--footer" to="/">
            <span className="wordmark__main">Digi Invites</span>
            <span className="wordmark__tagline">CELEBRATIONS, SENT WITH LOVE</span>
          </Link>
          <p>Thoughtful digital invitations for all the moments that bring us together.</p>
          <p className="sample-note">Sample business details for preview only.</p>
        </div>
        <div className="site-footer__links">
          <h2>Explore</h2>
          <Link to="/categories">All invitations</Link>
          <Link to="/testimonials">Kind words</Link>
          <Link to="/feedback">Leave feedback</Link>
          <Link to="/contact">Get in touch</Link>
        </div>
        <div className="site-footer__links site-footer__connect">
          <h2>Say hello</h2>
          <a href={`mailto:${BUSINESS_DETAILS.email}`}>{BUSINESS_DETAILS.email}</a>
          <a href={whatsappUrl("Hi Digi Invites, I'd love to know more about your invitations.")} target="_blank" rel="noreferrer">
            Chat on WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div className="social-links" aria-label="Social media">
            {BUSINESS_DETAILS.socialLinks.map((social) => (
              <a key={social.label} href={social.url} aria-label={social.label} target="_blank" rel="noreferrer">
                {social.label === "Instagram" ? <Instagram size={17} /> : <Facebook size={17} />}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} Digi Invites</span>
        <span>Made for moments worth remembering <Heart size={13} aria-hidden="true" /></span>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl("Hi Digi Invites, I'd love to know more about your invitations.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Digi Invites on WhatsApp"
    >
      <MessageCircle size={19} aria-hidden="true" />
      <span>Let’s chat</span>
    </a>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content">{children}</main>
      <SiteFooter />
      <FloatingWhatsApp />
    </>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="page-intro">
      <p className="eyebrow"><span aria-hidden="true">✦</span> {eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-intro__description">{description}</p>
    </div>
  );
}

export function SectionHeading({ eyebrow, title, description, centered = false }: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading--center" : ""}`}>
      <p className="eyebrow"><span aria-hidden="true">✦</span> {eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function InvitationArtwork({ categorySlug, title, caption, className = "" }: {
  categorySlug: string;
  title: string;
  caption: string;
  className?: string;
}) {
  const category = invitationCategories.find((item) => item.slug === categorySlug);
  return (
    <div className={`invitation-art art--${categorySlug} ${className}`} role="img" aria-label={`${title}, a ${category?.name ?? "celebration"} invitation design`}>
      <div className="invitation-art__frame">
        <span className="invitation-art__brand">Digi Invites <i aria-hidden="true">·</i> thoughtfully yours</span>
        <span className="invitation-art__ornament" aria-hidden="true">✦ &nbsp; ❧ &nbsp; ✦</span>
        <span className="invitation-art__eyebrow">YOU’RE INVITED</span>
        <span className="invitation-art__title">{title}</span>
        <span className="invitation-art__rule" aria-hidden="true" />
        <span className="invitation-art__caption">{caption}</span>
        <span className="invitation-art__date">A DAY TO REMEMBER</span>
      </div>
    </div>
  );
}

export function CategoryCard({ category }: { category: InvitationCategory }) {
  const count = invitations.filter((invitation) => invitation.categorySlug === category.slug).length;
  return (
    <Link className="category-card" to="/categories/$categorySlug" params={{ categorySlug: category.slug }}>
      <InvitationArtwork categorySlug={category.slug} title={category.name} caption={category.note} className="category-card__art" />
      <div className="category-card__body">
        <div>
          <h3>{category.name}</h3>
          <p>{count} thoughtful designs</p>
        </div>
        <span className="round-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
      </div>
    </Link>
  );
}

export function InvitationCard({ invitation }: { invitation: Invitation }) {
  const category = invitationCategories.find((item) => item.slug === invitation.categorySlug);
  return (
    <article className="invitation-card">
      <Link
        className="invitation-card__art-link"
        to="/invitations/$invitationSlug"
        params={{ invitationSlug: invitation.slug }}
        aria-label={`Preview ${invitation.name}`}
      >
        <InvitationArtwork categorySlug={invitation.categorySlug} title={invitation.name} caption={category?.note ?? "A day to remember"} />
        <span className="invitation-card__badge">Made to share</span>
      </Link>
      <div className="invitation-card__body">
        <div className="invitation-card__title-row">
          <div>
            <p className="invitation-card__category">{invitation.categoryName}</p>
            <h3>{invitation.name}</h3>
          </div>
          <span className="invitation-card__price">₹{invitation.price.toLocaleString("en-IN")}</span>
        </div>
        <p className="invitation-card__description">{invitation.description}</p>
        <Link className="text-link" to="/invitations/$invitationSlug" params={{ invitationSlug: invitation.slug }}>
          Preview invitation <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function CategoryGrid({ categories = invitationCategories }: { categories?: InvitationCategory[] }) {
  return (
    <div className="category-grid">
      {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
    </div>
  );
}

export function InvitationGrid({ items }: { items: Invitation[] }) {
  return (
    <div className="invitation-grid">
      {items.map((invitation) => <InvitationCard key={invitation.slug} invitation={invitation} />)}
    </div>
  );
}

export function TestimonialCard({ review }: { review: (typeof import("@/lib/digi-invites-data").testimonials)[number] }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__top">
        <div className="testimonial-avatar" aria-hidden="true">{review.name.split(/[ .&]+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join("")}</div>
        <div>
          <h3>{review.name}</h3>
          <p>{review.city} <span aria-hidden="true">·</span> {review.eventType}</p>
        </div>
        <span className="testimonial-card__mark" aria-hidden="true">“</span>
      </div>
      <div className="star-row" aria-label={`${review.rating} out of 5 stars`}>
        {Array.from({ length: review.rating }, (_, index) => <span key={index} aria-hidden="true">★</span>)}
      </div>
      <p className="testimonial-card__quote">“{review.quote}”</p>
    </article>
  );
}

export function TestimonialGrid({ reviews }: { reviews: (typeof import("@/lib/digi-invites-data").testimonials) }) {
  return <div className="testimonial-grid">{reviews.map((review) => <TestimonialCard key={`${review.name}-${review.eventType}`} review={review} />)}</div>;
}

export function CtaPanel({ title = "Your next celebration starts with a little hello.", compact = false }: { title?: string; compact?: boolean }) {
  return (
    <section className={`cta-panel${compact ? " cta-panel--compact" : ""}`}>
      <div className="cta-panel__sparkle" aria-hidden="true">✦</div>
      <p className="eyebrow">LET’S MAKE IT A MOMENT</p>
      <h2>{title}</h2>
      <p>Tell us what you’re celebrating. We’ll help you find an invitation that feels just right.</p>
      <Link className="button button--light" to="/categories">Browse invitations <ArrowRight size={17} aria-hidden="true" /></Link>
    </section>
  );
}

export function FormSuccess({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="form-success" role="status">
      <span className="form-success__icon"><Heart size={23} aria-hidden="true" /></span>
      <p className="eyebrow">THANK YOU</p>
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  );
}