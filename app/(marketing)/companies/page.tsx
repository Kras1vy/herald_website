import type { Metadata } from "next";
import Landing from "@/components/experience/Landing";
export const metadata: Metadata = {
  title: "Herald for Companies — Your banks, in clear view",
  description:
    "One connected workspace for your bank relationships, company documents, financing and requests. Work with banks that use Herald.",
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
