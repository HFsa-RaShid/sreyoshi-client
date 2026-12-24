import Link from "next/link";
import ContentPage from "@/components/Shared/ContentPage";

export const metadata = { title: "Refund Policy | Sreyoshi" };

export default function RefundPolicyPage() {
  return (
    <ContentPage title="Refund Policy" field="refundPolicy">
      <p>We only accept returns for damaged or incorrect deliveries.</p>
      <p>
        If something is wrong with your order, please <Link href="/contact">contact us</Link> with your order ID.
      </p>
    </ContentPage>
  );
}
