import type { Metadata } from "next";
import Landing from "@/components/experience/Landing";

export const metadata: Metadata = {
  title: "Herald for Banks — Credit, in clear view",
  description:
    "Connect credit agreements, covenant monitoring, borrower requests and portfolio oversight. Herald gives commercial lending teams a clearer view of the credit lifecycle.",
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
