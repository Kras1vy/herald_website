import type { Metadata } from "next";
import Landing from "@/components/experience/Landing";

export const metadata: Metadata = {
  title: "Herald for Banks — The connected credit lifecycle",
  description:
    "Connect company onboarding, KYC, credit requests, underwriting and ongoing monitoring. One platform for banks and the companies they serve.",
};
export default function HomePage() {
  return (
    <Landing
      key="banks"
      audience="banks"
      contactEmail={process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "sales@heraldlabs.ca"}
    />
  );
}
