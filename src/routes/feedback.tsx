import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Heart, Star } from "lucide-react";

import { FormSuccess, PageIntro } from "@/components/digi-invites";
import { EVENT_TYPES } from "@/lib/digi-invites-data";
import { feedbackSchema } from "@/lib/digi-invites-forms";

export const Route = createFileRoute("/feedback")({
  component: FeedbackPage,
  head: () => ({
    meta: [
      { title: "Share Your Feedback | Digi Invites" },
      { name: "description", content: "Tell Digi Invites about your experience or the celebration you are planning." },
      { property: "og:title", content: "Share Your Feedback | Digi Invites" },
      { property: "og:description", content: "A note from you helps us make every invitation more thoughtful." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function FeedbackPage() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const result = feedbackSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      eventType: formData.get("eventType"),
      rating: formData.get("rating"),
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

    // TODO: Replace this local thank-you state with a Google Sheets or Formspree submission when production collection is configured.
    setErrors({});
    setSubmitted(true);
  }

  return (
    <div className="page-wrap form-page">
      <PageIntro eyebrow="A NOTE FROM YOU" title="Tell us what you think." description="Whether you’ve found a favourite or have an idea for us, we’d be glad to hear it." />
      <div className="form-layout">
        <aside className="form-aside">
          <span className="form-aside__icon"><Heart size={23} aria-hidden="true" /></span>
          <h2>Your words help us grow.</h2>
          <p>Share a little about your experience or the celebration you’re planning. This demo keeps your note on this page only.</p>
          <div className="form-aside__quote"><span aria-hidden="true">“</span><p>Every lovely detail starts with listening.</p></div>
        </aside>
        <div className="form-panel">
          {submitted ? (
            <FormSuccess title="Your note means a lot.">Thanks for sharing a little of your story with us. This demo has not sent or saved your response.</FormSuccess>
          ) : (
            <form className="site-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="feedback-name">Your name <span>*</span></label>
                <input id="feedback-name" name="name" autoComplete="name" required maxLength={80} aria-invalid={Boolean(errors["name"])} aria-describedby={errors["name"] ? "feedback-name-error" : undefined} placeholder="e.g. Ananya Shah" />
                {errors["name"] ? <p className="field-error" id="feedback-name-error">{errors["name"]}</p> : null}
              </div>
              <div className="form-field">
                <label htmlFor="feedback-email">Email <span className="optional-label">Optional</span></label>
                <input id="feedback-email" name="email" type="email" autoComplete="email" maxLength={254} aria-invalid={Boolean(errors["email"])} aria-describedby={errors["email"] ? "feedback-email-error" : undefined} placeholder="you@example.com" />
                {errors["email"] ? <p className="field-error" id="feedback-email-error">{errors["email"]}</p> : null}
              </div>
              <div className="form-field">
                <label htmlFor="feedback-event">What are you celebrating? <span>*</span></label>
                <select id="feedback-event" name="eventType" required defaultValue="">
                  <option value="" disabled>Choose an occasion</option>
                  {EVENT_TYPES.map((eventType) => <option key={eventType} value={eventType}>{eventType}</option>)}
                </select>
                {errors["eventType"] ? <p className="field-error">{errors["eventType"]}</p> : null}
              </div>
              <fieldset className="form-field form-rating">
                <legend>Your experience <span>*</span></legend>
                <div className="rating-choices">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <label className="rating-choice" key={rating} title={`${rating} out of 5 stars`}>
                      <input type="radio" name="rating" value={rating} required aria-label={`${rating} out of 5 stars`} />
                      <Star size={25} aria-hidden="true" />
                    </label>
                  ))}
                </div>
                {errors["rating"] ? <p className="field-error">{errors["rating"]}</p> : null}
              </fieldset>
              <div className="form-field">
                <label htmlFor="feedback-message">Your message <span>*</span></label>
                <textarea id="feedback-message" name="message" required minLength={12} maxLength={1000} rows={5} aria-invalid={Boolean(errors["message"])} aria-describedby={errors["message"] ? "feedback-message-error" : undefined} placeholder="Tell us what made the moment special…" />
                {errors["message"] ? <p className="field-error" id="feedback-message-error">{errors["message"]}</p> : null}
              </div>
              <button className="button button--primary button--wide" type="submit">Send your note <Heart size={16} aria-hidden="true" /></button>
              <p className="form-privacy">Demo only — your note stays in this page and isn’t sent anywhere.</p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}