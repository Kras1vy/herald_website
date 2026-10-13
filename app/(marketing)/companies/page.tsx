import type { Metadata } from "next";
import Landing from "@/components/experience/Landing";
export const metadata: Metadata = {
  title: "Herald for Companies — Your banks, in clear view",
  description:
    "One workspace for onboarding, verification, credit applications and ongoing financing. Stay connected with banks that use Herald.",
};
export default function CompaniesPage() {
  return (
    <Landing
      key="companies"
      audience="companies"
      contactEmail={process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca"}
    />
  );
}
