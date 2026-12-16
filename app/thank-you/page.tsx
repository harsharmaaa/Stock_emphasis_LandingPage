import type { Metadata } from "next";
import ThankYouView from "../components/ThankYouView";

export const metadata: Metadata = {
  title: "Thank You | Stock Emphasis",
  description:
    "Thank you for submitting your research enquiry with Stock Emphasis. Our team will connect with you shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <ThankYouView
      badgeText="Enquiry Confirmed"
      headline="Thank You for Your Enquiry!"
      description="Your request from our landing page has been received successfully. Our research analyst desk will contact you shortly."
    />
  );
}
