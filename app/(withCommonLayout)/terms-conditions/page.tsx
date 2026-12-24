import ContentPage from "@/components/Shared/ContentPage";

export const metadata = { title: "Terms & Conditions | Sreyoshi" };

export default function TermsConditionsPage() {
  return (
    <ContentPage title="Terms & Conditions" field="termsConditions">
      <p>Welcome to Sreyoshi. By accessing or purchasing from our platform, you agree to comply with our commercial and logistical regulations.</p>
      <h3>1. Account Security</h3>
      <p>Users are responsible for safeguarding registration details and ensuring transactions originating from their accounts are entirely validated.</p>
      <h3>2. Pricing &amp; Orders</h3>
      <p>Sreyoshi reserves the dynamic right to modify listed cosmetics pricing, inventory updates, or promotion bounds at any interval without primitive notices.</p>
    </ContentPage>
  );
}
