import type { Metadata } from "next";
import ThankYouView from "../components/ThankYouView";

export const metadata: Metadata = {
  title: "Thank You | Stock Emphasis",
  description:
    "Thank you for submitting your enquiry with Stock Emphasis. Our team will connect with you shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPopupPage() {
  return (
    <ThankYouView
      badgeText="Request Received"
      headline="Thank You for Reaching Out!"
      description="Your enquiry has been submitted successfully. Our research guidance desk will get in touch with you shortly."
    />
  );
}
