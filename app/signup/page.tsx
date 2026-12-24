import SignUpForm from "./SignUpForm";

/** Invitation emails link here with the invited address in `?email=`. */
export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string | string[] }>;
}) {
  const { email } = await searchParams;
  return <SignUpForm invitedEmail={typeof email === "string" ? email : ""} />;
}
