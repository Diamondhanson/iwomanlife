import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Thank you | School Tour" };

export default function TourThankYouPage() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-iw-mist px-5 pb-20 pt-40 text-center">
      <p className="font-accent text-xs font-bold uppercase tracking-[0.32em] text-iw-gold">
        Intentional Girl School Tour
      </p>
      <h1 className="font-display mt-4 text-4xl font-semibold text-iw-purple sm:text-5xl">
        Thank you for giving
      </h1>
      <p className="font-sans mt-5 max-w-lg text-lg leading-relaxed text-iw-purple/80">
        If your payment went through, you will receive a confirmation from Fapshi
        and we will be in touch. Because of you, more girls will know who they
        are, choose their path and build their future.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/school-tour"
          className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm bg-iw-gold px-8 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline"
        >
          Back to the tour
        </Link>
        <Link
          href="/"
          className="font-accent inline-flex min-h-12 items-center justify-center rounded-sm border-2 border-iw-purple px-8 text-xs font-bold uppercase tracking-widest text-iw-purple no-underline"
        >
          Home
        </Link>
      </div>
    </main>
  );
}
