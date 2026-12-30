import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Intentional Woman collects, uses and protects your personal information.",
};

const h2 = "font-display mt-10 text-2xl font-semibold text-iw-purple";
const p = "font-sans mt-3 text-[17px] leading-relaxed text-iw-purple/85";

export default function PrivacyPage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
        <p className="font-accent text-xs font-bold uppercase tracking-[0.3em] text-iw-gold">Legal</p>
        <h1 className="font-display mt-3 text-4xl font-semibold uppercase tracking-[0.04em] text-iw-purple">
          Privacy Policy
        </h1>
        <p className={p}>
          Intentional Woman (&ldquo;IWOMAN&rdquo;, &ldquo;we&rdquo;) respects your privacy. This page explains
          what we collect when you join our community, contact us or support our work, and how we use it.
        </p>

        <h2 className={h2}>What we collect</h2>
        <p className={p}>
          Details you give us on our forms: your name, email address, WhatsApp number (optional), country and
          city, age range and professional season (optional), the areas of growth you are interested in, how
          you would like to engage with us, your preferred language and how you heard about us. For gifts and
          support requests we also keep the amount and a payment reference. Card and mobile-money details are
          handled by our payment provider and never stored by us.
        </p>

        <h2 className={h2}>How we use it</h2>
        <p className={p}>
          To welcome you, run the community, send the emails and updates you agreed to, personalise resources
          to your interests, reply to your messages and understand how our community is growing. We do not sell
          your personal information.
        </p>

        <h2 className={h2}>Your choices</h2>
        <p className={p}>
          Email and WhatsApp communications are sent only if you agreed to them. You can unsubscribe or change
          your preferences at any time by replying to any of our emails, or by contacting us. You may also ask
          to see, correct or delete your information.
        </p>

        <h2 className={h2}>Who handles your data</h2>
        <p className={p}>
          We use trusted service providers to run the website, store your information securely, send email and
          process payments. They may only use your data to provide those services to us.
        </p>

        <h2 className={h2}>Contact</h2>
        <p className={p}>
          Questions about your information? Email{" "}
          <a href="mailto:intentionalwomanlife@gmail.com">intentionalwomanlife@gmail.com</a> or call +237 697
          506 008.
        </p>
      </div>
    </main>
  );
}
