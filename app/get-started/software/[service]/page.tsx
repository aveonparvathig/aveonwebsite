import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SoftwareLandingPage from "@/components/landing/SoftwareLandingPage";
import {
  getSoftwareServiceVariant,
  softwareServiceVariants,
} from "@/components/landing/softwareVariants";

// Paid-ad landing pages for single software services (warehouse, order
// management). Same layout as /get-started/software, with the headline, proof
// points and enquiry matched to the ad the visitor clicked. Not indexed: they
// must not compete with the service pages under /services.

// Only the listed variants exist; anything else under /get-started/software is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return softwareServiceVariants.map((v) => ({ service: v.path }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const variant = getSoftwareServiceVariant(service);
  if (!variant) return {};
  return {
    // absolute: the root layout's title template would append the brand again.
    title: { absolute: variant.metaTitle },
    description: variant.metaDescription,
    robots: { index: false, follow: false },
    alternates: { canonical: `/get-started/software/${variant.path}` },
  };
}

export default async function SoftwareServiceLandingPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const variant = getSoftwareServiceVariant(service);
  if (!variant) notFound();
  return <SoftwareLandingPage variant={variant} />;
}
