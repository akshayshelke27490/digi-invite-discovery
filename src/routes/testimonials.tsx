import { createFileRoute } from "@tanstack/react-router";

import { CtaPanel, PageIntro, TestimonialGrid } from "@/components/digi-invites";
import { SAMPLE_CONTENT_NOTICE, testimonials } from "@/lib/digi-invites-data";

export const Route = createFileRoute("/testimonials")({
  component: TestimonialsPage,
  head: () => ({
    meta: [
      { title: "Kind Words | Digi Invites" },
      { name: "description", content: "Read what guests might say about thoughtful digital invitations from Digi Invites. Sample reviews are clearly marked." },
      { property: "og:title", content: "Kind Words | Digi Invites" },
      { property: "og:description", content: "A few sample notes from our demo guests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function TestimonialsPage() {
  return (
    <div className="page-wrap">
      <PageIntro eyebrow="KIND WORDS" title="A little love from the people we celebrate with." description="Every celebration has a story. Here are a few sample notes to show how the page will feel once real guests share theirs." />
      <div className="review-summary"><span className="review-summary__stars" aria-hidden="true">★★★★★</span><span>Example reviews <i>·</i> replace with verified guest feedback</span></div>
      <TestimonialGrid reviews={testimonials} />
      <p className="sample-note sample-note--center">{SAMPLE_CONTENT_NOTICE}</p>
      <CtaPanel title="Ready to make a memory of your own?" />
    </div>
  );
}