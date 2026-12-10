import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { VerifyPhoneForm } from "@/components/auth/otp-form";

export const metadata: Metadata = { title: "Verify your mobile", robots: { index: false, follow: true } };

export default function VerifyPage() {
  return (
    <AuthCard title="Verify your mobile number" intro="We sent a 6-digit code by SMS to the number you entered. Students never see this number on the site.">
      <VerifyPhoneForm nextHref="/account/register/subjects" />
    </AuthCard>
  );
}
