import type { Metadata } from "next";
import { JoinForm } from "@/components/join/join-form";

export const metadata: Metadata = {
  title: "Become an Intentional Woman",
  description:
    "Join the free Intentional Woman community: growth resources, mentorship, learning experiences and meaningful connections.",
};

export default function JoinPage() {
  return (
    <main className="flex flex-1 flex-col bg-white">
      <JoinForm />
    </main>
  );
}
