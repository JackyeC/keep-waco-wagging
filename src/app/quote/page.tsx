import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { noindexRobots } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Not found",
  robots: noindexRobots,
};

// The KWW Quick Quote calculator is an internal staff tool that exposes rate
// settings. It was publicly reachable with no auth, so this route now returns a
// 404 to the public. The calculator component and pricing logic are preserved
// in src/components/quote and src/lib/quote so it can be re-exposed behind the
// admin auth gate (see src/lib/daily-sniff/admin-auth.ts) in a follow-up.
export default function QuotePage() {
  notFound();
}
