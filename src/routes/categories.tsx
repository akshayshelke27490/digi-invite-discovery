import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CategoryGrid, PageIntro } from "@/components/digi-invites";
import { invitationCategories, SAMPLE_CONTENT_NOTICE } from "@/lib/digi-invites-data";

export const Route = createFileRoute("/categories")({
  component: CategoriesPage,
  head: () => ({
    meta: [
      { title: "Invitation Categories | Digi Invites" },
      { name: "description", content: "Find digital invitations for weddings, engagements, birthdays, baby showers, housewarmings, anniversaries and events." },
      { property: "og:title", content: "Invitation Categories | Digi Invites" },
      { property: "og:description", content: "Find an invitation for every reason to gather." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function CategoriesPage() {
  return (
    <div className="page-wrap">
      <PageIntro eyebrow="THE OCCASION EDIT" title="A little something for every reason to gather." description="From the biggest yes to the cosiest first home, find a design that makes the moment feel like yours." />
      <div className="page-back-link"><Link to="/" className="text-link"><ArrowLeft size={15} aria-hidden="true" /> Back home</Link><span>7 collections · 28 sample designs</span></div>
      <CategoryGrid />
      <p className="sample-note sample-note--center">{SAMPLE_CONTENT_NOTICE}</p>
    </div>
  );
}