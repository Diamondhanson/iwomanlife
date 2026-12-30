import type { Metadata } from "next";
import { JoinForm } from "@/components/join/join-form";

export const metadata: Metadata = {
  title: "Become an Intentional Woman",
  description:
    "Join the free Intentional Woman community: growth resources, mentorship, learning experiences and meaningful connections.",
  alternates: { canonical: "/join" },
  openGraph: {
    type: "website",
    url: "/join",
    siteName: "INTENTIONAL WOMAN",
    title: "Become an Intentional Woman",
    description:
      "Join our free community of women growing in Identity, Capability, Income and Leadership. Live intentionally. Love intentionally. Lead gracefully.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Become an Intentional Woman",
    description:
      "Join our free community of women growing in Identity, Capability, Income and Leadership.",
  },
};

export default function JoinPage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <JoinForm />
    </main>
  );
}
