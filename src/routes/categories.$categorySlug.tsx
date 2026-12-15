import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { CtaPanel, InvitationGrid, PageIntro } from "@/components/digi-invites";
import { invitations, invitationCategories } from "@/lib/digi-invites-data";

export const Route = createFileRoute("/categories/$categorySlug")({
  loader: ({ params }) => {
    const category = invitationCategories.find((item) => item.slug === params.categorySlug);
    if (!category) throw notFound();
    return { category, items: invitations.filter((item) => item.categorySlug === category.slug) };
  },
  component: CategoryPage,
  head: ({ loaderData }) => {
    const title = `${loaderData?.category.name ?? "Invitation Collection"} Invitations | Digi Invites`;
    const description = loaderData?.category.description ?? "Explore thoughtful digital invitation designs from Digi Invites.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();
  return (
    <div className="page-wrap">
      <div className="page-back-link"><Link to="/categories" className="text-link"><ArrowLeft size={15} aria-hidden="true" /> All occasions</Link><span>{items.length} sample designs</span></div>
      <PageIntro eyebrow="THE OCCASION EDIT" title={category.name} description={category.description} />
      <div className="collection-intro"><span className={`collection-flower art--${category.slug}`} aria-hidden="true">✦</span><p>{category.note}. Every design is a starting point for the details that make it yours.</p></div>
      <InvitationGrid items={items} />
      <div className="collection-cta"><p>Have a particular style in mind?</p><Link className="text-link" to="/contact">Tell us about it <ArrowLeft className="arrow-turned" size={15} aria-hidden="true" /></Link></div>
      <CtaPanel compact title="Let’s make your moment feel like yours." />
    </div>
  );
}