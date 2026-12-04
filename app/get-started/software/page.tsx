import type { Metadata } from "next";
import SoftwareLandingPage from "@/components/landing/SoftwareLandingPage";

// Paid-ad landing page for the software development ads. A static segment, so
// it is served ahead of ./[product] (which only knows the ERP products). Not
// indexed: it exists for ad traffic and must not compete with /services.
export const metadata: Metadata = {
  // absolute: the root layout's title template would append the brand again.
  title: { absolute: "Software Development Company in Coimbatore | Aveon Infotech" },
  description:
    "Custom web, mobile and business software built around the way your organisation works, from Aveon's Coimbatore development centre. Request a free consultation.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/get-started/software" },
};

export default function SoftwareGetStartedPage() {
  return <SoftwareLandingPage />;
}
