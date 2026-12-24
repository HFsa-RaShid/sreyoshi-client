import Link from "next/link";
import ContentPage from "@/components/Shared/ContentPage";

export const metadata = { title: "Privacy Policy | Sreyoshi" };

export default function PrivacyPolicyPage() {
  return (
    <ContentPage title="Privacy Policy" field="privacyPolicy">
      <p>Our privacy policy will be published here soon.</p>
      <p>
        For any question about your personal data, please <Link href="/contact">contact us</Link>.
      </p>
    </ContentPage>
  );
}
