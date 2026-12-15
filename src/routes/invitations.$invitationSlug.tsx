import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { CtaPanel, InvitationArtwork, InvitationGrid } from "@/components/digi-invites";
import { getInvitationEnquiryUrl } from "@/components/digi-invites";
import { invitations, invitationCategories } from "@/lib/digi-invites-data";

export const Route = createFileRoute("/invitations/$invitationSlug")({
  loader: ({ params }) => {
    const invitation = invitations.find((item) => item.slug === params.invitationSlug);
    if (!invitation) throw notFound();
    return invitation;
  },
  component: InvitationPage,
  head: ({ loaderData }) => {
    const title = `${loaderData?.name ?? "Invitation Preview"} | Digi Invites`;
    const description = loaderData?.description ?? "Explore a thoughtfully designed digital invitation from Digi Invites.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
});

function InvitationPage() {
  const invitation = Route.useLoaderData();
  const category = invitationCategories.find((item) => item.slug === invitation.categorySlug);
  const related = invitations.filter((item) => item.categorySlug === invitation.categorySlug && item.slug !== invitation.slug).slice(0, 3);
  const collection = invitations.filter((item) => item.categorySlug === invitation.categorySlug);
  const currentIndex = collection.findIndex((item) => item.slug === invitation.slug);
  const previous = collection[(currentIndex - 1 + collection.length) % collection.length];
  const next = collection[(currentIndex + 1) % collection.length];

  return (
    <div className="page-wrap invitation-page">
      <div className="page-back-link"><Link to="/categories/$categorySlug" params={{ categorySlug: invitation.categorySlug }} className="text-link"><ArrowLeft size={15} aria-hidden="true" /> {invitation.categoryName} designs</Link><span>Design {currentIndex + 1} of {collection.length}</span></div>
      <section className="invitation-detail">
        <div className="invitation-detail__visual">
          <div className="invitation-detail__stage">
            <InvitationArtwork categorySlug={invitation.categorySlug} title={invitation.name} caption={category?.note ?? "A day to remember"} className="invitation-detail__art" />
            <div className="preview-controls" aria-label="Browse invitations">
              {previous ? <Link className="preview-control" to="/invitations/$invitationSlug" params={{ invitationSlug: previous.slug }} aria-label="Previous invitation"><ChevronLeft size={19} /></Link> : <span className="preview-control preview-control--disabled" aria-hidden="true"><ChevronLeft size={19} /></span>}
              <span>{currentIndex + 1} <i>/</i> {collection.length}</span>
              {next ? <Link className="preview-control" to="/invitations/$invitationSlug" params={{ invitationSlug: next.slug }} aria-label="Next invitation"><ChevronRight size={19} /></Link> : <span className="preview-control preview-control--disabled" aria-hidden="true"><ChevronRight size={19} /></span>}
            </div>
          </div>
          <p className="preview-caption">A digital-first design, ready for your personal details.</p>
        </div>
        <div className="invitation-detail__copy">
          <p className="eyebrow">{invitation.categoryName} · THE INVITATION EDIT</p>
          <h1>{invitation.name}</h1>
          <p className="invitation-detail__price">₹{invitation.price.toLocaleString("en-IN")} <span>starting price</span></p>
          <p className="invitation-detail__description">{invitation.description} Our sample design is a starting point — share your event details and we’ll help you make it yours.</p>
          <div className="detail-divider" />
          <ul className="detail-points">
            <li><span>01</span> Made for sharing by WhatsApp and link</li>
            <li><span>02</span> Personal details added to your design</li>
            <li><span>03</span> A thoughtful digital keepsake</li>
          </ul>
          <a className="button button--primary button--wide" href={getInvitationEnquiryUrl(invitation)} target="_blank" rel="noreferrer">
            Select &amp; Enquire on WhatsApp <ArrowRight size={17} aria-hidden="true" />
          </a>
          <p className="detail-reassurance">This opens a WhatsApp message with this design already mentioned.</p>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="related-section">
          <div className="section-topline">
            <div><p className="eyebrow">MORE FROM THIS OCCASION</p><h2>Keep finding your favourite</h2></div>
            <Link className="text-link section-topline__link" to="/categories/$categorySlug" params={{ categorySlug: invitation.categorySlug }}>See the collection <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <InvitationGrid items={related} />
        </section>
      ) : null}
      <CtaPanel compact title="A different occasion? We have a little something for that, too." />
    </div>
  );
}