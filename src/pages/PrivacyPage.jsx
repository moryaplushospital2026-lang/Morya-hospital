import { Link } from "react-router-dom";
import { PageBanner } from "@/components/site/PageBanner";
import { site } from "@/data/site";
import { usePageMeta } from "@/lib/usePageMeta";
import banner from "@/assets/optimized/hero-doctors.webp";

export function PrivacyPage() {
  usePageMeta(
    `Privacy Notice | ${site.shortName}`,
    `Learn how ${site.shortName} handles information submitted through this website.`,
    { path: "/privacy" },
  );

  return (
    <>
      <PageBanner
        title="Privacy Notice"
        subtitle="How information submitted through this website is handled."
        image={banner}
        crumbs={[{ label: "Privacy" }]}
      />
      <article className="container-x py-16">
        <div className="mx-auto max-w-3xl space-y-8 rounded-3xl border border-border/70 bg-white p-6 shadow-card md:p-10">
          <p className="text-sm text-muted-foreground">Effective: 4 December 2026</p>

          <PrivacySection title="Information we collect">
            The contact and appointment forms may collect your name, phone number, email address,
            selected department, preferred appointment time, and the message you choose to provide.
            Please do not include medical records, government identifiers, payment details, or other
            highly sensitive information in the free-text message.
          </PrivacySection>

          <PrivacySection title="How we use it">
            We use the information only to respond to your enquiry, coordinate an appointment, or
            provide requested hospital information. Website enquiries are not a substitute for
            emergency care or a clinical consultation.
          </PrivacySection>

          <PrivacySection title="Service providers">
            Contact-form submissions are processed by Web3Forms. If you choose WhatsApp, the details
            are transferred to WhatsApp only after you review and send the prepared message. Those
            providers process information under their own privacy terms.
          </PrivacySection>

          <PrivacySection title="Retention and access">
            Enquiries are retained only as long as reasonably needed to respond and meet applicable
            operational or legal requirements. To request access, correction, or deletion, email
            <a className="ml-1 font-semibold text-brand underline" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            .
          </PrivacySection>

          <PrivacySection title="Urgent care">
            Do not use a website form for an emergency. Call
            <a
              className="mx-1 font-semibold text-emergency underline"
              href={`tel:${site.phones.emergencyTel}`}
            >
              {site.phones.emergency}
            </a>
            or go to the nearest emergency department.
          </PrivacySection>

          <p className="border-t pt-6 text-sm text-muted-foreground">
            Questions about this notice?{" "}
            <Link className="text-brand underline" to="/contact">
              Contact us
            </Link>
            .
          </p>
        </div>
      </article>
    </>
  );
}

function PrivacySection({ title, children }) {
  return (
    <section>
      <h2 className="text-xl font-bold text-foreground">{title}</h2>
      <p className="mt-2 leading-7 text-foreground/80">{children}</p>
    </section>
  );
}
