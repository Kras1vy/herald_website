import type { Metadata } from "next";
import LoginPreview from "./preview";
export const metadata: Metadata = {
  title: "Herald for Banks — Sign-in design preview",
  robots: { index: false, follow: false },
};
export default function Page() {
  return <LoginPreview />;
}
