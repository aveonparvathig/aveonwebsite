import { NextResponse } from "next/server";
import { projectEnquirySchema } from "@/lib/validations";
import { saveLead } from "@/lib/leads";

// Enquiries from the software development ad landing page (/get-started/software).
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = projectEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  // Honeypot filled → silently accept without doing anything.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const { name, email, phone, company, requirement, attribution } = parsed.data;

  const { ok } = await saveLead({
    name,
    email: email?.trim() || undefined,
    phone,
    interest: "Software development project",
    institution: company,
    message: requirement?.trim() || undefined,
    // "other" is an existing source value, so the Office 365 flow needs no change;
    // the subject line and the interest say what kind of lead this is.
    source: "other",
    attribution,
    notifySubject: "[Website] Project enquiry: software development",
  });

  if (!ok) {
    return NextResponse.json(
      { error: "Failed to submit enquiry. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
